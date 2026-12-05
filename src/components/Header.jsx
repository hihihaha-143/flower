import { useEffect, useState } from 'react'
import { FlowerMark, SocialIcon } from './Icons'
import { navItems, phone, socials } from '../data/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    if (menuOpen) window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="site-header__inner">
        <a className="logo" href="#top" aria-label="Весна Всегда — в начало страницы">
          <FlowerMark className="logo__mark" />
          <span className="logo__text">Весна Всегда</span>
        </a>

        <nav className="site-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-phone" href={phone.href}>
          {phone.label}
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
        id="mobile-menu"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__inner">
          <p className="mobile-menu__eyebrow">Флористическая мастерская</p>
          <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                <span>0{index + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu__bottom">
            <a className="mobile-menu__phone" href={phone.href}>
              {phone.label}
            </a>
            <div className="mobile-menu__socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <SocialIcon name={social.name} size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
