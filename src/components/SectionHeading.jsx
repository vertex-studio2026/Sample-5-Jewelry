import Reveal from './Reveal.jsx'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignCls =
    align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <Reveal className={`flex flex-col ${alignCls} ${className}`}>
      <div className="flex items-center gap-4">
        <span className={`h-px w-10 ${dark ? 'bg-gold/60' : 'bg-gold/70'}`} />
        <span className="eyebrow">{eyebrow}</span>
        <span className={`h-px w-10 ${dark ? 'bg-gold/60' : 'bg-gold/70'}`} />
      </div>
      <h2
        className={`mt-5 font-serif text-4xl leading-[1.12] sm:text-5xl ${
          dark ? 'text-ivory' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-[15px] leading-relaxed ${
            dark ? 'text-mist' : 'text-stone'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
