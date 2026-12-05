import SectionHeading from './SectionHeading'
import { services } from '../data/content'

function ServiceCard({ service }) {
  return (
    <article className={`service-card service-card--${service.slug}`}>
      <a
        className="service-card__media"
        href="#compositions"
        aria-label={`${service.title} — смотреть работы`}
      >
        <img src={service.image} alt={service.alt} loading="lazy" />
        <span className="service-card__number" aria-hidden="true">
          {service.number}
          <span />
        </span>
      </a>
      <div className="service-card__body">
        <h3>{service.title}</h3>
        <a className="text-link" href="#compositions">
          Смотреть работы
        </a>
      </div>
    </article>
  )
}

const columns = [
  [services[0], services[4]],
  [services[1]],
  [services[2], services[5]],
  [services[3], services[6]],
]

export default function Catalog() {
  return (
    <section className="catalog section" id="catalog" aria-labelledby="catalog-title">
      <div className="catalog__container">
        <SectionHeading className="section-heading--center">
          <span id="catalog-title">Каталог услуг</span>
        </SectionHeading>

        <div className="catalog__watermark" aria-hidden="true">
          Каталог услуг
        </div>

        <div className="catalog__grid">
          {columns.map((column, columnIndex) => (
            <div className="catalog__column" key={`column-${columnIndex}`}>
              {column.map((service) => (
                <ServiceCard service={service} key={service.number} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
