
import { useEffect, useState } from 'react';
import './App.css';
import api from './services/api';

function formatRupiah(number) {
  return 'Rp' + Number(number || 0).toLocaleString('id-ID');
}

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [menus, setMenus] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [cashierName, setCashierName] = useState('');
  const [cashierEmail, setCashierEmail] = useState('');
  const [cashierPassword, setCashierPassword] = useState('');

  // State Kelola Katalog
const [productName, setProductName] = useState('');
const [productDescription, setProductDescription] = useState('');
const [productPrice, setProductPrice] = useState('');
const [productStock, setProductStock] = useState('');
const [productImage, setProductImage] = useState(null);
const [editingProduct, setEditingProduct] = useState(null);

  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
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
        image: product.image
  ? `http://localhost:3000${product.image}`
  : '',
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
  const confirmed = window.confirm(
    'Apakah kamu yakin ingin logout dari Matchamazu?'
  );

  if (!confirmed) return;

  localStorage.removeItem('token');
  localStorage.removeItem('user');

  setUser(null);
  setCart([]);
  setOrders([]);
  setMenus([]);
  setSelectedOrder(null);
  setActiveTab('dashboard');
  setMessage('');
}
u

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

async function fetchOrderDetail(orderId) {
  try {
    setLoading(true);
    setMessage('');

    const response = await api.get(`/orders/${orderId}`);

    setSelectedOrder(response.data.data);
  } catch (error) {
    setMessage(
      error.response?.data?.message ||
      'Gagal mengambil detail transaksi.'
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

  
// Menambahkan produk
async function handleCreateProduct(event) {
  event.preventDefault();

  try {
    setLoading(true);
    setMessage('');

    const formData = new FormData();

    formData.append('name', productName);
    formData.append('description', productDescription);
    formData.append('price', Number(productPrice));
    formData.append('stock', Number(productStock));

    if (productImage) {
      formData.append('image', productImage);
    }

    await api.post('/products', formData);

    setMessage('Produk berhasil ditambahkan!');

    setProductName('');
    setProductDescription('');
    setProductPrice('');
    setProductStock('');
    setProductImage(null);

    await fetchProducts();
  } catch (error) {
    setMessage(
      error.response?.data?.message ||
      'Gagal menambahkan produk.'
    );
  } finally {
    setLoading(false);
  }
}


function handleEditProduct(menu) {
  setEditingProduct(menu);
  setProductName(menu.name);
  setProductDescription(menu.desc || '');
  setProductPrice(String(menu.price));
  setProductStock(String(menu.stock));
  setProductImage(null);

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
}

async function handleUpdateProduct(event) {
  event.preventDefault();

  if (!editingProduct) return;

  try {
    setLoading(true);
    setMessage('');

    const formData = new FormData();

    formData.append('name', productName);
    formData.append('description', productDescription);
    formData.append('price', Number(productPrice));
    formData.append('stock', Number(productStock));

    if (productImage) {
      formData.append('image', productImage);
    }

    await api.put(`/products/${editingProduct.id}`, formData);

    setMessage('Produk berhasil diperbarui!');

    setEditingProduct(null);
    setProductName('');
    setProductDescription('');
    setProductPrice('');
    setProductStock('');
    setProductImage(null);

    await fetchProducts();
  } catch (error) {
    setMessage(
      error.response?.data?.message ||
      'Gagal memperbarui produk.'
    );
  } finally {
    setLoading(false);
  }
}

async function handleDeleteProduct(id) {
  const confirmed = window.confirm(
    'Apakah kamu yakin ingin menghapus produk ini?'
  );

  if (!confirmed) return;

  try {
    setLoading(true);
    setMessage('');

    await api.delete(`/products/${id}`);

    setMessage('Produk berhasil dihapus!');

    await fetchProducts();
  } catch (error) {
    setMessage(
      error.response?.data?.message ||
      'Gagal menghapus produk.'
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
    <div className="app">
      <header className="header">
        <div className="brand">
          <h1>Matchamazu</h1>
          <span>抹茶 Kasir</span>
        </div>

        <div className="tabs">
          {user.role === 'admin' && (
            <>
              <button
                className={activeTab === 'dashboard' ? 'active' : ''}
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard
              </button>

              <button
                className={activeTab === 'cashiers' ? 'active' : ''}
                onClick={() => setActiveTab('cashiers')}
              >
                Kelola Kasir
              </button>

              <button
  className={activeTab === 'catalog' ? 'active' : ''}
  onClick={() => {
    setActiveTab('catalog');
    fetchProducts();
  }}
>
  Kelola Katalog
</button>
            </>
          )}

          <button
            className={activeTab === 'kasir' ? 'active' : ''}
            onClick={() => setActiveTab('kasir')}
          >
            Kasir
          </button>

          <button
            className={activeTab === 'orders' ? 'active' : ''}
            onClick={() => {
              setActiveTab('orders');
              fetchOrders();
            }}
          >
            Transaksi
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>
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


{/* HALAMAN KELOLA KATALOG */}
{activeTab === 'catalog' && user.role === 'admin' && (
  <section className="admin-section">
    <div className="admin-heading">
      <h2>Kelola Katalog 🍵</h2>
      <p>Atur produk Matchamazu dengan mudah.</p>
    </div>

    <div className="admin-content">
      <h3>Tambah Produk Baru</h3>
      <p>Masukkan informasi produk yang ingin ditambahkan.</p>

      <form onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}>
        <label>Nama Produk</label>
        <input
          className="search-input"
          value={productName}
          onChange={e => setProductName(e.target.value)}
          placeholder="Contoh: Matcha Strawberry"
          required
        />

        <label>Deskripsi Produk</label>
        <textarea
          className="search-input"
          value={productDescription}
          onChange={e => setProductDescription(e.target.value)}
          placeholder="Deskripsi produk..."
        />

        <label>Harga Produk (Rp)</label>
        <input
          className="search-input"
          type="number"
          min="1"
          value={productPrice}
          onChange={e => setProductPrice(e.target.value)}
          placeholder="Contoh: 28000"
          required
        />

        <label>Stok Produk</label>
        <input
          className="search-input"
          type="number"
          min="0"
          step="1"
          value={productStock}
          onChange={e => setProductStock(e.target.value)}
          placeholder="Contoh: 25"
          required
        />

        
<label>Foto Produk</label>
<input
  className="search-input"
  type="file"
  accept="image/png, image/jpeg, image/webp"
  onChange={e => setProductImage(e.target.files[0] || null)}
/>
{productImage && (
  <p>Foto dipilih: {productImage.name}</p>
)}


        <button
          className="pay-button"
          type="submit"
          disabled={loading}
        >
          {loading
  ? 'Menyimpan...'
  : editingProduct
    ? 'Simpan Perubahan'
    : '+ Tambah Produk'}
        </button>
        {editingProduct && (
  <button
    type="button"
    className="pay-button"
    onClick={() => {
      setEditingProduct(null);
      setProductName('');
      setProductDescription('');
      setProductPrice('');
      setProductStock('');
      setProductImage(null);
    }}
  >
    Batal Edit
  </button>
)}
      </form>
    </div>

    <div className="admin-content" style={{ marginTop: '25px' }}>
      <h3>Daftar Produk</h3>
      <p>Semua produk yang tersimpan di katalog Matchamazu.</p>

      <div className="menu-grid">
        {menus.map(menu => (
          <div className="menu-card" key={menu.id}>
            <div className="menu-image">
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
  <p>Stok: {menu.stock}</p>

  <button
    type="button"
    className="pay-button"
    onClick={() => handleEditProduct(menu)}
  >
    ✏️ Edit Produk
  </button>

<button
  type="button"
  className="pay-button"
  onClick={() => handleDeleteProduct(menu.id)}
  disabled={loading}
>
  🗑️ Hapus Produk
</button>

</div>

          </div>
        ))}
      </div>
    </div>
  </section>
)}


        {/* HALAMAN KASIR */}
        {activeTab === 'kasir' && (
          <div className="pos-layout">
            <section className="menu-section">
              <div className="section-heading">
                <div>
                  <h2>Menu Matchamazu</h2>
                  <p>Pilih produk untuk pesanan pelanggan.</p>
                </div>
              </div>

              <input
                className="search-input"
                type="text"
                placeholder="Cari produk..."
                value={search}
                onChange={event => setSearch(event.target.value)}
              />

              {loading && <p>Memuat data...</p>}

              <div className="menu-grid">
                {filteredMenus.map(menu => (
                  <button
                    className="menu-card"
                    key={menu.id}
                    onClick={() => addToCart(menu)}
                    disabled={menu.stock <= 0}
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
                      <p>Stok: {menu.stock}</p>
                    </div>
                  </button>
                ))}
              </div>

              {!loading && filteredMenus.length === 0 && (
                <p className="empty-message">
                  Produk tidak ditemukan.
                </p>
              )}
            </section>

            <aside className="cart-panel">
              <h2>Pesanan</h2>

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
                disabled={cart.length === 0 || loading}
                onClick={handleCheckout}
              >
                {loading ? 'Memproses...' : 'Bayar Sekarang'}
              </button>
            </aside>
          </div>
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

{selectedOrder && (
  <div
    className="admin-content"
    style={{
      marginTop: '20px',
      padding: '25px',
      border: '2px solid #78965a',
    }}
  >
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '12px',
    }}>
      <h3>Detail Pesanan #{selectedOrder.order_id}</h3>

      <button
        type="button"
        className="pay-button"
        onClick={() => setSelectedOrder(null)}
      >
        Tutup ✕
      </button>
    </div>

    <p>
      Kasir: {selectedOrder.cashier_name}
    </p>

    <p>
      Tanggal: {new Date(
        selectedOrder.created_at
      ).toLocaleString('id-ID')}
    </p>

    <h3>Produk yang Dibeli</h3>

    {selectedOrder.items.map(item => (
      <div
        key={item.detail_id}
        className="admin-preview-item"
      >
        <div>
          <strong>{item.product_name}</strong>
          <p>
            {item.quantity} × {formatRupiah(item.price)}
          </p>
        </div>

        <strong>
          {formatRupiah(
            Number(item.quantity) * Number(item.price)
          )}
        </strong>
      </div>
    ))}

    <div style={{
      marginTop: '20px',
      display: 'flex',
      justifyContent: 'space-between',
    }}>
      <strong>Total Pembayaran</strong>
      <strong>
        {formatRupiah(selectedOrder.total_price)}
      </strong>
    </div>
  </div>
)}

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
      </div>

      <div>
        <strong>
          {formatRupiah(
            order.total_price ??
            order.total_amount ??
            order.total
          )}
        </strong>

        <button
          type="button"
          className="pay-button"
          onClick={() => fetchOrderDetail(order.id)}
          disabled={loading}
        >
          Lihat Detail
        </button>
      </div>
    </div>
  ))}
</div>

            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
