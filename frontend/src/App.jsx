
import { useState } from 'react'
import './App.css'

const initialMenus = [
  { id: 1, name: 'Matcha Latte', price: 28000, color: '#8fae4a', desc: 'Matcha dan susu segar, seimbang dan lembut.', image: '', active: true },
  { id: 2, name: 'Brown Sugar Matcha Latte', price: 32000, color: '#a3865a', desc: 'Matcha dengan sirup gula aren yang pekat.', image: '', active: true },
  { id: 3, name: 'Strawberry Milk Matcha Latte', price: 34000, color: '#e49aa8', desc: 'Susu stroberi dengan lapisan matcha.', image: '', active: true },
  { id: 4, name: 'Blueberry Matcha', price: 34000, color: '#8c8fc9', desc: 'Matcha dengan blueberry yang segar.', image: '', active: true },
  { id: 5, name: 'Matcha Cloud Crumble', price: 36000, color: '#b9cf86', desc: 'Matcha dengan cloud foam dan crumble.', image: '', active: true },
  { id: 6, name: 'Strawberry Matcha Latte', price: 33000, color: '#e8a0a0', desc: 'Perpaduan stroberi dan matcha.', image: '', active: true },
  { id: 7, name: 'Usucha', price: 25000, color: '#6B8E23', desc: 'Matcha murni ala Jepang, tanpa susu.', image: '', active: true },
]

function formatRupiah(number) {
  return 'Rp' + Number(number).toLocaleString('id-ID')
}

