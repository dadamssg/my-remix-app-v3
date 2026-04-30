import type { RemixNode } from 'remix/ui'
import { RMX_01, RMX_01_GLYPHS } from 'remix/ui/theme'

import { routes } from '../routes.ts'

export interface DocumentProps {
  children?: RemixNode
  title?: string
}

const DEFAULT_TITLE = decodeURIComponent('My%20Remix%20App%20V3')

export function Document() {
  return ({ title = DEFAULT_TITLE, children }: DocumentProps) => (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <RMX_01.Style />
        <link
          rel="stylesheet"
          href={routes.assets.href({ path: 'app/assets/tailwind.css' })}
        />
      </head>
      <body>
        <RMX_01_GLYPHS />
        {children}
        <script type="module" src={routes.assets.href({ path: 'app/assets/entry.ts' })}></script>
      </body>
    </html>
  )
}
