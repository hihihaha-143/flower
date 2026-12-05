import SectionHeading from './SectionHeading'
import { FloralCorner, FlowerMark } from './Icons'
import { giftCards, phone } from '../data/content'

function GiftCorner({ position }) {
  return (
    <span className={`gift-card__corner gift-card__corner--${position}`} aria-hidden="true">
      <FloralCorner />
    </span>
  )
}

function GiftCard({ card, featured }) {
  const corners = card.corners === 'all' ? ['tl', 'tr', 'bl', 'br'] : ['tl', 'br']

  return (
    <article className={`gift-card${featured ? ' gift-card--featured' : ''}`}>
      <div className={`gift-card__face gift-card__face--${card.tone}`}>
        <span className="gift-card__number">{card.number}</span>
        {corners.map((position) => (
          <GiftCorner key={position} position={position} />
        ))}

        <div className="gift-card__brand">
          <span className="gift-card__brand-line" />
          <FlowerMark className="gift-card__mark" />
          <span className="gift-card__brand-line" />
        </div>
        <p className="gift-card__name">Весна Всегда</p>
        <span className="gift-card__value">{card.value}</span>
      </div>

      <div className="gift-card__info">
        <p>{card.description}</p>
        <a className="button button--small" href={phone.href}>
          Получить
        </a>
      </div>
    </article>
  )
}

export default function GiftCards() {
  return (
    <section className="gift section" id="gift-cards" aria-labelledby="gift-title">
      <div className="gift__inner">
        <SectionHeading className="section-heading--center">
          <span id="gift-title">Подарочные карты</span>
        </SectionHeading>

        <div className="gift__grid">
          {giftCards.map((card, index) => (
            <GiftCard key={card.number} card={card} featured={index === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