function App() {
  const [menus, setMenus] = useState(initialMenus)
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [view, setView] = useState('kasir')
  const [adminTab, setAdminTab] = useState('dashboard')
  const [showForm, setShowForm] = useState(false)
  const [editingMenu, setEditingMenu] = useState(null)
  const [form, setForm] = useState({
    name: '',
    price: '',
    desc: '',
    image: '',
  })

  function addToCart(menu) {
    const existing = cart.find(item => item.id === menu.id)

    if (existing) {
      setCart(cart.map(item =>
        item.id === menu.id
          ? { ...item, qty: item.qty + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...menu, qty: 1 }])
    }
  }

  function changeQty(id, amount) {
    setCart(cart
      .map(item =>
        item.id === id
          ? { ...item, qty: item.qty + amount }
          : item
      )
      .filter(item => item.qty > 0)
    )
  }

  function openAddForm() {
    setEditingMenu(null)
    setForm({ name: '', price: '', desc: '', image: '' })
    setShowForm(true)
  }

  function openEditForm(menu) {
    setEditingMenu(menu.id)
    setForm({
      name: menu.name,
      price: String(menu.price),
      desc: menu.desc,
      image: menu.image || '',
    })
    setShowForm(true)
  }

  function handleImageChange(event) {
    const file = event.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Silakan pilih file gambar.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setForm(current => ({ ...current, image: reader.result }))
    }
    reader.readAsDataURL(file)
  }

  function saveMenu(event) {
    event.preventDefault()

    if (!form.name.trim() || !form.price || Number(form.price) < 0) {
      alert('Nama dan harga menu harus diisi dengan benar.')
      return
    }

    if (editingMenu !== null) {
      setMenus(menus.map(menu =>
        menu.id === editingMenu
          ? {
              ...menu,
              name: form.name.trim(),
              price: Number(form.price),
              desc: form.desc.trim(),
              image: form.image,
            }
          : menu
      ))

      setCart(cart.map(item =>
        item.id === editingMenu
          ? {
              ...item,
              name: form.name.trim(),
              price: Number(form.price),
              desc: form.desc.trim(),
              image: form.image,
            }
          : item
      ))
    } else {
      const newMenu = {
        id: Date.now(),
        name: form.name.trim(),
        price: Number(form.price),
        desc: form.desc.trim(),
        image: form.image,
        color: '#8fae4a',
        active: true,
      }

      setMenus([...menus, newMenu])
    }

    setShowForm(false)
    setEditingMenu(null)
  }

  function deleteMenu(id) {
    const menu = menus.find(item => item.id === id)
    if (!menu) return

    const confirmed = window.confirm(
      `Yakin ingin menghapus menu "${menu.name}"?`
    )

    if (!confirmed) return

    setMenus(menus.filter(item => item.id !== id))
    setCart(cart.filter(item => item.id !== id))
  }

  function toggleMenu(id) {
    setMenus(menus.map(menu =>
      menu.id === id
        ? { ...menu, active: !menu.active }
        : menu
    ))
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )

  const filteredMenus = menus.filter(menu =>
    menu.active &&
    menu.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <h1>Matchamazu</h1>
          <span>抹茶 Kasir</span>
        </div>

        <nav className="tabs">
          <button
            className={view === 'kasir' ? 'active' : ''}
            onClick={() => setView('kasir')}
          >
            Kasir
          </button>

          <button
            className={view === 'admin' ? 'active' : ''}
            onClick={() => setView('admin')}
          >
            Admin
          </button>
        </nav>
      </header>

      <main className="container">
        {view === 'kasir' ? (
          <div className="pos-layout">
            <section className="menu-section">
              <div className="section-heading">
                <div>
                  <h2>Menu Matchamazu</h2>
                  <p>Pilih minuman favorit pelanggan</p>
                </div>
              </div>

              <input
                className="search-input"
                type="text"
                placeholder="Cari menu..."
                value={search}
                onChange={event => setSearch(event.target.value)}
              />

              <div className="menu-grid">
                {filteredMenus.map(menu => (
                  <button
                    className="menu-card"
                    key={menu.id}
                    onClick={() => addToCart(menu)}
                  >
                    <div
                      className="menu-image"
                      style={{ backgroundColor: menu.color }}
                    >
                      {menu.image ? (
                        <img src={menu.image} alt={menu.name} />
                      ) : (
                        <span>🍵</span>
                      )}
                    </div>

                    <div className="menu-info">
                      <h3>{menu.name}</h3>
                      <p>{menu.desc}</p>
                      <strong>{formatRupiah(menu.price)}</strong>
                    </div>
                  </button>
                ))}
              </div>

              {filteredMenus.length === 0 && (
                <p className="empty-message">Menu tidak ditemukan.</p>
              )}
            </section>

            <aside className="cart-panel">
              <h2>Pesanan</h2>

              {cart.length === 0 ? (
                <div className="empty-cart">
                  <span>🛍️</span>
                  <p>Keranjang masih kosong.</p>
                  <small>Pilih menu untuk memulai pesanan.</small>
                </div>
              ) : (
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.id}>
                      <div>
                        <h4>{item.name}</h4>
                        <p>{formatRupiah(item.price)}</p>
                      </div>

                      <div className="quantity">
                        <button onClick={() => changeQty(item.id, -1)}>
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button onClick={() => changeQty(item.id, 1)}>
                          +
                        </button>
                      </div>

                      <strong>
                        {formatRupiah(item.price * item.qty)}
                      </strong>
                    </div>
                  ))}
                </div>
              )}

              <div className="cart-total">
                <span>Total</span>
                <strong>{formatRupiah(total)}</strong>
              </div>

              <button
                className="pay-button"
                disabled={cart.length === 0}
                onClick={() => alert('Fitur pembayaran akan kita buat berikutnya!')}
              >
                Bayar Sekarang
              </button>
            </aside>
          </div>
        ) : (
          <section className="admin-section">
            <div className="admin-heading">
              <h2>Dashboard Admin</h2>
              <p>Selamat datang di pengelolaan Matchamazu.</p>
            </div>

            <div className="admin-stats">
              <div>
                <span>Total Menu</span>
                <strong>{menus.length}</strong>
              </div>

              <div>
                <span>Total Pesanan Aktif</span>
                <strong>{cart.length}</strong>
              </div>

              <div>
                <span>Total Keranjang</span>
                <strong>{formatRupiah(total)}</strong>
              </div>
            </div>

            <div className="admin-navigation">
              <button
                className={adminTab === 'dashboard' ? 'selected' : ''}
                onClick={() => setAdminTab('dashboard')}
              >
                Ringkasan
              </button>

              <button
                className={adminTab === 'menus' ? 'selected' : ''}
                onClick={() => setAdminTab('menus')}
              >
                Kelola Menu
              </button>
            </div>

            {adminTab === 'dashboard' ? (
              <div className="admin-content">
                <h3>Menu yang tersedia di kasir</h3>
                <p>Berikut daftar menu aktif Matchamazu.</p>

                <div className="admin-menu-preview">
                  {menus.filter(menu => menu.active).map(menu => (
                    <div className="admin-preview-item" key={menu.id}>
                      <strong>{menu.name}</strong>
                      <span>{formatRupiah(menu.price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="admin-content">
                <div className="admin-menu-heading">
                  <div>
                    <h3>Kelola Menu</h3>
                    <p>Tambah, edit, dan atur menu Matchamazu.</p>
                  </div>

                  <button className="add-menu-button" onClick={openAddForm}>
                    + Tambah Menu
                  </button>
                </div>

                <div className="admin-menu-list">
                  {menus.map(menu => (
                    <div
                      className={`admin-menu-item ${!menu.active ? 'inactive' : ''}`}
                      key={menu.id}
                    >
                      <div
                        className="admin-menu-image"
                        style={{ backgroundColor: menu.color }}
                      >
                        {menu.image ? (
                          <img src={menu.image} alt={menu.name} />
                        ) : (
                          <span>🍵</span>
                        )}
                      </div>

                      <div className="admin-menu-detail">
                        <strong>{menu.name}</strong>
                        <span>{menu.desc}</span>
                        <b>{formatRupiah(menu.price)}</b>
                        <small className={menu.active ? 'status-active' : 'status-inactive'}>
                          {menu.active ? 'Aktif' : 'Nonaktif'}
                        </small>
                      </div>

                      <div className="admin-menu-actions">
                        <button onClick={() => openEditForm(menu)}>
                          Edit
                        </button>

                        <button onClick={() => toggleMenu(menu.id)}>
                          {menu.active ? 'Nonaktifkan' : 'Aktifkan'}
                        </button>

                        <button
                          className="delete-menu-button"
                          onClick={() => deleteMenu(menu.id)}
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="menu-form-modal" onClick={event => event.stopPropagation()}>
            <h2>{editingMenu !== null ? 'Edit Menu' : 'Tambah Menu'}</h2>
            <p>Lengkapi informasi menu Matchamazu.</p>

            <form onSubmit={saveMenu}>
              <label htmlFor="menu-name">Nama Menu</label>
              <input
                id="menu-name"
                type="text"
                value={form.name}
                onChange={event =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Contoh: Matcha Latte"
                required
              />

              <label htmlFor="menu-price">Harga (Rp)</label>
              <input
                id="menu-price"
                type="number"
                min="0"
                value={form.price}
                onChange={event =>
                  setForm({ ...form, price: event.target.value })
                }
                placeholder="Contoh: 28000"
                required
              />

              <label htmlFor="menu-desc">Deskripsi</label>
              <textarea
                id="menu-desc"
                value={form.desc}
                onChange={event =>
                  setForm({ ...form, desc: event.target.value })
                }
                placeholder="Deskripsi singkat menu..."
                rows="3"
              />

              <label htmlFor="menu-image">Gambar Menu</label>
              <input
                id="menu-image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />

              {form.image && (
                <div className="image-preview">
                  <img src={form.image} alt="Preview menu" />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image: '' })}
                  >
                    Hapus gambar
                  </button>
                </div>
              )}

              <div className="form-actions">
                <button type="submit" className="save-menu-button">
                  Simpan Menu
                </button>

                <button
                  type="button"
                  className="cancel-menu-button"
                  onClick={() => setShowForm(false)}
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
