import { useId, useState } from 'react'
import { IconEye, IconEyeOff } from '@tabler/icons-react'
import { inputClass } from '../ui/form'
import { useLanguage } from '../../i18n/language'

function Field({ label, error, type = 'text', ...input }) {
  const { t } = useLanguage()
  const id = useId()
  const [shown, setShown] = useState(false)
  const secret = type === 'password'
  const ltr = secret || type === 'email'

  return (
    <div className="flex flex-col gap-1.5 text-[15px] font-medium text-mut">
      <label htmlFor={id}>{label}</label>
      <span className="relative flex">
        <input {...input} id={id} type={secret && shown ? 'text' : type} dir={ltr ? 'ltr' : undefined} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className={`${inputClass} w-full ${ltr ? 'rtl:text-right' : ''} ${secret ? 'pe-12' : ''}`} />
        {secret && (
          <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? t.auth.hide : t.auth.show} className="absolute inset-y-0 end-1 grid w-11 cursor-pointer place-items-center text-soft transition hover:text-pink">
            {shown ? <IconEyeOff size={20} /> : <IconEye size={20} />}
          </button>
        )}
      </span>
      {error && (
        <span id={`${id}-error`} className="text-sm text-pink-ink">
          {error}
        </span>
      )}
    </div>
  )
}

export default Field
