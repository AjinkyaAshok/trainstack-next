import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/HeroSection'
import { WorkoutTracker } from '@/components/WorkoutTracker'
import { WorkoutTimer } from '@/components/WorkoutTimer'
import { WorkoutHistory } from '@/components/WorkoutHistory'
import { WorkoutAnalyzer } from '@/components/WorkoutAnalyzer'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-primary">
      <Header />
      <main className="flex-1 pb-20">
        <HeroSection />
        <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <WorkoutTracker />
          </div>
          <div>
            <WorkoutTimer />
          </div>
        </div>
        <WorkoutHistory />
        <WorkoutAnalyzer />
      </main>
      <Footer />
    </div>
  )
}
