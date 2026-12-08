import { ArrowUpIcon } from '../ui/Icons'

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="wrap flex flex-col gap-5 pt-10 pb-[30px]">
      <p aria-hidden="true" dir="ltr" className="text-center font-hand text-[90px] leading-[0.9] whitespace-nowrap text-ink/5 md:text-[210px]">
        alya loading...
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3.5 border-t border-line pt-[22px] text-[15px] text-soft">
        <span>© {year} عليا عصفور · صُمّم وبُني بشغف</span>
        <a href="#top" aria-label="للأعلى" className="grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition hover:border-pink hover:text-pink">
          <ArrowUpIcon />
        </a>
      </div>
    </footer>
  )
}

export default Footer
