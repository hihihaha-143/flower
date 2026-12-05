import { ArrowDown, SocialIcon } from './Icons'
import { socials } from '../data/content'

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true" />
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content">
        <h1 id="hero-title" className="hero__title">
          <span>Флористика</span>
          <span>с душой</span>
        </h1>
        <a className="button button--light hero__cta" href="#catalog">
          Смотреть работы
        </a>
      </div>

      <div className="hero__socials" aria-label="Социальные сети">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            aria-label={social.label}
            target="_blank"
            rel="noreferrer"
          >
            <SocialIcon name={social.name} size={13} />
          </a>
        ))}
      </div>

      <a className="hero__catalog-link" href="#catalog">
        <span>Смотреть каталог</span>
        <ArrowDown />
      </a>

      <a className="scroll-cue" href="#catalog" aria-label="Прокрутить к каталогу">
        <span className="scroll-cue__line" />
      </a>
    </section>
  )
}
