import { useState } from 'react'
import { CartProvider, useCart } from './CartContext'
import { WATCHES, formatPrice } from './data/watches'
import { HeroScene, ViewerScene } from './three/Scenes'
import WatchIllustration from './components/WatchIllustration'

function Navbar({ onCart }) {
  const { count } = useCart()
  return (
    <header className="nav">
      <nav className="nav-inner">
        <a className="nav-links" href="#collection">Collection</a>
        <a className="nav-links" href="#atelier">Atelier</a>
        <a className="brand" href="#top">AURUM<span className="brand-sub">Haute Horlogerie · Genève</span></a>
        <a className="nav-links" href="#heritage">Heritage</a>
        <button className="cart-btn" onClick={onCart} aria-label="Open cart">
          Cart{count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </nav>
    </header>
  )
}

function Hero({ onExplore }) {
  return (
    <section className="hero" id="top">
      <div className="hero-canvas">
        <HeroScene watch={WATCHES[0]} />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Since 1928 · Vallée de Joux</p>
        <h1>Time,<br /><em>sculpted in gold.</em></h1>
        <p className="lede">
          Six timepieces a year. Ninety artisans. One obsession — mechanical perfection
          you can hold against the light and turn, endlessly.
        </p>
        <div className="hero-actions">
          <button className="btn-gold" onClick={onExplore}>Explore the Collection</button>
          <span className="hero-hint">Drag the timepiece in the viewer · rendered live in WebGL</span>
        </div>
      </div>
      <div className="hero-fade" />
    </section>
  )
}

function Collection({ onSelect }) {
  const { add } = useCart()
  return (
    <section className="collection" id="collection">
      <div className="section-head">
        <p className="eyebrow">The 2026 Collection</p>
        <h2>Six expressions of a single standard</h2>
      </div>
      <div className="grid">
        {WATCHES.map((w) => (
          <article className="card" key={w.id}>
            <button className="card-visual" onClick={() => onSelect(w)} aria-label={`View ${w.name} in 3D`}>
              <WatchIllustration watch={w} />
              <span className="card-view3d">View in 3D</span>
            </button>
            <div className="card-body">
              <p className="card-line">{w.line}</p>
              <h3>{w.name}</h3>
              <p className="card-limited">{w.limited}</p>
              <div className="card-foot">
                <span className="price">{formatPrice(w.price)}</span>
                <button className="btn-line" onClick={() => add(w)}>Add to Cart</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Atelier() {
  const stats = [
    ['1928', 'Maison founded'],
    ['312', 'Components per calibre'],
    ['800+', 'Hours of hand-finishing'],
    ['122 yrs', 'Moonphase accuracy']
  ]
  return (
    <section className="atelier" id="atelier">
      <div className="atelier-inner">
        <div>
          <p className="eyebrow">The Atelier</p>
          <h2>Made by hand,<br />measured by centuries</h2>
          <p className="lede">
            Every AURUM calibre is assembled twice — once to regulate, then disassembled,
            decorated, and assembled again. Côtes de Genève, anglage, black polish:
            finishing no one will ever see, done because we will always know.
          </p>
        </div>
        <div className="stats" id="heritage">
          {stats.map(([n, l]) => (
            <div className="stat" key={l}>
              <span className="stat-n">{n}</span>
              <span className="stat-l">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DetailModal({ watch, onClose }) {
  const { add } = useCart()
  if (!watch) return null
  const specs = [
    ['Movement', watch.movement],
    ['Case', `${watch.caseSize} · ${watch.material}`],
    ['Power reserve', watch.reserve],
    ['Water resistance', watch.water],
    ['Edition', watch.limited]
  ]
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-canvas">
          <ViewerScene watch={watch} />
          <span className="viewer-hint">Drag to rotate · scroll to zoom</span>
        </div>
        <div className="modal-info">
          <p className="eyebrow">{watch.line}</p>
          <h2>{watch.name}</h2>
          <p className="modal-story">{watch.story}</p>
          <dl className="specs">
            {specs.map(([k, v]) => (
              <div className="spec-row" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="modal-foot">
            <span className="price price-lg">{formatPrice(watch.price)}</span>
            <button className="btn-gold" onClick={() => { add(watch); onClose() }}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total, clear, count } = useCart()
  const [placed, setPlaced] = useState(false)
  if (!open) return null
  return (
    <div className="modal-backdrop" onClick={() => { setOpen(false); setPlaced(false) }}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3>Your Selection {count > 0 && `(${count})`}</h3>
          <button className="modal-close" onClick={() => { setOpen(false); setPlaced(false) }} aria-label="Close cart">×</button>
        </div>
        {placed ? (
          <div className="drawer-empty">
            <p className="order-ok">Order confirmed.</p>
            <p>Our concierge will contact you within 24 hours to arrange white-glove delivery and sizing.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="drawer-empty"><p>Your selection is empty.</p></div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((i) => (
                <li className="cart-item" key={i.id}>
                  <WatchIllustration watch={i} size={64} />
                  <div className="cart-item-info">
                    <strong>{i.name}</strong>
                    <span>{formatPrice(i.price)}</span>
                    <div className="qty">
                      <button onClick={() => setQty(i.id, i.qty - 1)} aria-label="Decrease">−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} aria-label="Increase">+</button>
                      <button className="remove" onClick={() => remove(i.id)}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="total-row"><span>Total</span><span className="price">{formatPrice(total)}</span></div>
              <p className="fine">Complimentary insured delivery · 5-year international warranty</p>
              <button className="btn-gold btn-wide" onClick={() => { clear(); setPlaced(true) }}>
                Complete Purchase
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span className="brand brand-footer">AURUM</span>
      <p>Rue du Rhône 47, Genève · By appointment only</p>
      <p className="fine">© 2026 Aurum Haute Horlogerie SA. A demonstration storefront.</p>
    </footer>
  )
}

export default function App() {
  const [selected, setSelected] = useState(null)
  return (
    <CartProvider>
      <Shell selected={selected} setSelected={setSelected} />
    </CartProvider>
  )
}

function Shell({ selected, setSelected }) {
  const { setOpen } = useCart()
  return (
    <>
      <Navbar onCart={() => setOpen(true)} />
      <main>
        <Hero onExplore={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })} />
        <Collection onSelect={setSelected} />
        <Atelier />
      </main>
      <Footer />
      <DetailModal watch={selected} onClose={() => setSelected(null)} />
      <CartDrawer />
    </>
  )
}
