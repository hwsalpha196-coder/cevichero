import styles from './Navbar.module.css'

export default function Navbar() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        <img src="/logo.jpg" alt="Logo" style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <div className={styles.logoText}>El Cevichero</div>
          <div className={styles.logoSub}>Mariscos frescos</div>
        </div>
      </div>
      <ul className={styles.links}>
        <li><a onClick={() => scrollTo('menu')}>Menú</a></li>
        <li><a onClick={() => scrollTo('pedido')}>Hacer Pedido</a></li>
        <li><a onClick={() => scrollTo('nosotros')}>Nosotros</a></li>
        <li><a onClick={() => scrollTo('contacto')}>Contacto</a></li>
      </ul>
      <button className={styles.cta} onClick={() => scrollTo('pedido')}>Pedir Ahora</button>
    </nav>
  )
}
