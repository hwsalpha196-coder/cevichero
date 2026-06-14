import styles from './Nosotros.module.css'

const features = [
  { icon: '🌊', title: 'Ingredientes frescos',  text: 'Seleccionamos los mejores mariscos del día para que tu pedido siempre sea de primera.' },
  { icon: '⚡', title: 'Pedidos rápidos',        text: 'Confirma tu pedido por WhatsApp en minutos. Sin complicaciones, sin apps de terceros.' },
  { icon: '🍋', title: 'Sazón auténtico',        text: 'Nuestras recetas llevan el toque que te hace querer regresar. Ceviche, aguachile y más.' },
  { icon: '🚗', title: 'A domicilio o local',    text: 'Recoge en nuestro local o pide que te llevemos tu pedido directo a donde estés.' },
]

export default function Nosotros() {
  return (
    <section id="nosotros" className={styles.section}>
      <div className="section-header">
        <div className="section-label" style={{ color: 'var(--teal)' }}>Quiénes somos</div>
        <h2 className="section-title" style={{ color: 'var(--white)' }}>El sabor de siempre,<br/>hecho con cariño</h2>
        <p className="section-sub" style={{ color: 'rgba(255,255,255,0.65)' }}>En El Cevichero nos dedicamos a traerte el mejor sabor del mar con ingredientes frescos y recetas que no fallan.</p>
      </div>
      <div className={styles.grid}>
        {features.map(f => (
          <div key={f.title} className={styles.card}>
            <div className={styles.icon}>{f.icon}</div>
            <div className={styles.title}>{f.title}</div>
            <p className={styles.text}>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
