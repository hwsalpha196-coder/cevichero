import { useState } from 'react'
import styles from './Pedido.module.css'

// ← CAMBIA ESTE NÚMERO POR EL TUYO (con código de país, sin + ni espacios)
const WHATSAPP_NUM = '526658457365'

export default function Pedido({ cart, onChangeQty }) {
  const [form, setForm] = useState({ nombre: '', telefono: '', entrega: '', direccion: '', notas: '' })

  const total = Object.entries(cart).reduce((sum, [id, item]) => sum + item.precio * item.qty, 0)
  const count = Object.values(cart).reduce((s, i) => s + i.qty, 0)

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const enviar = () => {
    if (!form.nombre) return alert('Por favor ingresa tu nombre.')
    if (!form.telefono) return alert('Por favor ingresa tu teléfono.')
    if (!form.entrega) return alert('Selecciona si recoges en local o a domicilio.')
    if (form.entrega === 'domicilio' && !form.direccion) return alert('Ingresa tu dirección de entrega.')
    if (count === 0) return alert('Tu carrito está vacío. Agrega productos del menú.')

    let msg = `🦞 *NUEVO PEDIDO - El Cevichero*\n\n`
    msg += `👤 *Nombre:* ${form.nombre}\n`
    msg += `📱 *Teléfono:* ${form.telefono}\n`
    msg += `🚗 *Entrega:* ${form.entrega === 'recoger' ? 'Recoger en local' : `Domicilio: ${form.direccion}`}\n\n`
    msg += `📋 *Productos:*\n`
    Object.values(cart).forEach(i => {
      msg += `  • ${i.nombre} x${i.qty} — $${i.precio * i.qty}\n`
    })
    msg += `\n💰 *Total: $${total}.00*\n`
    if (form.notas) msg += `\n📝 *Notas:* ${form.notas}`

    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <section id="pedido" className={styles.section}>
      <div className="section-header">
        <div className="section-label">Tu orden</div>
        <h2 className="section-title">Hacer mi Pedido</h2>
        <p className="section-sub">Agrega productos desde el menú, llena tus datos y te mandamos la confirmación por WhatsApp al instante.</p>
      </div>

      <div className={styles.layout}>
        {/* Formulario */}
        <div>
          <div className="form-group">
            <label>Nombre completo *</label>
            <input name="nombre" value={form.nombre} onChange={handle} placeholder="Ej. Juan García" />
          </div>
          <div className="form-group">
            <label>Teléfono *</label>
            <input name="telefono" value={form.telefono} onChange={handle} placeholder="664 123 4567" />
          </div>
          <div className="form-group">
            <label>Tipo de entrega *</label>
            <select name="entrega" value={form.entrega} onChange={handle}>
              <option value="">Selecciona...</option>
              <option value="recoger">Recoger en local</option>
              <option value="domicilio">Entrega a domicilio</option>
            </select>
          </div>
          {form.entrega === 'domicilio' && (
            <div className="form-group">
              <label>Dirección de entrega *</label>
              <input name="direccion" value={form.direccion} onChange={handle} placeholder="Calle, número, colonia" />
            </div>
          )}
          <div className="form-group">
            <label>Notas especiales</label>
            <textarea name="notas" value={form.notas} onChange={handle} placeholder="Sin chile, extra limón, sin cebolla..." />
          </div>
        </div>

        {/* Carrito */}
        <div className={styles.cartPanel}>
          <div className={styles.cartTitle}>
            🛒 Tu carrito <span className={styles.badge}>{count}</span>
          </div>

          <div className={styles.cartItems}>
            {count === 0
              ? <p className={styles.empty}>Agrega productos desde el menú ↑</p>
              : Object.values(cart).map(item => (
                  <div key={item.id} className={styles.cartItem}>
                    <span className={styles.itemName}>{item.nombre}</span>
                    <div className={styles.qty}>
                      <button className={styles.qtyBtn} onClick={() => onChangeQty(item.id, -1)}>−</button>
                      <span className={styles.qtyNum}>{item.qty}</span>
                      <button className={styles.qtyBtn} onClick={() => onChangeQty(item.id, +1)}>+</button>
                    </div>
                    <span className={styles.itemPrice}>${item.precio * item.qty}</span>
                  </div>
                ))
            }
          </div>

          <div className={styles.cartTotal}>
            <span>Total</span>
            <span>${total}.00</span>
          </div>

          <button className={styles.waBtn} onClick={enviar}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.559 4.122 1.535 5.853L.057 23.927a.75.75 0 00.916.916l6.074-1.478A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.916 0-3.714-.511-5.265-1.404l-.378-.222-3.909.95.969-3.818-.247-.394A9.722 9.722 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
            </svg>
            Enviar pedido por WhatsApp
          </button>
          <p className={styles.hint}>Te confirmamos disponibilidad en minutos</p>
        </div>
      </div>
    </section>
  )
}
