import { Activity, Github, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-text-secondary">
            <Activity className="h-5 w-5" />
            <span className="text-sm">TrainStack &copy; {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-text-secondary transition-smooth hover:text-text-primary"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="http://www.linkedin.in/in/ajinkyaa"
              target="_blank"
              rel="noreferrer"
              className="text-text-secondary transition-smooth hover:text-text-primary"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
