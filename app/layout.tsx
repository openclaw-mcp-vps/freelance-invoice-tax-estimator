import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Freelance Invoice Tax Estimator — Estimate taxes on freelance invoices instantly',
  description: 'Calculates estimated quarterly taxes owed as you create invoices, with state-specific rates and deduction recommendations. Built for freelance developers and designers.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="192af1ad-3293-43fc-a56d-6596181294f4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
