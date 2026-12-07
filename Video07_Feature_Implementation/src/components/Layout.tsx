import type { Child } from 'hono/jsx'
import { Header } from './Header'
import { Footer } from './Footer'

export const Layout = ({ children }: { children?: Child }) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>AgentClinic</title>
      <link rel="stylesheet" href="/static/style.css" />
    </head>
    <body>
      <Header />
      {children}
      <Footer />
    </body>
  </html>
)
