import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { ColorModeProvider, type ColorMode } from './color-mode'
import './globals.css'
import './theme.css'

const colorModeScript = `(function(){try{var k='carevia-color-mode';var m=localStorage.getItem(k);if(m!=='dark'&&m!=='light')m=document.documentElement.classList.contains('dark')?'dark':'light';var h=document.documentElement;h.classList.remove('light','dark');h.classList.add(m);h.style.colorScheme=m;}catch(e){}})();`

export const metadata: Metadata = {
  title: 'CareVia — Trusted care. Right at home.',
  description: 'Find verified nurses, caregivers and healthcare professionals for thoughtful care at home.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'normal',
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const saved = (await cookies()).get('carevia-color-mode')?.value
  const mode: ColorMode = saved === 'dark' ? 'dark' : 'light'
  return (
    <html lang="en" className={mode} style={{ colorScheme: mode }} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: colorModeScript }} />
      </head>
      <body className="antialiased">
        <ColorModeProvider initialMode={mode}>{children}</ColorModeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
