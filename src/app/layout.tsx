import type { Metadata } from 'next'
import ChatBootstrap from '../components/ChatBootstrap'
import Providers from '../components/Providers'
import Shell from '../components/Shell'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sonu Daryani | Senior Software Engineer – Full Stack',
  description:
    'Sonu Daryani — Senior Software Engineer, Full Stack. React, Next.js, TypeScript, NestJS, Python, Azure. AI-powered SaaS and AI-agent workflows with Microsoft Foundry Agent. Based in Delhi, India.',
  metadataBase: new URL('https://sonudaryani.dev'),
  openGraph: {
    title: 'Sonu Daryani | Senior Software Engineer – Full Stack',
    description:
      'Full stack engineer. Next.js, TypeScript, NestJS, Python, Azure. Builds AI-powered SaaS and AI-agent workflows for enterprise clients.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sonu Daryani | Senior Software Engineer – Full Stack',
    description:
      'Full stack engineer building AI-powered SaaS and enterprise workflows with Next.js, NestJS, Python, Azure.',
  },
}

const themeBootstrap = `(function() {
  try {
    var k = 'portfolio-theme';
    var v = localStorage.getItem(k);
    var el = document.documentElement;
    el.classList.remove('dark', 'light');
    el.classList.add(v === 'light' ? 'light' : 'dark');
  } catch (e) {}
})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <Providers>
          <Shell>{children}</Shell>
          <ChatBootstrap />
        </Providers>
      </body>
    </html>
  )
}
