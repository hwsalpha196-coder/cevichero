import styles from './Hero.module.css'

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section className={styles.hero} id="inicio">
      <div className={styles.badge}>🌊 El sabor del mar en tu mesa</div>
      <h1 className={styles.title}>Mariscos El <span className={styles.accent}>Cevichero</span></h1>
      <p className={styles.sub}>Clamatos, mariscos frescos y botanas con el sazón que te hace volver. Pedidos a domicilio y para llevar con un solo mensaje.</p>
      <div className={styles.btns}>
        <button className="btn-primary" onClick={() => scrollTo('pedido')}>Hacer mi pedido 🛒</button>
        <button className="btn-secondary" onClick={() => scrollTo('menu')}>Ver el menú</button>
      </div>
      <svg className={styles.wave} viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" fill="#FFFFFF"/>
      </svg>
    </section>
  )
}
