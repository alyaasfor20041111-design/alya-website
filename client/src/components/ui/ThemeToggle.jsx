import { IconMoon, IconSun } from '@tabler/icons-react'
import { useTheme } from '../../context/theme'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
      className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-tint text-ink transition-colors hover:text-pink"
    >
      {isDark ? <IconSun size={20} /> : <IconMoon size={20} />}
    </button>
  )
}

export default ThemeToggle
