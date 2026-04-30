import type { BuildAction } from 'remix/fetch-router'
import { css } from 'remix/ui'
import { Button } from 'remix/ui/button'
import { Option, Select } from 'remix/ui/select'
import { theme } from 'remix/ui/theme'

import type { routes } from '../routes.ts'
import { Layout } from '../ui/layout.tsx'
import { render } from '../utils/render.tsx'

export const components: BuildAction<'GET', typeof routes.components> = {
  handler({ request }) {
    return render(<ComponentsPage />, request)
  },
}

const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.space.md,
  padding: `${theme.space.lg} 0`,
  borderBottom: `1px solid ${theme.colors.border.subtle}`,
})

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

const selectFieldStyle = css({
  width: '220px',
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

        <section mix={sectionStyle}>
          <h2>Select</h2>
          <form
            method="post"
            mix={css({
              display: 'flex',
              flexDirection: 'column',
              gap: theme.space.md,
              alignItems: 'flex-start',
            })}
          >
            <label
              mix={css({
                display: 'flex',
                flexDirection: 'column',
                gap: theme.space.xs,
                fontSize: theme.fontSize.sm,
                color: theme.colors.text.secondary,
              })}
            >
              <span>Favorite framework</span>
              <span mix={selectFieldStyle}>
                <Select name="framework" defaultLabel="Pick one" defaultValue="remix">
                  <Option value="remix" label="Remix" />
                  <Option value="react" label="React" />
                  <Option value="vue" label="Vue" />
                  <Option value="svelte" label="Svelte" />
                  <Option value="solid" label="Solid" />
                </Select>
              </span>
            </label>
            <Button tone="primary" type="submit">
              Save
            </Button>
          </form>
        </section>
      </div>
    </Layout>
  )
}
