import { useState } from 'react'
import { productos } from '../data/productos'
import styles from './Menu.module.css'

const TABS = [
  { key: 'todos',      label: 'Todos'        },
  { key: 'mariscos',  label: 'Mariscos'     },
  { key: 'botanas',   label: 'Botanas'      },
  { key: 'charolas',  label: 'Charolas 🤝'  },
  { key: 'preparadas',label: 'Preparadas 🍺' },
  { key: 'clamatos',  label: 'Clamatos'     },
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
            <div className={styles.cardImg}>
              {p.img
                ? <img src={p.img} alt={p.nombre} style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                : <span>{p.emoji}</span>
              }
            </div>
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

      <p className={styles.nota}>⭐ Las charolas individuales son para 2 personas</p>
    </section>
  )
}
