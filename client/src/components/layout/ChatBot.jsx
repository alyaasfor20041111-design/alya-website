import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconMessageChatbot, IconX } from '@tabler/icons-react'
import { LogoMark } from '../ui/Logo'
import { profile } from '../../data/profile'
import { useArticles, useProjects } from '../../i18n/content'
import { useLanguage } from '../../i18n/language'

const TOPICS = ['about', 'projects', 'articles', 'content', 'available', 'contact']
const TYPING_MS = 900
const HINT_KEY = 'alya-chat-hint'
const HINT_DELAY = 6000

const hintSeen = () => {
  try {
    return Boolean(sessionStorage.getItem(HINT_KEY))
  } catch {
    return false
  }
}

const rememberHint = () => {
  try {
    sessionStorage.setItem(HINT_KEY, '1')
  } catch {
    // private mode: the hint may show again next visit
  }
}

const linkClass = 'font-semibold underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-pink'

function Answer({ topic, close }) {
  const { t } = useLanguage()
  const projects = useProjects()
  const articles = useArticles()
  const c = t.chat

  if (topic === 'about')
    return (
      <>
        <p>{t.about.bio}</p>
        <p className="mt-2 text-mut">
          {t.about.degree} · {t.about.school}
        </p>
      </>
    )

  if (topic === 'projects')
    return (
      <>
        <p>{c.projectsIntro}</p>
        <ul className="mt-2 flex flex-col gap-1.5">
          {projects.map((p) => (
            <li key={p.slug}>
              {p.building ? (
                <span>
                  {p.title} <span className="text-mut">· {t.work.building}</span>
                </span>
              ) : (
                <Link to={`/work/${p.slug}`} onClick={close} className={linkClass}>
                  {p.title}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </>
    )

  if (topic === 'articles')
    return (
      <>
        <p>{c.articlesIntro}</p>
        <ul className="mt-2 flex flex-col gap-1.5">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <Link to={`/articles/${a.slug}`} onClick={close} className={linkClass}>
                {a.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/articles" onClick={close} className={`mt-2 inline-block ${linkClass}`}>
          {c.allArticles}
        </Link>
      </>
    )

  if (topic === 'content')
    return (
      <>
        <p>{t.content.text}</p>
        <a href={profile.socials.find((s) => s.label === 'Instagram').href} target="_blank" rel="noreferrer" className={`mt-2 inline-block ${linkClass}`}>
          @alya.loading {t.ui.external}
        </a>
      </>
    )

  if (topic === 'available')
    return (
      <p>
        {t.hero.available}. {c.availableText}
      </p>
    )

  return (
    <>
      <p>{c.contactIntro}</p>
      <ul className="mt-2 flex flex-col gap-1.5">
        <li>
          <a href={`mailto:${profile.email}`} dir="ltr" className={linkClass}>
            {profile.email}
          </a>
        </li>
        <li>
          <a href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className={linkClass}>
            WhatsApp {t.ui.external}
          </a>
        </li>
        <li>
          <Link to="/#contact" onClick={close} className={linkClass}>
            {c.contactForm}
          </Link>
        </li>
      </ul>
    </>
  )
}

function Bubble({ from, children }) {
  const bot = from === 'bot'
  return (
    <div className={`chat-in flex ${bot ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${bot ? 'rounded-ss-md bg-tint text-ink' : 'rounded-se-md bg-ink text-bg'}`}>{children}</div>
    </div>
  )
}

function Typing({ label }) {
  return (
    <div className="chat-in flex justify-start" role="status" aria-label={label}>
      <span className="flex gap-1.5 rounded-2xl rounded-ss-md bg-tint px-4 py-3.5">
        {['bg-pink', 'bg-orange', 'bg-leaf'].map((color, i) => (
          <i key={color} className={`chat-dot size-2 rounded-full ${color}`} style={{ '--i': i }} />
        ))}
      </span>
    </div>
  )
}

function ChatBot() {
  const { t } = useLanguage()
  const c = t.chat
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [typing, setTyping] = useState(false)
  const [hint, setHint] = useState(false)
  const button = useRef(null)
  const panel = useRef(null)
  const end = useRef(null)
  const timer = useRef(0)

  const close = useCallback(() => {
    setOpen(false)
    button.current?.focus()
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (hintSeen()) return
    const show = setTimeout(() => setHint(true), HINT_DELAY)
    return () => clearTimeout(show)
  }, [])

  const hideHint = () => {
    setHint(false)
    rememberHint()
  }

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' })
  }, [messages, typing, open])

  useEffect(() => {
    if (!open) return
    panel.current.querySelector('button[data-topic]')?.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  const reply = (next) => {
    setTyping(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setTyping(false)
      setMessages((list) => [...list, next])
    }, TYPING_MS)
  }

  const openChat = () => {
    hideHint()
    setOpen(true)
    if (!messages.length) reply({ from: 'bot', topic: 'hello' })
  }

  const ask = (topic) => {
    if (typing) return
    setMessages((list) => [...list, { from: 'me', topic }])
    reply({ from: 'bot', topic })
  }

  const restart = () => {
    clearTimeout(timer.current)
    setTyping(false)
    setMessages([])
    reply({ from: 'bot', topic: 'hello' })
  }

  return (
    <>
      <div
        ref={panel}
        role="dialog"
        aria-label={c.title}
        inert={!open}
        className={`fixed start-5 bottom-24 z-50 flex max-h-[min(34rem,calc(100dvh-8rem))] w-[min(22rem,calc(100vw-2.5rem))] origin-bottom flex-col overflow-hidden rounded-[26px] border border-line bg-card shadow-deep transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] md:start-7 md:bottom-28 ${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <LogoMark className="size-10 shrink-0 rounded-xl bg-ink text-[26px] text-bg" />
          <span className="flex grow flex-col leading-tight">
            <b className="font-semibold">{c.title}</b>
            <span className="flex items-center gap-1.5 text-xs text-mut">
              <i className="size-1.5 rounded-full bg-leaf" />
              {c.status}
            </span>
          </span>
          <button type="button" onClick={close} aria-label={c.close} className="grid size-10 cursor-pointer place-items-center rounded-full text-mut transition-colors hover:bg-tint hover:text-pink">
            <IconX size={19} />
          </button>
        </div>

        <div aria-live="polite" className="flex grow flex-col gap-2.5 overflow-y-auto overscroll-contain px-4 py-4">
          {messages.map((m, i) =>
            m.from === 'me' ? (
              <Bubble key={i} from="me">
                {c.topics[m.topic]}
              </Bubble>
            ) : (
              <Bubble key={i} from="bot">
                {m.topic === 'hello' ? c.hello : <Answer topic={m.topic} close={close} />}
              </Bubble>
            ),
          )}
          {typing && <Typing label={c.typing} />}
          <span ref={end} />
        </div>

        <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3.5">
          {TOPICS.map((topic) => (
            <button key={topic} type="button" data-topic onClick={() => ask(topic)} aria-disabled={typing} className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-pink hover:text-pink aria-disabled:cursor-wait aria-disabled:opacity-60">
              {c.topics[topic]}
            </button>
          ))}
          {messages.length > 1 && (
            <button type="button" onClick={restart} className="cursor-pointer rounded-full px-3 py-1.5 text-sm text-mut transition-colors hover:text-pink">
              {c.restart}
            </button>
          )}
        </div>
      </div>

      <div className="fixed start-5 bottom-5 z-40 flex items-end gap-3 md:start-7 md:bottom-7">
        <button
          ref={button}
          type="button"
          onClick={open ? close : openChat}
          aria-label={open ? c.close : c.open}
          aria-expanded={open}
          title={c.title}
          className="grid size-14 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-bg shadow-float transition hover:-translate-y-0.5"
        >
          {open ? <IconX size={22} /> : <IconMessageChatbot size={27} stroke={1.6} />}
        </button>

        {hint && !open && (
          <div role="status" className="chat-in relative mb-1.5 flex w-[min(15rem,calc(100vw-7rem))] items-start gap-2 rounded-2xl rounded-es-md border border-line bg-card py-3 ps-3.5 pe-9 shadow-float">
            <button type="button" onClick={openChat} className="cursor-pointer text-start text-sm leading-relaxed">
              <b className="block font-semibold">{c.hintTitle}</b>
              <span className="text-mut">{c.hintText}</span>
            </button>
            <button type="button" onClick={hideHint} aria-label={c.hintClose} className="absolute end-1.5 top-1.5 grid size-7 cursor-pointer place-items-center rounded-full text-mut transition-colors hover:bg-tint hover:text-pink">
              <IconX size={15} />
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default ChatBot
