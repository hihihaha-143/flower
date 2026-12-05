import SectionHeading from './SectionHeading'
import { CameraIcon, FlowerPotIcon, RoseMark, StarFlower, TruckIcon } from './Icons'
import { suppliers } from '../data/content'

function SupplierIcon({ icon }) {
  if (icon === 'star') return <StarFlower className="supplier__icon" />
  if (icon === 'rose') return <RoseMark className="supplier__icon" />
  if (icon === 'pot') return <FlowerPotIcon className="supplier__icon" />
  if (icon === 'truck') return <TruckIcon className="supplier__icon" />
  if (icon === 'camera') return <CameraIcon className="supplier__icon" />
  return null
}

function SupplierContent({ supplier }) {
  if (supplier.className === 'supplier--ecuador') {
    return (
      <>
        <span className="supplier__big">Розы</span>
        <span className="supplier__small">из Эквадора</span>
      </>
    )
  }

  if (supplier.className === 'supplier--world') {
    return (
      <>
        <span className="supplier__small">Цветы</span>
        <span className="supplier__big">мира</span>
      </>
    )
  }

  if (supplier.className === 'supplier--first-flower') {
    return (
      <>
        <span className="supplier__small">Первый</span>
        <span className="supplier__medium">цветочный</span>
      </>
    )
  }

  if (supplier.className === 'supplier--logistic') {
    return (
      <>
        <span className="supplier__small">start</span>
        <span className="supplier__medium">logistic</span>
      </>
    )
  }

  if (supplier.className === 'supplier--studio') {
    return (
      <>
        <span className="supplier__small">фотостудия</span>
        <span className="supplier__medium">№1</span>
      </>
    )
  }

  return <span className="supplier__label">{supplier.label}</span>
}

export default function Suppliers() {
  return (
    <section className="suppliers section" id="partners" aria-labelledby="partners-title">
      <div className="suppliers__inner">
        <SectionHeading className="section-heading--center">
          <span id="partners-title">Наши поставщики</span>
        </SectionHeading>

        <div className="suppliers__grid">
          {suppliers.map((supplier) => (
            <div
              className={`supplier ${supplier.className}${
                supplier.image ? ' supplier--image' : ''
              }`}
              key={supplier.label}
              style={
                supplier.image
                  ? { '--supplier-image': `url(${supplier.image})` }
                  : undefined
              }
            >
              {supplier.image && <span className="supplier__photo" aria-hidden="true" />}
              <SupplierIcon icon={supplier.icon} />
              <div className="supplier__text">
                <SupplierContent supplier={supplier} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
