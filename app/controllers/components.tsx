import type { BuildAction } from 'remix/fetch-router'
import { css } from 'remix/ui'
import { Button } from 'remix/ui/button'
import { theme } from 'remix/ui/theme'

import type { routes } from '../routes.ts'
import { Layout } from '../ui/layout.tsx'
import { render } from '../utils/render.tsx'
import { SelectSection } from '../ui/select.tsx';
import { sectionStyle } from '../ui/section.ts';

export const components: BuildAction<'GET', typeof routes.components> = {
  handler({ request }) {
    return render(<ComponentsPage />, request)
  },
}

const rowStyle = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.space.md,
})

const pageStyle = css({
  maxWidth: '720px',
  margin: '0 auto',
  padding: theme.space.xl,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.space.lg,
})

function ComponentsPage() {
  return () => (
    <Layout title="Components">
      <div mix={pageStyle}>
        <header>
          <h1>Components</h1>
          <p>RMX-01 theme with remix/ui/select and remix/ui/button variants.</p>
        </header>

        <section mix={sectionStyle}>
          <h2>Button tones</h2>
          <div mix={rowStyle}>
            <Button tone="primary">Primary</Button>
            <Button tone="secondary">Secondary</Button>
            <Button tone="ghost">Ghost</Button>
            <Button tone="danger">Danger</Button>
            <Button tone="primary" disabled>
              Disabled
            </Button>
          </div>
        </section>

        <SelectSection />
      </div>
    </Layout>
  )
}
