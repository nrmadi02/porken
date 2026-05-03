import { App as AntdApp, ConfigProvider } from 'antd'
import 'antd/dist/reset.css'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { HeadContent, Link, Scripts, createRootRouteWithContext } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import Footer from '../components/Footer'
import Header from '../components/Header'

import TanStackQueryDevtools from '../integrations/tanstack-query/devtools'
import { ThemeProvider, useTheme } from '../integrations/theme-provider'

import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import { Button, Typography } from 'antd'
import { ArrowLeft } from 'lucide-react'

interface MyRouterContext {
  queryClient: QueryClient
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Porken - Laporan Keuangan Otomatis',
      },
    ],
    links: [
      {
        rel: 'icon',
        href: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💰</text></svg>",
      },
      {
        rel: 'stylesheet',
        href: appCss,
      },
    ],
  }),
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
})

function NotFoundPage() {
  return (
    <main style={{ textAlign: 'center', padding: '6rem 1rem' }}>
      <Typography.Title
        level={1}
        style={{
          background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontSize: '6rem',
          margin: 0,
        }}
      >
        404
      </Typography.Title>
      <Typography.Paragraph type="secondary" style={{ fontSize: '1.1rem', marginBottom: 32 }}>
        Halaman tidak ditemukan
      </Typography.Paragraph>
      <Link to="/">
        <Button type="primary" icon={<ArrowLeft size={14} />} iconPosition="start">
          Kembali ke Beranda
        </Button>
      </Link>
    </main>
  )
}

function AntdThemeWrapper({ children }: { children: React.ReactNode }) {
  const { antdThemeConfig } = useTheme()
  return (
    <ConfigProvider theme={antdThemeConfig}>
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body className="font-sans antialiased wrap-anywhere selection:bg-[rgba(99,102,241,0.18)]">
        <ThemeProvider>
          <AntdThemeWrapper>
            <Header />
            {children}
            <Footer />
          </AntdThemeWrapper>
        </ThemeProvider>
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
            TanStackQueryDevtools,
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
