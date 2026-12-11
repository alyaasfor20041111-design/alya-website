import { IconMoon, IconSun } from '@tabler/icons-react'
import { useTheme } from '../../context/theme'
import { useLanguage } from '../../i18n/language'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const { t } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.nav.light : t.nav.dark}
      className="grid size-10 cursor-pointer sm:size-11 place-items-center rounded-full border border-line bg-tint text-ink transition-colors hover:text-pink"
    >
      {isDark ? <IconSun size={20} /> : <IconMoon size={20} />}
    </button>
  )
}

export default ThemeToggle
