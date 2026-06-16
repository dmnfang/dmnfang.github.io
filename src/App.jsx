import './App.css'

const PRODUCTS = [
  { name: 'Cardbox',     desc: 'A collection of flashcard games for the classroom', icon: 'ti-cards',       iconClass: 'icon-cardbox',     href: 'https://dmnfang.github.io/cardbox/' },
  { name: 'Momotaro',    desc: 'A unit review game',                                icon: 'ti-sword',       iconClass: 'icon-momotaro',    href: 'https://dmnfang.github.io/momotaro-v2/' },
  { name: 'Flashcount',  desc: 'An app for practicing counting',                    icon: 'ti-123',         iconClass: 'icon-flashcount',  href: 'https://dmnfang.github.io/flashcount/' },
  { name: 'Sky Clock',   desc: 'A sky-based clock for teaching the time',          icon: 'ti-clock',       iconClass: 'icon-skyclock',    href: 'https://dmnfang.github.io/skyclock/' },
  { name: 'Date Flash',  desc: 'A flashcard app for months, dates and holidays',    icon: 'ti-calendar',    iconClass: 'icon-dateflash',   href: 'https://dmnfang.github.io/dateflash/' },
  { name: 'Memory Hunt', desc: 'A memory and number recognition game',              icon: 'ti-grid-dots',   iconClass: 'icon-memoryhunt',  href: 'https://dmnfang.github.io/memory-hunt/' },
  { name: 'Quiz Hub',    desc: 'A collection of classroom quiz games',              icon: 'ti-layout-grid', iconClass: 'icon-schedulequiz',href: 'https://dmnfang.github.io/quiz-hub/' },
]

function ProductCard({ product }) {
  return (
    <a className="product-card" href={product.href}>
      <div className={`product-icon ${product.iconClass}`}>
        <i className={`ti ${product.icon}`} />
      </div>
      <div className="product-info">
        <span className="product-name">{product.name}</span>
        <span className="product-desc">{product.desc}</span>
      </div>
    </a>
  )
}

function Section({ title, subtitle, products }) {
  return (
    <div className="mega-card">
      <div className="mega-card-header">
        <div className="section-title">{title}</div>
        <div className="section-subtitle">{subtitle}</div>
      </div>
      <div className="mega-card-body">
        <div className="product-grid">
          {products.map(p => (
            <ProductCard key={p.name} product={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="page">
      <div className="site-title">Hiroba</div>
      <Section
        title="Classroom Tools"
        subtitle="Tools for classroom display and activities"
        products={PRODUCTS}
      />
    </div>
  )
}

export default App