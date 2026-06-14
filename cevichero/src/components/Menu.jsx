import { useState } from 'react'
import { productos } from '../data/productos'
import styles from './Menu.module.css'

const TABS = [
  { key: 'todos',    label: 'Todos'    },
  { key: 'clamatos', label: 'Clamatos' },
  { key: 'mariscos', label: 'Mariscos' },
  { key: 'botanas',  label: 'Botanas'  },
]

export default function Menu({ onAdd }) {
  const [active, setActive] = useState('todos')
  const filtered = active === 'todos' ? productos : productos.filter(p => p.cat === active)

  return (
    <section id="menu" className={styles.section}>
      <div className="section-header">
        <div className="section-label">Lo que servimos</div>
        <h2 className="section-title">Nuestro Menú</h2>
        <p className="section-sub">Todo preparado con ingredientes frescos del día. Elige lo que quieras y arma tu pedido.</p>
      </div>

      <div className={styles.tabs}>
        {TABS.map(t => (
          <button
            key={t.key}
            className={`${styles.tab} ${active === t.key ? styles.tabActive : ''}`}
            onClick={() => setActive(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map(p => (
          <div key={p.id} className={styles.card}>
            <div className={styles.cardImg}>{p.emoji}</div>
            <div className={styles.cardBody}>
              <div className={styles.cardName}>{p.nombre}</div>
              <div className={styles.cardDesc}>{p.desc}</div>
              <div className={styles.cardFooter}>
                <span className={styles.price}>${p.precio}.00</span>
                <button className={styles.addBtn} onClick={() => onAdd(p)} title="Agregar">＋</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
