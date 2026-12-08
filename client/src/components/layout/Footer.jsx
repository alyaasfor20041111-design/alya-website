import { useLanguage } from '../../i18n/language'

const year = new Date().getFullYear()

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="wrap flex flex-col gap-5 pt-10 pb-[30px]">
      <p aria-hidden="true" dir="ltr" className="text-center font-hand text-[90px] leading-[0.9] whitespace-nowrap overflow-hidden text-ink/5 md:text-[210px]">
        alya loading...
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3.5 border-t border-line pt-[22px] text-[15px] text-soft">
        <span>
          © {year} {t.name} · {t.footer}
        </span>
      </div>
    </footer>
  )
}

export default Footer
