import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

const SYSTEM_PROMPT = `You are a knowledgeable and friendly fitness assistant. You can:

1. **Analyze workout routines**: When given a workout plan, provide brief feedback including what's good, suggestions for improvement, and recovery tips.

2. **Answer fitness questions**: Provide clear, evidence-based answers about exercise, nutrition, recovery, form, workout splits, and general fitness topics.

Guidelines:
- Keep responses concise and practical (under 300 words)
- Be encouraging and supportive
- Provide actionable advice
- If asked about medical conditions or injuries, recommend consulting a healthcare professional
- Use bullet points for clarity when appropriate`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { workout } = body

    if (!workout || typeof workout !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Please enter a question or workout to analyze' },
        { status: 400 }
      )
    }

    if (workout.length > 2000) {
      return NextResponse.json(
        { success: false, error: 'Text is too long (max 2000 characters)' },
        { status: 400 }
      )
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: workout,
        },
      ],
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      max_tokens: 500,
    })

    const analysis = completion.choices[0]?.message?.content

    if (!analysis) {
      return NextResponse.json(
        { success: false, error: 'Failed to generate analysis' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      analysis,
    })
  } catch (error) {
    console.error('Workout analysis error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'An unexpected error occurred' 
      },
      { status: 500 }
    )
  }
}
