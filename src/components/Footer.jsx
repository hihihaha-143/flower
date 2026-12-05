import { SocialIcon } from './Icons'
import { footerLinks, socials } from '../data/content'

export default function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="footer__inner">
        <nav className="footer__links" aria-label="Футер">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials" aria-label="Социальные сети">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              aria-label={social.label}
              target="_blank"
              rel="noreferrer"
            >
              <SocialIcon name={social.name} size={14} />
            </a>
          ))}
        </div>

        <div className="footer__meta">
          <span>© {new Date().getFullYear()} Весна Всегда</span>
          <span>Флористика с душой</span>
        </div>
      </div>
    </footer>
  )
}
