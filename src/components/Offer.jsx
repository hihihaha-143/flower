import SectionHeading from './SectionHeading'
import { phone } from '../data/content'

export default function Offer() {
  return (
    <section className="offer section" id="sale" aria-labelledby="sale-title">
      <div className="offer__inner">
        <div className="offer__content">
          <SectionHeading className="section-heading--left">
            <span id="sale-title">
              Акционные
              <br />
              предложения
            </span>
          </SectionHeading>
          <p className="offer__text">
            При заказе свадебного оформления предоставляется скидка на букет невесты и
            бутоньерку в размере 30%
          </p>
          <a className="button" href={phone.href}>
            Заказать оформление
          </a>
        </div>

        <div className="offer__media image-frame">
          <img
            src="/images/sale.webp"
            alt="Сервировка свадебного стола с белыми цветами и свечами"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
