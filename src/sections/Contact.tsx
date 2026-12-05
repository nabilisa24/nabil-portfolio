import { Chapter } from '../components/Chapter'
import { ChapterHeader } from '../components/ChapterHeader'
import { ValueText } from '../components/ValueText'
import { contact, site } from '../data/content'

export function Contact() {
  return (
    <Chapter id="contact" tone="forest">
      <ChapterHeader
        label={contact.label}
        title={contact.title}
        inverted
        titleId="contact-title"
      />

      <p className="mt-6 max-w-2xl text-sm leading-7 text-paper/75">
        {contact.text}
      </p>

      <dl className="glass-dark mt-12 px-5 py-2 sm:px-8">
        {contact.fields.map((field) => (
          <div
            key={field.label}
            className="grid gap-1 border-b border-paper/20 py-5 last:border-b-0 lg:grid-cols-[15rem_1fr] lg:items-baseline lg:gap-6"
          >
            <dt className="text-[9px] font-semibold uppercase tracking-[0.22em] text-paper/90">
              {field.label}
            </dt>
            <dd className="text-sm leading-6 text-paper">
              {field.href ? (
                <a
                  href={field.href}
                  {...(field.href.startsWith('http')
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                  className="break-words underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-paper"
                >
                  {field.value}
                </a>
              ) : (
                <ValueText
                  value={field.value}
                  todoClassName="italic text-paper/65"
                />
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-paper/20 pt-6">
        <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-paper/90">
          {site.volume}
        </p>
        <p className="font-serif text-sm italic text-paper/90">{site.note}</p>
      </div>
    </Chapter>
  )
}
