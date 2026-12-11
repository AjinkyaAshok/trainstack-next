import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { z } from 'zod'

export const workoutHistorySchema = z.array(z.object({
  name: z.string(),
  completedAt: z.string().datetime({ offset: true }),
  exercises: z.array(z.object({
    name: z.string(),
    sets: z.number().finite(),
    reps: z.number().finite(),
    weight: z.number().finite().optional(),
  })),
})).max(50)

type WorkoutHistory = z.infer<typeof workoutHistorySchema>

export function createWorkoutMcp(history: WorkoutHistory) {
  const server = new McpServer({ name: 'trainstack', version: '1.0.0' })
  server.registerTool('get_last_workout', {
    description: 'Find the latest saved workout. Filter by a word or phrase in the workout or exercise name, or omit the search for the latest workout overall.',
    inputSchema: {
      search: z.string().trim().min(1).max(100).optional().describe('A workout or exercise name such as Leg Day or Squat'),
    },
    annotations: { readOnlyHint: true },
  }, async ({ search }) => {
    const query = search?.toLowerCase()
    const workout = history
      .filter(({ name, exercises }) => !query ||
        [name, ...exercises.map((exercise) => exercise.name)].some((label) =>
          label.toLowerCase().includes(query)
        )
      )
      .sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt))[0]

    return {
      content: [{
        type: 'text',
        text: JSON.stringify(workout ?? { message: 'No matching saved workout.' }),
      }],
    }
  })

  const client = new Client({ name: 'trainstack-assistant', version: '1.0.0' })
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair()
  return {
    client,
    async connect() {
      await server.connect(serverTransport)
      await client.connect(clientTransport)
    },
    async close() {
      await Promise.all([client.close(), server.close()])
    },
  }
}
