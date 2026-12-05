import { useState } from 'react'
import SectionHeading from './SectionHeading'
import { compositionGallery, phone } from '../data/content'

export default function Compositions() {
  const [activeImage, setActiveImage] = useState(0)
  const current = compositionGallery[activeImage]

  return (
    <section
      className="compositions section"
      id="compositions"
      aria-labelledby="compositions-title"
    >
      <div className="compositions__inner">
        <div className="compositions__media image-frame">
          <img src={current.src} alt={current.alt} loading="lazy" />
        </div>

        <div className="compositions__content">
          <SectionHeading className="section-heading--left">
            <span id="compositions-title">
              Композиции и
              <br />
              шляпные коробки
            </span>
          </SectionHeading>

          <div className="compositions__text">
            <p>
              Композиции могут собираться в любой таре: корзинке, шляпной коробке,
              вазочке или декоративных ящиках. Их нет необходимости ставить в вазу, как
              букеты, потому что цветы питаются при помощи специальной флористической
              губки под названием оазис.
            </p>
            <p>
              Композиции очень удобные для подарка, или оформления мероприятия.
            </p>
          </div>

          <a className="button" href={phone.href}>
            Заказать
          </a>

          <div className="compositions__thumbs" aria-label="Галерея композиций">
            {compositionGallery.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={index === activeImage ? 'is-active' : ''}
                onClick={() => setActiveImage(index)}
                aria-label={`Показать фото ${index + 1}`}
                aria-pressed={index === activeImage}
              >
                <img src={item.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
