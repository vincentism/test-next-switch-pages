import './globals.css'

export const metadata = {
  title: 'Page Switch Demo',
  description: 'Demo for switching pages via query params',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
