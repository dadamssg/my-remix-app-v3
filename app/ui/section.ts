import { css } from 'remix/ui'
import { theme } from 'remix/ui/theme'

export const sectionStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.space.md,
  padding: `${theme.space.lg} 0`,
  borderBottom: `1px solid ${theme.colors.border.subtle}`,
})
