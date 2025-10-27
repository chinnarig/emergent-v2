import './globals.css'

export const metadata = {
  title: 'Zlavox - AI Voice Agents for Automated Phone Calls',
  description: 'Enterprise-ready AI voice agents for automated phone calls and 24/7 customer support. Create, deploy, and scale human-like voice agents.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
