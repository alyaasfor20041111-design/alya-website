function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3.5">
      <span className="flex h-[50px] w-[50px] flex-col items-center justify-center gap-0.5 rounded-2xl bg-ink font-hand text-4xl leading-[0.8] text-bg">
        A
        <span className="flex gap-1">
          <i className="h-1.5 w-1.5 rounded-full bg-pink" />
          <i className="h-1.5 w-1.5 rounded-full bg-orange" />
          <i className="h-1.5 w-1.5 rounded-full bg-leaf" />
        </span>
      </span>
      <span className="flex flex-col leading-tight">
        <b className="whitespace-nowrap text-lg font-semibold">عليا عصفور</b>
        <span className="font-mono text-[11px] tracking-[2px] text-soft" dir="ltr">
          SOFTWARE ENGINEER
        </span>
      </span>
    </a>
  )
}

export default Logo
