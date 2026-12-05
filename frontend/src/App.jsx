
import { useEffect, useState } from 'react';
import './App.css';
import api from './services/api';

function formatRupiah(number) {
  return 'Rp ' + Number(number || 0).toLocaleString('id-ID');
}

function getProductCategory(name = '') {
  const value = name.toLowerCase();
  if (/roll|fries|kentang|takoyaki|cookies|cake|snack|roti|makanan/.test(value)) return 'Makanan';
  if (/paket|combo|bundle|set/.test(value)) return 'Paket';
  if (/snack|chips|keripik/.test(value)) return 'Snack';
  return 'Minuman';
}

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [menus, setMenus] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('kasir');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [discountEnabled, setDiscountEnabled] = useState(false);
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiMessages, setAiMessages] = useState([
    { role: 'assistant', text: 'Halo! Aku Matcha AI. Kamu bisa bertanya tentang penjualan, produk terlaris, dan performa toko. Untuk saat ini, jawaban masih berupa demo frontend.' }
  ]);
  const [analyticsRange, setAnalyticsRange] = useState('7 hari');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [cashierName, setCashierName] = useState('');
  const [cashierEmail, setCashierEmail] = useState('');
  const [cashierPassword, setCashierPassword] = useState('');

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Memeriksa sesi login ketika aplikasi dibuka
  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      setUser(null);
      return;
    }

    api.get('/auth/me')
      .then(response => {
        const currentUser = response.data.data;
        setUser(currentUser);
        localStorage.setItem('user', JSON.stringify(currentUser));
      })
      .catch(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
      });
  }, []);

  // Mengambil produk dari database
  useEffect(() => {
    if (!user) return;

    fetchProducts();
  }, [user]);

  async function fetchProducts() {
    try {
      setLoading(true);

      const response = await api.get('/products');
      const products = response.data.data || [];

      const formattedProducts = products.map(product => ({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        desc: product.description || '',
        image: product.image || '',
        stock: Number(product.stock || 0),
        color: '#8fae4a',
        active: true,
      }));

      setMenus(formattedProducts);
    } catch (error) {
      console.error('Gagal mengambil produk:', error);
      setMessage(
        error.response?.data?.message ||
        'Gagal mengambil produk dari server.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Login Admin dan Kasir
  async function handleLogin(event) {
    event.preventDefault();

    try {
      setLoginLoading(true);
      setMessage('');

      const response = await api.post('/auth/login', {
        email,
        password,
      });

      const { token, user: loggedInUser } = response.data.data;

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(loggedInUser));

      setUser(loggedInUser);
      setPassword('');
      setEmail('');
      setActiveTab('dashboard');
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Login gagal. Periksa koneksi server.'
      );
    } finally {
      setLoginLoading(false);
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setUser(null);
    setCart([]);
    setOrders([]);
    setMenus([]);
    setActiveTab('dashboard');
    setMessage('');
  }

  // Menambahkan produk ke keranjang
  function addToCart(menu) {
    if (menu.stock <= 0) {
      alert('Stok produk habis.');
      return;
    }

    const existing = cart.find(item => item.id === menu.id);
    const currentQty = existing ? existing.qty : 0;

    if (currentQty >= menu.stock) {
      alert('Jumlah pesanan melebihi stok.');
      return;
    }

    if (existing) {
      setCart(current =>
        current.map(item =>
          item.id === menu.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart(current => [
        ...current,
        { ...menu, qty: 1 },
      ]);
    }
  }

  // Mengubah jumlah produk
  function changeQty(id, amount) {
    setCart(current =>
      current
        .map(item => {
          if (item.id !== id) return item;

          const newQty = item.qty + amount;

          if (newQty > item.stock) {
            alert('Jumlah pesanan melebihi stok.');
            return item;
          }

          return { ...item, qty: newQty };
        })
        .filter(item => item.qty > 0)
    );
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const filteredMenus = menus.filter(menu =>
    menu.name.toLowerCase().includes(search.toLowerCase())
  );

  const analyticsOrders = orders || [];
  const analyticsRevenue = analyticsOrders.reduce((sum, order) =>
    sum + Number(order.total_price ?? order.total_amount ?? order.total ?? 0), 0);
  const productSales = analyticsOrders.reduce((acc, order) => {
    const details = order.items || order.order_items || order.details || [];
    details.forEach(item => {
      const name = item.product_name || item.name || item.product?.name || 'Produk';
      const qty = Number(item.quantity || item.qty || 0);
      acc[name] = (acc[name] || 0) + qty;
    });
    return acc;
  }, {});
  const topProducts = Object.entries(productSales).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxProductSales = Math.max(1, ...topProducts.map(item => item[1]));

  function handleAskAI(event) {
    event.preventDefault();
    const question = aiQuestion.trim();
    if (!question) return;
    const reply = `Ini masih tampilan demo Tanya AI. Data transaksi yang sedang dimuat berjumlah ${analyticsOrders.length} transaksi dengan total nilai ${formatRupiah(analyticsRevenue)}. Setelah API AI dan data penjualan dari tim diintegrasikan, aku bisa memberikan analisis yang lebih spesifik untuk pertanyaan: "${question}".`;
    setAiMessages(current => [
      ...current,
      { role: 'user', text: question },
      { role: 'assistant', text: reply }
    ]);
    setAiQuestion('');
  }

  // Checkout transaksi
  async function handleCheckout() {
    if (cart.length === 0) {
      alert('Keranjang masih kosong.');
      return;
    }

    const confirmed = window.confirm(
      `Total pembayaran ${formatRupiah(total)}. Lanjutkan transaksi?`
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      const response = await api.post('/orders', {
        items: cart.map(item => ({
          product_id: item.id,
          quantity: item.qty,
        })),
      });

      alert(
        response.data.message ||
        'Transaksi berhasil disimpan!'
      );

      setCart([]);
      await fetchProducts();

      if (activeTab === 'orders') {
        await fetchOrders();
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
        'Transaksi gagal. Silakan coba kembali.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Mengambil daftar transaksi
  async function fetchOrders() {
    try {
      setLoading(true);

      const response = await api.get('/orders');
      setOrders(response.data.data || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Gagal mengambil data transaksi.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Membuat akun Kasir oleh Admin
  async function handleCreateCashier(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setMessage('');

      const response = await api.post('/auth/register', {
        name: cashierName,
        email: cashierEmail,
        password: cashierPassword,
      });

      setMessage(
        response.data.message ||
        'Akun Kasir berhasil dibuat.'
      );

      setCashierName('');
      setCashierEmail('');
      setCashierPassword('');
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        'Gagal membuat akun Kasir.'
      );
    } finally {
      setLoading(false);
    }
  }

  // Tampilan Login
  if (!user) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f4f5ed',
          padding: '20px',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '420px',
            background: '#fff',
            padding: '36px',
            borderRadius: '20px',
            boxShadow: '0 8px 35px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h1 style={{ color: '#526b2d', marginBottom: '6px' }}>
              Matchamazu
            </h1>
            <p style={{ color: '#777' }}>抹茶 Kasir</p>
            <h2 style={{ marginTop: '28px' }}>Selamat Datang!</h2>
            <p style={{ color: '#777' }}>
              Silakan login untuk melanjutkan.
            </p>
          </div>

          {message && (
            <div
              style={{
                background: '#fff0f0',
                color: '#b42318',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '16px',
              }}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <label style={{ display: 'block', marginBottom: '8px' }}>
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={event => setEmail(event.target.value)}
              placeholder="Masukkan email"
              required
              style={{
                width: '100%',
                padding: '13px',
                border: '1px solid #ddd',
                borderRadius: '9px',
                marginBottom: '18px',
                boxSizing: 'border-box',
              }}
            />

            <label style={{ display: 'block', marginBottom: '8px' }}>
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Masukkan password"
              required
              style={{
                width: '100%',
                padding: '13px',
                border: '1px solid #ddd',
                borderRadius: '9px',
                marginBottom: '22px',
                boxSizing: 'border-box',
              }}
            />

            <button
              type="submit"
              disabled={loginLoading}
              style={{
                width: '100%',
                padding: '14px',
                background: '#718d3e',
                color: '#fff',
                border: 'none',
                borderRadius: '9px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              {loginLoading ? 'Memproses...' : 'Login'}
            </button>
          </form>

          <p
            style={{
              textAlign: 'center',
              fontSize: '12px',
              color: '#999',
              marginTop: '22px',
            }}
          >
            Matchamazu Point of Sale
          </p>
        </div>
      </div>
    );
  }

  // Tampilan utama setelah login
  return (
    <div className={`app-shell ${mobileMenuOpen ? 'mobile-menu-open' : ''} ${mobileCartOpen ? 'mobile-cart-view' : ''}`}>
      <button className="mobile-sidebar-backdrop" aria-label="Tutup menu" onClick={() => setMobileMenuOpen(false)} />
      <aside className="sidebar">
        <div className="brand sidebar-brand">
          <div className="brand-mark">🍵</div>
          <div>
            <h1>Matchamazu</h1>
            <span>抹茶 Cafe</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Menu utama">
          <button className={activeTab === 'kasir' ? 'active' : ''} onClick={() => { setActiveTab('kasir'); setMobileMenuOpen(false); }}>
            <span className="nav-icon">🛒</span> Kasir (POS)
          </button>
          <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => { setActiveTab('orders'); setMobileMenuOpen(false); fetchOrders(); }}>
            <span className="nav-icon">◷</span> Riwayat Transaksi
          </button>
          <button className={activeTab === 'products' ? 'active' : ''} onClick={() => { setActiveTab('products'); setMobileMenuOpen(false); }}>
            <span className="nav-icon">▣</span> Produk
          </button>
          <button className={activeTab === 'stock' ? 'active' : ''} onClick={() => { setActiveTab('stock'); setMobileMenuOpen(false); }}>
            <span className="nav-icon">▤</span> Stok Bahan
          </button>
          <button className={activeTab === 'reports' ? 'active' : ''} onClick={() => { setActiveTab('reports'); setMobileMenuOpen(false); fetchOrders(); }}>
            <span className="nav-icon">▥</span> Analitik Penjualan
          </button>
          <button className={activeTab === 'ai' ? 'active' : ''} onClick={() => { setActiveTab('ai'); setMobileMenuOpen(false); }}>
            <span className="nav-icon">✦</span> Tanya AI
          </button>
          <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => { setActiveTab('settings'); setMobileMenuOpen(false); }}>
            <span className="nav-icon">⚙</span> Pengaturan
          </button>
        </nav>

        <button className="logout-button" onClick={() => { setMobileMenuOpen(false); handleLogout(); }}>
          <span className="nav-icon">↪</span> Keluar
        </button>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button type="button" className="mobile-menu-button" onClick={() => setMobileMenuOpen(true)} aria-label="Buka menu">☰</button>
          <div className="topbar-title">
            <h2>{activeTab === 'kasir' ? 'Kasir (POS)' : activeTab === 'orders' ? 'Riwayat Transaksi' : activeTab === 'products' ? 'Produk' : activeTab === 'stock' ? 'Stok Bahan' : activeTab === 'reports' ? 'Analitik Penjualan' : activeTab === 'ai' ? 'Tanya AI' : 'Pengaturan'}</h2>
            <p>Selamat datang, {user.name}</p>
          </div>
          <div className="topbar-right">
            <span className="topbar-chip">▣ {new Date().toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <span className="topbar-chip">◷ {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
            <span className="user-chip"><span className="user-avatar">♙</span>{user.role === 'admin' ? 'Admin' : 'Kasir'}</span>
          </div>
        </header>
      <main className="container">
        <div style={{ marginBottom: '24px' }}>
          <h2>
            Halo, {user.name}!
          </h2>
          <p>
            Login sebagai {user.role === 'admin' ? 'Admin' : 'Kasir'}
          </p>
        </div>

        {message && (
          <div
            style={{
              padding: '12px',
              marginBottom: '18px',
              background: '#edf4e5',
              borderRadius: '8px',
            }}
          >
            {message}
          </div>
        )}

        {/* HALAMAN KASIR */}
        {activeTab === 'kasir' && (
          <>
          <div className="pos-layout">
            <section className="menu-section">
              <div className="catalog-toolbar">
                <div className="catalog-search-wrap">
                  <span className="search-symbol">⌕</span>
                  <input
                    className="search-input catalog-search"
                    type="text"
                    placeholder="Cari menu (mis. Matcha, Latte, dll)"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                  />
                </div>
                <button
                  className="barcode-button"
                  type="button"
                  title="Scan barcode (fitur kamera akan dihubungkan nanti)"
                  onClick={() => setMessage('Fitur scan barcode akan dihubungkan pada tahap berikutnya.')}
                >
                  ▥
                </button>
              </div>

              <div className="category-tabs">
                {[
                  { name: 'Semua', icon: '' },
                  
                ].map(category => (
                  <button
                    type="button"
                    key={category.name}
                    className={`category-button ${activeCategory === category.name ? 'selected' : ''}`}
                    onClick={() => setActiveCategory(category.name)}
                  >
                    {category.icon && <span>{category.icon}</span>}
                    {category.name}
                  </button>
                ))}
              </div>

              {loading && <p className="loading-label">Memuat produk...</p>}

              <div className="menu-grid">
                {menus
                  .filter(menu => menu.name.toLowerCase().includes(search.toLowerCase()))
                  .filter(menu => activeCategory === 'Semua' || getProductCategory(menu.name) === activeCategory)
                  .map(menu => (
                    <article className="menu-card" key={menu.id}>
                      <button
                        type="button"
                        className="menu-card-main"
                        onClick={() => addToCart(menu)}
                        disabled={menu.stock <= 0}
                        aria-label={`Tambah ${menu.name} ke pesanan`}
                      >
                        <div className="menu-image" style={{ backgroundColor: menu.color }}>
                          {menu.image ? (
                            <img src={menu.image} alt={menu.name} />
                          ) : (
                            <span>🍵</span>
                          )}
                        </div>
                        <div className="menu-info">
                          <h3>{menu.name}</h3>
                          <strong>{formatRupiah(menu.price)}</strong>
                          {menu.stock <= 0 && <small className="stock-empty">Stok habis</small>}
                        </div>
                      </button>
                      <button
                        type="button"
                        className="add-product-button"
                        onClick={() => addToCart(menu)}
                        disabled={menu.stock <= 0}
                        aria-label={`Tambah satu ${menu.name}`}
                      >
                        +
                      </button>
                    </article>
                  ))}
              </div>

              {!loading && menus.filter(menu =>
                menu.name.toLowerCase().includes(search.toLowerCase()) &&
                (activeCategory === 'Semua' || getProductCategory(menu.name) === activeCategory)
              ).length === 0 && (
                <p className="empty-message">Produk tidak ditemukan.</p>
              )}
            </section>

            <aside className={`cart-panel ${mobileCartOpen ? 'mobile-cart-open' : ''}`}>
              <div className="cart-heading">
                <h2>Pesanan ({cart.reduce((sum, item) => sum + item.qty, 0)})</h2>
                <button
                  type="button"
                  className="clear-cart-button"
                  onClick={() => setCart([])}
                  disabled={cart.length === 0}
                >
                  ♜ Hapus Semua
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="empty-cart">
                  <span>🛍️</span>
                  <p>Keranjang masih kosong.</p>
                  <small>Pilih produk untuk memulai pesanan.</small>
                </div>
              ) : (
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-thumb">
                        {item.image ? <img src={item.image} alt="" /> : <span>🍵</span>}
                      </div>
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>{formatRupiah(item.price)}</p>
                      </div>
                      <div className="quantity">
                        <button type="button" onClick={() => changeQty(item.id, -1)}>−</button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => changeQty(item.id, 1)}>+</button>
                      </div>
                      <button
                        type="button"
                        className="remove-item-button"
                        title={`Hapus ${item.name}`}
                        onClick={() => setCart(current => current.filter(product => product.id !== item.id))}
                      >
                        ⋮
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal ({cart.reduce((sum, item) => sum + item.qty, 0)} item)</span>
                  <strong>{formatRupiah(total)}</strong>
                </div>
                <div className="summary-row discount-row">
                  <span>Diskon</span>
                  <button
                    type="button"
                    className="discount-button"
                    onClick={() => setDiscountEnabled(value => !value)}
                    disabled={cart.length === 0}
                  >
                    {discountEnabled ? '✓ Diskon 5% aktif' : '+ Tambah Diskon'}
                  </button>
                </div>
                <div className="summary-row">
                  <span>Pajak (0%)</span>
                  <strong>{formatRupiah(0)}</strong>
                </div>
                <div className="grand-total">
                  <strong>Total Bayar</strong>
                  <strong>{formatRupiah(total - (discountEnabled ? total * 0.05 : 0))}</strong>
                </div>
              </div>

              <div className="cart-actions">
                <button
                  type="button"
                  className="save-order-button"
                  disabled={cart.length === 0}
                  onClick={() => {
                    const savedOrders = JSON.parse(localStorage.getItem('matchamazu_saved_orders') || '[]');
                    savedOrders.push({
                      id: Date.now(),
                      items: cart,
                      total: total - (discountEnabled ? total * 0.05 : 0),
                      savedAt: new Date().toISOString()
                    });
                    localStorage.setItem('matchamazu_saved_orders', JSON.stringify(savedOrders));
                    setMessage('Pesanan berhasil disimpan di perangkat ini.');
                  }}
                >
                  ♧ Simpan Pesanan
                </button>
                <button
                  type="button"
                  className="pay-button"
                  disabled={cart.length === 0 || loading}
                  onClick={handleCheckout}
                >
                  ▣ {loading ? 'Memproses...' : 'Bayar'}
                </button>
              </div>
            </aside>
          </div>
          <button type="button" className="mobile-cart-toggle" onClick={() => setMobileCartOpen(value => !value)}><span>🛒 Pesanan ({cart.reduce((sum, item) => sum + item.qty, 0)})</span><strong>{formatRupiah(total - (discountEnabled ? total * 0.05 : 0))}</strong><span>›</span></button>
          </>
        )}

        {/* DASHBOARD ADMIN */}
        {activeTab === 'dashboard' && user.role === 'admin' && (
          <section className="admin-section">
            <div className="admin-heading">
              <h2>Dashboard Admin</h2>
              <p>Ringkasan pengelolaan Matchamazu.</p>
            </div>

            <div className="admin-stats">
              <div>
                <span>Total Produk</span>
                <strong>{menus.length}</strong>
              </div>

              <div>
                <span>Total Transaksi</span>
                <strong>{orders.length}</strong>
              </div>

              <div>
                <span>Role Akun</span>
                <strong>Admin</strong>
              </div>
            </div>

            <div className="admin-content">
              <h3>Produk Matchamazu</h3>
              <p>Data produk yang tersimpan di database.</p>

              {menus.map(menu => (
                <div
                  key={menu.id}
                  className="admin-preview-item"
                >
                  <strong>{menu.name}</strong>
                  <span>{formatRupiah(menu.price)}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* KELOLA KASIR */}
        {activeTab === 'cashiers' && user.role === 'admin' && (
          <section className="admin-section">
            <div className="admin-heading">
              <h2>Kelola Akun Kasir</h2>
              <p>Buat akun baru untuk karyawan Kasir.</p>
            </div>

            <div className="admin-content">
              <form onSubmit={handleCreateCashier}>
                <label>Nama Kasir</label>
                <input
                  className="search-input"
                  value={cashierName}
                  onChange={event => setCashierName(event.target.value)}
                  placeholder="Masukkan nama kasir"
                  required
                />

                <label>Email Kasir</label>
                <input
                  className="search-input"
                  type="email"
                  value={cashierEmail}
                  onChange={event => setCashierEmail(event.target.value)}
                  placeholder="Masukkan email kasir"
                  required
                />

                <label>Password Kasir</label>
                <input
                  className="search-input"
                  type="password"
                  minLength="8"
                  value={cashierPassword}
                  onChange={event => setCashierPassword(event.target.value)}
                  placeholder="Minimal 8 karakter"
                  required
                />

                <button
                  className="pay-button"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Memproses...' : 'Buat Akun Kasir'}
                </button>
              </form>
            </div>
          </section>
        )}

        {/* RIWAYAT TRANSAKSI */}
        {activeTab === 'orders' && (
          <section className="admin-section">
            <div className="admin-heading">
              <h2>Riwayat Transaksi</h2>
              <p>
                {user.role === 'admin'
                  ? 'Daftar seluruh transaksi.'
                  : 'Daftar transaksi akun Kasir ini.'}
              </p>
            </div>

            <button
              className="add-menu-button"
              onClick={fetchOrders}
            >
              Muat Ulang
            </button>

            {orders.length === 0 ? (
              <p className="empty-message">
                Belum ada transaksi.
              </p>
            ) : (
              <div className="admin-content">
                {orders.map((order, index) => (
                  <div
                    className="admin-preview-item"
                    key={order.id || index}
                  >
                    <div>
                      <strong>
                        Pesanan #{order.id}
                      </strong>
                      <p>
                        {order.customer_name ||
                          order.user_name ||
                          'Transaksi Matchamazu'}
                      </p>
                      <small>
                        Status: {order.status || 'pending'}
                      </small>
                    </div>

                    <strong>
                      {formatRupiah(order.total_price ?? order.total_amount ?? order.total)}
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
        {activeTab === 'reports' && (
          <section className="analytics-page">
            <div className="analytics-intro">
              <div>
                <h2>Analitik Penjualan</h2>
                <p>Pantau performa penjualan dan temukan insight untuk Matchamazu.</p>
              </div>
              <button className="analytics-refresh" onClick={fetchOrders} disabled={loading}>
                ↻ {loading ? 'Memuat...' : 'Perbarui Data'}
              </button>
            </div>

            <div className="analytics-note">
              <span>ⓘ</span>
              <p>Ringkasan dihitung dari data transaksi yang tersedia melalui API. Grafik produk memerlukan detail item pada data transaksi.</p>
            </div>

            <div className="analytics-kpis">
              <article className="analytics-kpi">
                <span>Total Pendapatan</span>
                <strong>{formatRupiah(analyticsRevenue)}</strong>
                <small>Akumulasi transaksi yang dimuat</small>
              </article>
              <article className="analytics-kpi">
                <span>Total Transaksi</span>
                <strong>{analyticsOrders.length}</strong>
                <small>Pesanan tercatat</small>
              </article>
              <article className="analytics-kpi">
                <span>Rata-rata Transaksi</span>
                <strong>{formatRupiah(analyticsOrders.length ? analyticsRevenue / analyticsOrders.length : 0)}</strong>
                <small>Nilai rata-rata per pesanan</small>
              </article>
              <article className="analytics-kpi">
                <span>Produk dalam Katalog</span>
                <strong>{menus.length}</strong>
                <small>Produk tersedia di sistem</small>
              </article>
            </div>

            <div className="analytics-grid">
              <article className="analytics-card">
                <div className="analytics-card-heading">
                  <div><h3>Produk Terlaris</h3><p>Berdasarkan jumlah item dalam detail transaksi</p></div>
                </div>
                {topProducts.length ? (
                  <div className="product-ranking">
                    {topProducts.map(([name, qty], index) => (
                      <div className="ranking-row" key={name}>
                        <div className="ranking-label"><span>{index + 1}. {name}</span><strong>{qty} terjual</strong></div>
                        <div className="ranking-track"><span style={{ width: `${(qty / maxProductSales) * 100}%` }} /></div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="analytics-empty">
                    <span>📊</span>
                    <strong>Belum ada data produk terjual</strong>
                    <p>Grafik akan terisi jika API riwayat transaksi menyertakan detail item produk.</p>
                  </div>
                )}
              </article>

              <article className="analytics-card">
                <div className="analytics-card-heading">
                  <div><h3>Ringkasan Transaksi</h3><p>Status transaksi yang dimuat dari server</p></div>
                </div>
                {analyticsOrders.length ? (
                  <div className="status-summary">
                    {['completed', 'processing', 'pending', 'cancelled'].map(status => {
                      const count = analyticsOrders.filter(order => String(order.status || '').toLowerCase() === status).length;
                      return <div className="status-summary-row" key={status}><span>{status === 'completed' ? 'Selesai' : status === 'processing' ? 'Diproses' : status === 'pending' ? 'Menunggu' : 'Dibatalkan'}</span><strong>{count}</strong></div>;
                    })}
                  </div>
                ) : (
                  <div className="analytics-empty"><span>🧾</span><strong>Belum ada transaksi</strong><p>Data ringkasan akan muncul setelah transaksi tercatat.</p></div>
                )}
              </article>
            </div>

            <article className="analytics-card analytics-table-card">
              <div className="analytics-card-heading"><div><h3>Transaksi Terbaru</h3><p>Daftar transaksi yang berhasil dimuat</p></div></div>
              {analyticsOrders.length ? (
                <div className="analytics-table-wrap">
                  <table className="analytics-table">
                    <thead><tr><th>ID Pesanan</th><th>Tanggal</th><th>Status</th><th>Total</th></tr></thead>
                    <tbody>
                      {analyticsOrders.slice(0, 8).map((order, index) => (
                        <tr key={order.id || index}>
                          <td>#{order.id || index + 1}</td>
                          <td>{order.created_at ? new Date(order.created_at).toLocaleDateString('id-ID') : '—'}</td>
                          <td><span className="analytics-status">{order.status || 'Tidak diketahui'}</span></td>
                          <td>{formatRupiah(order.total_price ?? order.total_amount ?? order.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <p className="analytics-no-data">Belum ada transaksi untuk ditampilkan.</p>}
            </article>
          </section>
        )}

        {activeTab === 'ai' && (
          <section className="ai-page">
            <div className="ai-welcome">
              <div className="ai-avatar">✦</div>
              <div><h2>Halo, aku Matcha AI!</h2><p>Asisten bisnis Matchamazu untuk membantu memahami data penjualan.</p></div>
            </div>
            <div className="ai-suggestions">
              {['Produk apa yang paling laris?', 'Bagaimana ringkasan penjualan?', 'Apa yang perlu ditingkatkan dari toko?'].map(question => (
                <button type="button" key={question} onClick={() => setAiQuestion(question)}>{question} <span>↗</span></button>
              ))}
            </div>
            <div className="ai-chat-panel">
              <div className="ai-chat-header"><strong>Percakapan</strong><span>Mode demo frontend</span></div>
              <div className="ai-chat-messages">
                {aiMessages.map((message, index) => (
                  <div className={`ai-message ${message.role}`} key={index}>
                    <span className="ai-message-avatar">{message.role === 'assistant' ? '✦' : 'Kamu'}</span>
                    <p>{message.text}</p>
                  </div>
                ))}
              </div>
              <form className="ai-chat-form" onSubmit={handleAskAI}>
                <input value={aiQuestion} onChange={event => setAiQuestion(event.target.value)} placeholder="Tanyakan sesuatu tentang bisnis Matchamazu..." />
                <button type="submit" disabled={!aiQuestion.trim()}>Kirim ↑</button>
              </form>
              <small className="ai-disclaimer">Jawaban saat ini hanya simulasi tampilan. Integrasi layanan Generative AI akan dilakukan bersama tim.</small>
            </div>
          </section>
        )}

        {['products', 'stock', 'settings'].includes(activeTab) && (
          <section className="admin-section placeholder-section">
            <div className="admin-heading">
              <h2>{activeTab === 'products' ? 'Produk' : activeTab === 'stock' ? 'Stok Bahan' : activeTab === 'reports' ? 'Analitik Penjualan' : activeTab === 'ai' ? 'Tanya AI' : 'Pengaturan'}</h2>
              <p>Menu ini sudah disiapkan pada navigasi. Fitur detailnya akan kita buat setelah tampilan utama selesai.</p>
            </div>
          </section>
        )}
      </main>
      </div>
    </div>
  );
}

export default App;
