import './globals.css'

export const metadata = {
  title: 'Aymern AI | Automation Solutions for Nigerian Businesses',
  description: 'AI Voice Agents and WhatsApp automations to scale your business.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
