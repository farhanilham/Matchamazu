import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import "./App.css";
import api from "./services/api";

function formatRupiah(number) {
  return "Rp " + Number(number || 0).toLocaleString("id-ID");
}

function getImageUrl(image) {
  if (!image) return "";

  if (/^https?:\/\//i.test(image)) return image;

  return `https://matchamazu-production.up.railway.app${image.startsWith("/") ? "" : "/"}${image}`;
}

function getProductCategory(name = "") {
  return "Matcha";
}

function App() {
  const productInputStyle = {
    display: "block",
    width: "100%",
    padding: "11px",
    margin: "8px 0 16px",
    border: "1px solid #dfe5d5",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "14px",
  };
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [menus, setMenus] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [savingProduct, setSavingProduct] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [deleteProductTarget, setDeleteProductTarget] = useState(null);

  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: null,
  });
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("kasir");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    {
      role: "assistant",
      text: "Halo! Aku Matcha AI. Kamu bisa bertanya tentang penjualan, produk terlaris, dan performa toko. Untuk saat ini, jawaban masih berupa demo frontend.",
    },
  ]);
  const [analyticsRange, setAnalyticsRange] = useState("7 hari");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);

  const [cashierName, setCashierName] = useState("");
  const [cashierEmail, setCashierEmail] = useState("");
  const [cashierPassword, setCashierPassword] = useState("");

  const [orders, setOrders] = useState([]);
  const [selectedOrderMonth, setSelectedOrderMonth] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Memeriksa sesi login ketika aplikasi dibuka
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setUser(null);
      return;
    }

    api
      .get("/auth/me")
      .then((response) => {
        const currentUser = response.data.data;
        setUser(currentUser);
        localStorage.setItem("user", JSON.stringify(currentUser));
      })
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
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

      const response = await api.get("/products");
      const products = response.data.data || [];

      const formattedProducts = products.map((product) => ({
        id: product.id,
        name: product.name,
        price: Number(product.price),
        desc: product.description || "",
        image: product.image || "",
        stock: Number(product.stock || 0),
        color: "#8fae4a",
        active: true,
      }));

      setMenus(formattedProducts);
    } catch (error) {
      console.error("Gagal mengambil produk:", error);
      setMessage(
        error.response?.data?.message || "Gagal mengambil produk dari server.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Tambah dan edit produk melalui API backend
  async function handleAddProduct(event) {
    event.preventDefault();

    try {
      setSavingProduct(true);
      setMessage("");

      const formData = new FormData();
      formData.append("name", productForm.name.trim());
      formData.append("description", productForm.description || "");
      formData.append("price", String(productForm.price));
      formData.append("stock", String(productForm.stock));
      if (productForm.image) formData.append("image", productForm.image);

      const response = editingProductId
        ? await api.put(`/products/${editingProductId}`, formData)
        : await api.post("/products", formData);

      setMessage(
        response.data.message ||
          (editingProductId
            ? "Produk berhasil diperbarui."
            : "Produk berhasil ditambahkan."),
      );

      resetProductForm();
      await fetchProducts();
    } catch (error) {
      console.error("Gagal menyimpan produk:", error);
      setMessage(error.response?.data?.message || "Gagal menyimpan produk.");
    } finally {
      setSavingProduct(false);
    }
  }

  function resetProductForm() {
    setProductForm({
      name: "",
      description: "",
      price: "",
      stock: "",
      image: null,
    });
    setEditingProductId(null);
    setShowProductForm(false);
  }

  function handleEditProduct(product) {
    setProductForm({
      name: product.name || "",
      description: product.desc || "",
      price: String(product.price ?? ""),
      stock: String(product.stock ?? 0),
      image: null,
    });
    setEditingProductId(product.id);
    setShowProductForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDeleteProduct() {
    if (!deleteProductTarget) return;
    const product = deleteProductTarget;

    try {
      setLoading(true);
      setMessage("");
      let response;
      try {
        response = await api.delete(`/products/${product.id}`);
      } catch (deleteError) {
        if (deleteError.response?.status !== 409) throw deleteError;
        response = await api.patch(`/products/${product.id}/archive`);
      }

      setMessage(
        response.data.message || "Produk berhasil dihapus dari daftar produk.",
      );
      setCart((current) => current.filter((item) => item.id !== product.id));
      setDeleteProductTarget(null);
      await fetchProducts();
    } catch (error) {
      console.error("Gagal menghapus produk:", error);
      setMessage(error.response?.data?.message || "Gagal menghapus produk.");
      setDeleteProductTarget(null);
    } finally {
      setLoading(false);
    }
  }

  // Login Admin dan Kasir
  async function handleLogin(event) {
    event.preventDefault();

    try {
      setLoginLoading(true);
      setMessage("");

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, user: loggedInUser } = response.data.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(loggedInUser));

      setUser(loggedInUser);
      setPassword("");
      setEmail("");
      setActiveTab("dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login gagal. Periksa koneksi server.",
      );
    } finally {
      setLoginLoading(false);
    }
  }

  // Pendaftaran mandiri hanya membuat akun Kasir. Admin dibuat oleh Admin utama.
  async function handlePublicRegister(event) {
    event.preventDefault();
    try {
      setRegisterLoading(true);
      setMessage("");
      const response = await api.post("/auth/register-cashier", {
        name: registerName.trim(),
        email: registerEmail.trim(),
        password: registerPassword,
      });
      setEmail("");
      setPassword("");
      setRegisterName("");
      setRegisterEmail("");
      setRegisterPassword("");
      setShowRegister(false);
      setMessage(
        response.data.message || "Akun Kasir berhasil dibuat. Silakan login.",
      );
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Pendaftaran gagal. Silakan coba kembali.",
      );
    } finally {
      setRegisterLoading(false);
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setCart([]);
    setOrders([]);
    setMenus([]);
    setActiveTab("dashboard");
    setMessage("");
  }

  // Menambahkan produk ke keranjang
  function addToCart(menu) {
    if (menu.stock <= 0) {
      alert("Stok produk habis.");
      return;
    }

    const existing = cart.find((item) => item.id === menu.id);
    const currentQty = existing ? existing.qty : 0;

    if (currentQty >= menu.stock) {
      alert("Jumlah pesanan melebihi stok.");
      return;
    }

    if (existing) {
      setCart((current) =>
        current.map((item) =>
          item.id === menu.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart((current) => [...current, { ...menu, qty: 1 }]);
    }
  }

  // Mengubah jumlah produk
  function changeQty(id, amount) {
    setCart((current) =>
      current
        .map((item) => {
          if (item.id !== id) return item;

          const newQty = item.qty + amount;

          if (newQty > item.stock) {
            alert("Jumlah pesanan melebihi stok.");
            return item;
          }

          return { ...item, qty: newQty };
        })
        .filter((item) => item.qty > 0),
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const getOrderMonth = (order) => {
    const date = new Date(order.created_at);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  };

  const filteredOrders = orders.filter(
    (order) => getOrderMonth(order) === selectedOrderMonth,
  );

  const monthlyOrders = [...filteredOrders].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at),
  );

  const monthlyOrderNumbers = new Map(
    [...monthlyOrders].reverse().map((order, index) => [order.id, index + 1]),
  );

  const analyticsOrders = filteredOrders;
  const completedOrders = analyticsOrders.filter(
    (order) => String(order.status || "").toLowerCase() === "completed",
  );

  const analyticsRevenue = completedOrders.reduce(
    (sum, order) =>
      sum + Number(order.total_price ?? order.total_amount ?? order.total ?? 0),
    0,
  );

  const productSales = analyticsOrders
    .filter((order) => String(order.status || "").toLowerCase() === "completed")
    .reduce((acc, order) => {
      const details = order.items || order.order_items || order.details || [];

      details.forEach((item) => {
        const name =
          item.product_name || item.name || item.product?.name || "Produk";
        const qty = Number(item.quantity || item.qty || 0);

        acc[name] = (acc[name] || 0) + qty;
      });

      return acc;
    }, {});

  const topProducts = Object.entries(productSales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const maxProductSales = Math.max(1, ...topProducts.map((item) => item[1]));

  async function handleAskAI(event) {
    event.preventDefault();

    const question = aiQuestion.trim();
    if (!question || aiLoading) return;

    setAiMessages((current) => [...current, { role: "user", text: question }]);

    setAiQuestion("");
    setAiLoading(true);

    try {
      const response = await api.post("/tanya-ai", {
        pertanyaan: question,
      });

      setAiMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: response.data.jawaban || "Maaf, AI belum memberikan jawaban.",
          grafik: response.data.grafik || null,
        },
      ]);
    } catch (error) {
      setAiMessages((current) => [
        ...current,
        {
          role: "assistant",
          text:
            error.response?.data?.message ||
            "Maaf, layanan Tanya AI sedang tidak tersedia. Silakan coba lagi.",
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  }

  // Checkout transaksi
  async function handleCheckout() {
    if (cart.length === 0) {
      alert("Keranjang masih kosong.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/orders", {
        items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.qty,
        })),
        metode_pembayaran: paymentMethod,
      });

      setMessage(response.data.message || "Transaksi berhasil disimpan!");

      setCart([]);
      setPaymentMethod("Cash");
      await fetchProducts();

      // Setelah checkout berhasil, langsung buka riwayat transaksi.
      setActiveTab("orders");
      await fetchOrders();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Transaksi gagal. Silakan coba kembali.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Mengambil daftar transaksi
  async function fetchOrders() {
    try {
      setLoading(true);

      const response = await api.get("/orders");
      setOrders(response.data.data || []);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Gagal mengambil data transaksi.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Mengubah status transaksi melalui backend.
  async function handleUpdateOrderStatus(orderId, status) {
    try {
      setLoading(true);
      setMessage("");

      const response = await api.patch(`/orders/${orderId}/status`, { status });

      setMessage(
        response.data.message ||
          (status === "completed"
            ? "Transaksi berhasil diselesaikan."
            : "Transaksi berhasil dibatalkan. Stok produk telah dikembalikan."),
      );

      setSelectedOrder(null);
      await fetchOrders();

      if (status === "cancelled") {
        await fetchProducts();
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Gagal memperbarui status transaksi.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Mengambil detail pesanan
  async function handleViewOrder(orderId) {
    try {
      setDetailLoading(true);

      const response = await api.get(`/orders/${orderId}`);
      setSelectedOrder(response.data.data);
    } catch (error) {
      alert(error.response?.data?.message || "Gagal mengambil detail pesanan.");
    } finally {
      setDetailLoading(false);
    }
  }

  // Membuat akun Kasir oleh Admin
  async function handleCreateCashier(event) {
    event.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      const response = await api.post("/auth/register", {
        name: cashierName,
        email: cashierEmail,
        password: cashierPassword,
      });

      setMessage(response.data.message || "Akun Kasir berhasil dibuat.");

      setCashierName("");
      setCashierEmail("");
      setCashierPassword("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Gagal membuat akun Kasir.");
    } finally {
      setLoading(false);
    }
  }

  // Tampilan Login dan Pendaftaran
  if (!user) {
    const fieldStyle = {
      width: "100%",
      padding: "13px",
      border: "1px solid #ddd",
      borderRadius: "9px",
      boxSizing: "border-box",
      fontSize: "15px",
      background: "#fff",
      color: "#263322",
    };
    const labelStyle = {
      display: "block",
      marginBottom: "8px",
      color: "#405735",
      fontWeight: 500,
    };
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4f5ed",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "440px",
            background: "#fff",
            padding: "36px",
            borderRadius: "20px",
            boxShadow: "0 8px 35px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "28px" }}>
            <h1
              style={{
                color: "#526b2d",
                margin: 0,
                fontSize: "42px",
                letterSpacing: "-1.5px",
              }}
            >
              Matchamazu
            </h1>
            <p style={{ color: "#777", margin: "-3px 0 26px" }}>Matcha Cafe</p>
            <h2 style={{ margin: "0 0 8px" }}>
              {showRegister ? "Buat Akun Baru" : "Selamat Datang!"}
            </h2>
            <p style={{ color: "#777", margin: 0 }}>
              {showRegister
                ? "Daftarkan akun Kasir Matchamazu."
                : "Silakan login untuk melanjutkan."}
            </p>
          </div>

          {message && (
            <div
              style={{
                background: "#fff0f0",
                color: "#b42318",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "16px",
                fontSize: "14px",
              }}
            >
              {message}
            </div>
          )}

          {showRegister ? (
            <form onSubmit={handlePublicRegister}>
              <label style={labelStyle}>Nama Lengkap</label>
              <input
                type="text"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                placeholder="Masukkan nama lengkap"
                autoComplete="name"
                required
                style={{ ...fieldStyle, marginBottom: "18px" }}
              />

              <label style={labelStyle}>Email</label>
              <input
                type="email"
                name="new-account-email"
                value={registerEmail}
                onChange={(e) => setRegisterEmail(e.target.value)}
                placeholder="Masukkan email"
                autoComplete="off"
                required
                style={{ ...fieldStyle, marginBottom: "18px" }}
              />

              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative", marginBottom: "12px" }}>
                <input
                  type={showRegisterPassword ? "text" : "password"}
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  style={{ ...fieldStyle, paddingRight: "48px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowRegisterPassword((v) => !v)}
                  aria-label={
                    showRegisterPassword
                      ? "Sembunyikan password"
                      : "Lihat password"
                  }
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    border: 0,
                    background: "transparent",
                    color: "#68765a",
                    cursor: "pointer",
                    fontSize: "18px",
                  }}
                >
                  {showRegisterPassword ? "◉" : "◎"}
                </button>
              </div>

              <label style={{ ...labelStyle, marginTop: "16px" }}>
                Daftar sebagai
              </label>
              <div
                style={{
                  border: "1px solid #dfe5d5",
                  borderRadius: "10px",
                  padding: "13px",
                  background: "#f7f9f3",
                  marginBottom: "10px",
                }}
              >
                <strong style={{ color: "#526b2d" }}>Kasir</strong>
                <p
                  style={{ margin: "4px 0 0", color: "#777", fontSize: "13px" }}
                >
                  Akun pendaftaran mandiri memiliki akses Kasir.
                </p>
              </div>
              <p
                style={{
                  color: "#777",
                  fontSize: "12px",
                  lineHeight: 1.5,
                  margin: "0 0 18px",
                }}
              >
                Akun Admin hanya dapat dibuat oleh Admin utama agar pengelolaan
                toko tetap aman.
              </p>

              <button
                type="submit"
                disabled={registerLoading}
                style={{
                  width: "100%",
                  padding: "14px",
                  background: "#718d3e",
                  color: "#fff",
                  border: 0,
                  borderRadius: "9px",
                  fontWeight: "bold",
                  cursor: registerLoading ? "wait" : "pointer",
                }}
              >
                {registerLoading ? "Membuat akun..." : "Daftar Sekarang"}
              </button>
              <p
                style={{
                  textAlign: "center",
                  color: "#777",
                  fontSize: "14px",
                  margin: "18px 0 0",
                }}
              >
                Sudah punya akun?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setShowRegister(false);
                    setMessage("");
                  }}
                  style={{
                    border: 0,
                    background: "none",
                    color: "#526b2d",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Login
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleLogin} autoComplete="off">
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                name="matchamazu-login-email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Masukkan email"
                autoComplete="off"
                required
                style={{ ...fieldStyle, marginBottom: "18px" }}
              />

              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative", marginBottom: "22px" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="matchamazu-login-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Masukkan password"
                  autoComplete="new-password"
                  required
                  style={{ ...fieldStyle, paddingRight: "48px" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={
                    showPassword ? "Sembunyikan password" : "Lihat password"
                  }
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    border: 0,
                    background: "transparent",
                    color: "#68765a",
                    cursor: "pointer",
                    fontSize: "18px",
                  }}
                >
                  {showPassword ? "◉" : "◎"}
                </button>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                style={{
                  width: "100%",
                  padding: "14px",
                  background: "#718d3e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "9px",
                  fontWeight: "bold",
                  cursor: "pointer",
                }}
              >
                {loginLoading ? "Memproses..." : "Login"}
              </button>
              <p
                style={{
                  textAlign: "center",
                  color: "#777",
                  fontSize: "14px",
                  margin: "18px 0 0",
                }}
              >
                Belum punya akun?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setShowRegister(true);
                    setMessage("");
                  }}
                  style={{
                    border: 0,
                    background: "none",
                    color: "#526b2d",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Daftar di sini
                </button>
              </p>
            </form>
          )}

          <p
            style={{
              textAlign: "center",
              fontSize: "12px",
              color: "#999",
              marginTop: "22px",
              marginBottom: 0,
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
    <div
      className={`app-shell ${mobileMenuOpen ? "mobile-menu-open" : ""} ${mobileCartOpen ? "mobile-cart-view" : ""}`}
    >
      <button
        className="mobile-sidebar-backdrop"
        aria-label="Tutup menu"
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside className="sidebar">
        <div className="brand sidebar-brand">
          <div>
            <h1>Matchamazu</h1>
            <span>Matcha Cafe</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Menu utama">
          <button
            className={activeTab === "kasir" ? "active" : ""}
            onClick={() => {
              setActiveTab("kasir");
              setMobileMenuOpen(false);
            }}
          >
            Kasir
          </button>
          <button
            className={activeTab === "orders" ? "active" : ""}
            onClick={() => {
              setActiveTab("orders");
              setMobileMenuOpen(false);
              fetchOrders();
            }}
          >
            Riwayat Transaksi
          </button>
          <button
            className={activeTab === "products" ? "active" : ""}
            onClick={() => {
              setActiveTab("products");
              setMobileMenuOpen(false);
            }}
          >
            Produk
          </button>
          <button
            className={activeTab === "reports" ? "active" : ""}
            onClick={() => {
              setActiveTab("reports");
              setMobileMenuOpen(false);
              fetchOrders();
            }}
          >
            Analitik Penjualan
          </button>
          <button
            className={activeTab === "ai" ? "active" : ""}
            onClick={() => {
              setActiveTab("ai");
              setMobileMenuOpen(false);
            }}
          >
            Tanya AI
          </button>
        </nav>

        <button
          className="logout-button"
          onClick={() => {
            setMobileMenuOpen(false);
            setShowLogoutConfirm(true);
          }}
        >
          Keluar
        </button>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Buka menu"
          >
            Menu
          </button>
          <div className="topbar-title">
            <p>Selamat datang, {user.name}</p>
          </div>
          <div className="topbar-right">
            <span className="topbar-chip">
              {new Date().toLocaleDateString("id-ID", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
            <span className="topbar-chip">
              {new Date().toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <span className="user-chip">
              {user.role === "admin" ? "Admin" : "Kasir"}
            </span>
          </div>
        </header>
        <main className="container">
          <div style={{ marginBottom: "24px" }}>
            <h2>Halo, {user.name}!</h2>
            <p>Login sebagai {user.role === "admin" ? "Admin" : "Kasir"}</p>
          </div>

          {activeTab === "orders" && message && (
            <div
              style={{
                padding: "12px",
                marginBottom: "18px",
                background: "#edf4e5",
                color: "#405735",
                borderRadius: "8px",
              }}
            >
              {message}
            </div>
          )}

          {/* HALAMAN KASIR */}
          {activeTab === "kasir" && (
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
                        onChange={(event) => setSearch(event.target.value)}
                      />
                    </div>
                    <button
                      className="barcode-button"
                      type="button"
                      title="Scan barcode (fitur kamera akan dihubungkan nanti)"
                      onClick={() =>
                        setMessage(
                          "Fitur scan barcode akan dihubungkan pada tahap berikutnya.",
                        )
                      }
                    >
                      ▥
                    </button>
                  </div>

                  <div className="category-tabs">
                    {[{ name: "Semua", icon: "" }].map((category) => (
                      <button
                        type="button"
                        key={category.name}
                        className={`category-button ${activeCategory === category.name ? "selected" : ""}`}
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
                      .filter((menu) =>
                        menu.name.toLowerCase().includes(search.toLowerCase()),
                      )
                      .filter(
                        (menu) =>
                          activeCategory === "Semua" ||
                          getProductCategory(menu.name) === activeCategory,
                      )
                      .map((menu) => (
                        <article className="menu-card" key={menu.id}>
                          <button
                            type="button"
                            className="menu-card-main"
                            onClick={() => addToCart(menu)}
                            disabled={menu.stock <= 0}
                            aria-label={`Tambah ${menu.name} ke pesanan`}
                          >
                            <div
                              className="menu-image"
                              style={{ backgroundColor: menu.color }}
                            >
                              {menu.image ? (
                                <img
                                  src={getImageUrl(menu.image)}
                                  alt={menu.name}
                                />
                              ) : null}
                            </div>
                            <div className="menu-info">
                              <h3>{menu.name}</h3>
                              <strong>{formatRupiah(menu.price)}</strong>
                              {menu.stock <= 0 && (
                                <small className="stock-empty">
                                  Stok habis
                                </small>
                              )}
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

                  {!loading &&
                    menus.filter(
                      (menu) =>
                        menu.name
                          .toLowerCase()
                          .includes(search.toLowerCase()) &&
                        (activeCategory === "Semua" ||
                          getProductCategory(menu.name) === activeCategory),
                    ).length === 0 && (
                      <p className="empty-message">Produk tidak ditemukan.</p>
                    )}
                </section>

                <aside
                  className={`cart-panel ${mobileCartOpen ? "mobile-cart-open" : ""}`}
                >
                  <div className="cart-heading">
                    <h2>
                      Pesanan ({cart.reduce((sum, item) => sum + item.qty, 0)})
                    </h2>
                    <button
                      type="button"
                      className="clear-cart-button"
                      onClick={() => setCart([])}
                      disabled={cart.length === 0}
                    >
                      Hapus Semua
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="empty-cart">
                      <p>Keranjang masih kosong.</p>
                      <small>Pilih produk untuk memulai pesanan.</small>
                    </div>
                  ) : (
                    <div className="cart-items">
                      {cart.map((item) => (
                        <div className="cart-item" key={item.id}>
                          <div className="cart-item-thumb">
                            {item.image ? (
                              <img src={getImageUrl(item.image)} alt="" />
                            ) : null}
                          </div>
                          <div className="cart-item-details">
                            <h4>{item.name}</h4>
                            <p>{formatRupiah(item.price)}</p>
                          </div>
                          <div className="quantity">
                            <button
                              type="button"
                              onClick={() => changeQty(item.id, -1)}
                            >
                              −
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => changeQty(item.id, 1)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            className="remove-item-button"
                            title={`Hapus ${item.name}`}
                            onClick={() =>
                              setCart((current) =>
                                current.filter(
                                  (product) => product.id !== item.id,
                                ),
                              )
                            }
                          >
                            ⋮
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div
                    style={{
                      margin: "12px 0",
                      padding: "10px 12px",
                      border: "1px solid #e2e8d9",
                      borderRadius: "10px",
                      background: "#fff",
                    }}
                  >
                    <strong
                      style={{
                        display: "block",
                        marginBottom: "8px",
                        color: "#405735",
                        fontSize: "14px",
                      }}
                    >
                      Metode Pembayaran
                    </strong>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "8px",
                      }}
                    >
                      {[
                        {
                          value: "Cash",
                          label: "Cash",
                          description: "Tunai",
                          icon: "💵",
                        },
                        {
                          value: "Qris",
                          label: "QRIS",
                          description: "Scan QR",
                          icon: "▦",
                        },
                      ].map((method) => (
                        <button
                          key={method.value}
                          type="button"
                          onClick={() => setPaymentMethod(method.value)}
                          aria-pressed={paymentMethod === method.value}
                          style={{
                            minHeight: "44px",
                            padding: "8px 10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "7px",
                            border:
                              paymentMethod === method.value
                                ? "1.5px solid #718d3e"
                                : "1px solid #dfe5d5",
                            borderRadius: "8px",
                            background:
                              paymentMethod === method.value
                                ? "#f1f6e9"
                                : "#fff",
                            color: "#405735",
                            cursor: "pointer",
                            fontWeight: 600,
                            fontSize: "13px",
                          }}
                        >
                          <span style={{ fontSize: "16px", lineHeight: 1 }}>
                            {method.icon}
                          </span>
                          <span>{method.label}</span>
                          <small
                            style={{
                              color: "#7b846f",
                              fontWeight: 400,
                              fontSize: "11px",
                            }}
                          >
                            ({method.description})
                          </small>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="cart-summary">
                    <div className="summary-row">
                      <span>
                        Subtotal (
                        {cart.reduce((sum, item) => sum + item.qty, 0)} item)
                      </span>
                      <strong>{formatRupiah(total)}</strong>
                    </div>
                    <div className="grand-total">
                      <strong>Total Bayar</strong>
                      <strong>{formatRupiah(total)}</strong>
                    </div>
                  </div>

                  <div className="cart-actions">
                    <button
                      type="button"
                      className="pay-button"
                      disabled={cart.length === 0 || loading}
                      onClick={handleCheckout}
                    >
                      {loading ? "Memproses..." : "Bayar"}
                    </button>
                  </div>
                </aside>
              </div>
              <button
                type="button"
                className="mobile-cart-toggle"
                onClick={() => setMobileCartOpen((value) => !value)}
              >
                <span>
                  🛒 Pesanan ({cart.reduce((sum, item) => sum + item.qty, 0)})
                </span>
                <strong>{formatRupiah(total)}</strong>
                <span>›</span>
              </button>
            </>
          )}

          {/* DASHBOARD ADMIN */}
          {activeTab === "dashboard" && user.role === "admin" && (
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

                {menus.map((menu) => (
                  <div key={menu.id} className="admin-preview-item">
                    <strong>{menu.name}</strong>
                    <span>{formatRupiah(menu.price)}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* KELOLA KASIR */}
          {activeTab === "cashiers" && user.role === "admin" && (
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
                    onChange={(event) => setCashierName(event.target.value)}
                    placeholder="Masukkan nama kasir"
                    required
                  />

                  <label>Email Kasir</label>
                  <input
                    className="search-input"
                    type="email"
                    value={cashierEmail}
                    onChange={(event) => setCashierEmail(event.target.value)}
                    placeholder="Masukkan email kasir"
                    required
                  />

                  <label>Password Kasir</label>
                  <input
                    className="search-input"
                    type="password"
                    minLength="8"
                    value={cashierPassword}
                    onChange={(event) => setCashierPassword(event.target.value)}
                    placeholder="Minimal 8 karakter"
                    required
                  />

                  <button
                    className="pay-button"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? "Memproses..." : "Buat Akun Kasir"}
                  </button>
                </form>
              </div>
            </section>
          )}

          {/* RIWAYAT TRANSAKSI */}
          {activeTab === "orders" && (
            <section className="admin-section">
              <div className="admin-heading">
                <h2>Riwayat Transaksi</h2>
                <input
                  type="month"
                  value={selectedOrderMonth}
                  onChange={(e) => setSelectedOrderMonth(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    marginBottom: "16px",
                  }}
                />
                <p>
                  {user.role === "admin"
                    ? "Daftar seluruh transaksi."
                    : "Daftar transaksi yang dibuat oleh akun Kasir ini."}
                </p>
              </div>

              <button
                className="add-menu-button"
                style={{
                  background: "#718d3e",
                  color: "#fff",
                  border: "1px solid #718d3e",
                }}
                onClick={fetchOrders}
                disabled={loading}
              >
                {loading ? "Memuat..." : "Muat Ulang"}
              </button>

              {filteredOrders.length === 0 ? (
                <p className="empty-message">Belum ada transaksi.</p>
              ) : (
                <div className="admin-content">
                  {monthlyOrders.map((order) => (
                    <div className="admin-preview-item" key={order.id}>
                      <div>
                        <strong>
                          Pesanan #
                          {String(monthlyOrderNumbers.get(order.id)).padStart(
                            3,
                            "0",
                          )}
                        </strong>
                        <p>{order.cashier_name || "Transaksi Matchamazu"}</p>
                        <small>
                          {order.created_at
                            ? new Date(order.created_at).toLocaleString("id-ID")
                            : "Tanggal tidak tersedia"}
                        </small>
                        <br />
                        <small>Status: {order.status || "pending"}</small>
                        <br />
                        <small>
                          Pembayaran: {order.metode_pembayaran || "-"}
                        </small>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-end",
                          gap: "8px",
                        }}
                      >
                        <strong>{formatRupiah(order.total_price)}</strong>
                        <button
                          type="button"
                          className="add-menu-button"
                          style={{
                            background: "#718d3e",
                            color: "#fff",
                            border: "1px solid #718d3e",
                          }}
                          onClick={() => handleViewOrder(order.id)}
                        >
                          Lihat Detail
                        </button>

                        {(user.role === "admin" ||
                          Number(order.user_id) === Number(user.id)) &&
                          ["pending", "processing"].includes(order.status) && (
                            <div
                              style={{
                                display: "flex",
                                gap: "8px",
                                flexWrap: "wrap",
                                justifyContent: "flex-end",
                              }}
                            >
                              <button
                                type="button"
                                disabled={loading}
                                onClick={() =>
                                  handleUpdateOrderStatus(order.id, "completed")
                                }
                                style={{
                                  padding: "8px 12px",
                                  border: "none",
                                  borderRadius: "8px",
                                  background: "#718d3e",
                                  color: "#fff",
                                  cursor: loading ? "not-allowed" : "pointer",
                                  fontWeight: 600,
                                }}
                              >
                                Selesai
                              </button>
                              <button
                                type="button"
                                disabled={loading}
                                onClick={() =>
                                  handleUpdateOrderStatus(order.id, "cancelled")
                                }
                                style={{
                                  padding: "8px 12px",
                                  border: "1px solid #e7caca",
                                  borderRadius: "8px",
                                  background: "#fff5f5",
                                  color: "#b42318",
                                  cursor: loading ? "not-allowed" : "pointer",
                                  fontWeight: 600,
                                }}
                              >
                                Dibatalkan
                              </button>
                            </div>
                          )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* MODAL DETAIL PESANAN */}
              {(selectedOrder || detailLoading) && (
                <div className="order-modal-overlay">
                  <div className="order-modal">
                    <div className="order-modal-header">
                      <h2>Detail Pesanan #{selectedOrder?.order_id || ""}</h2>
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(null)}
                      >
                        ✕
                      </button>
                    </div>

                    {detailLoading ? (
                      <p>Memuat detail pesanan...</p>
                    ) : (
                      selectedOrder && (
                        <>
                          <p>
                            <strong>Kasir:</strong> {selectedOrder.cashier_name}
                          </p>
                          <p>
                            <strong>Tanggal:</strong>{" "}
                            {selectedOrder.created_at
                              ? new Date(
                                  selectedOrder.created_at,
                                ).toLocaleString("id-ID")
                              : "-"}
                          </p>
                          <p>
                            <strong>Status:</strong> {selectedOrder.status}
                          </p>
                          <p>
                            <strong>Pembayaran:</strong>{" "}
                            {selectedOrder.metode_pembayaran || "-"}
                          </p>

                          <div className="order-detail-list">
                            <h3>Daftar Produk</h3>

                            {selectedOrder.items?.length ? (
                              selectedOrder.items.map((item) => (
                                <div
                                  className="order-detail-item"
                                  key={item.detail_id}
                                >
                                  <div>
                                    <strong>{item.product_name}</strong>
                                    <small>
                                      {item.quantity} ×{" "}
                                      {formatRupiah(item.price)}
                                    </small>
                                    <small>
                                      Tambahan: {item.tambahan || "Tidak Ada"}
                                    </small>
                                  </div>
                                  <strong>
                                    {formatRupiah(item.quantity * item.price)}
                                  </strong>
                                </div>
                              ))
                            ) : (
                              <p>Tidak ada detail produk.</p>
                            )}
                          </div>

                          <div className="order-detail-total">
                            <strong>Total Pembayaran</strong>
                            <strong>
                              {formatRupiah(selectedOrder.total_price)}
                            </strong>
                          </div>

                          {(user.role === "admin" ||
                            Number(selectedOrder.user_id) ===
                              Number(user.id)) &&
                            ["pending", "processing"].includes(
                              selectedOrder.status,
                            ) && (
                              <div
                                style={{
                                  display: "flex",
                                  gap: "10px",
                                  marginTop: "18px",
                                }}
                              >
                                <button
                                  type="button"
                                  disabled={loading}
                                  onClick={() =>
                                    handleUpdateOrderStatus(
                                      selectedOrder.order_id ||
                                        selectedOrder.id,
                                      "completed",
                                    )
                                  }
                                  style={{
                                    flex: 1,
                                    padding: "11px 14px",
                                    border: "none",
                                    borderRadius: "9px",
                                    background: "#718d3e",
                                    color: "#fff",
                                    cursor: loading ? "not-allowed" : "pointer",
                                    fontWeight: 600,
                                  }}
                                >
                                  Selesai
                                </button>
                                <button
                                  type="button"
                                  disabled={loading}
                                  onClick={() =>
                                    handleUpdateOrderStatus(
                                      selectedOrder.order_id ||
                                        selectedOrder.id,
                                      "cancelled",
                                    )
                                  }
                                  style={{
                                    flex: 1,
                                    padding: "11px 14px",
                                    border: "1px solid #e7caca",
                                    borderRadius: "9px",
                                    background: "#fff5f5",
                                    color: "#b42318",
                                    cursor: loading ? "not-allowed" : "pointer",
                                    fontWeight: 600,
                                  }}
                                >
                                  Dibatalkan
                                </button>
                              </div>
                            )}
                        </>
                      )
                    )}
                  </div>
                </div>
              )}
            </section>
          )}

          {activeTab === "reports" && (
            <section className="analytics-page">
              <div className="analytics-intro">
                <div>
                  <h2>Analitik Penjualan</h2>
                  <p>
                    Pantau performa penjualan dan temukan insight untuk
                    Matchamazu.
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <label
                    style={{
                      color: "#52634a",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    Bulan:
                    <input
                      type="month"
                      value={selectedOrderMonth}
                      onChange={(e) => setSelectedOrderMonth(e.target.value)}
                      style={{
                        marginLeft: "8px",
                        padding: "9px 10px",
                        border: "1px solid #dfe5d5",
                        borderRadius: "8px",
                        color: "#405735",
                      }}
                    />
                  </label>
                  <button
                    className="analytics-refresh"
                    onClick={fetchOrders}
                    disabled={loading}
                  >
                    ↻ {loading ? "Memuat..." : "Perbarui Data"}
                  </button>
                </div>
              </div>

              <div className="analytics-note">
                <span>ⓘ</span>
                <p>
                  Ringkasan dihitung dari data transaksi yang tersedia melalui
                  API. Grafik produk memerlukan detail item pada data transaksi.
                </p>
              </div>

              <div className="analytics-kpis">
                <article className="analytics-kpi">
                  <span>Total Pendapatan</span>
                  <strong>{formatRupiah(analyticsRevenue)}</strong>
                  <small>Hanya transaksi selesai</small>
                </article>

                <article className="analytics-kpi">
                  <span>Total Transaksi</span>
                  <strong>{analyticsOrders.length}</strong>
                  <small>Pesanan tercatat</small>
                </article>

                <article className="analytics-kpi">
                  <span>Rata-rata Transaksi</span>
                  <strong>
                    {formatRupiah(
                      completedOrders.length
                        ? Math.round(analyticsRevenue / completedOrders.length)
                        : 0,
                    )}
                  </strong>
                  <small>Rata-rata per transaksi selesai</small>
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
                    <div>
                      <h3>Produk Terlaris</h3>
                      <p>Berdasarkan jumlah item dalam detail transaksi</p>
                    </div>
                  </div>
                  {topProducts.length ? (
                    <div className="product-ranking">
                      {topProducts.map(([name, qty], index) => (
                        <div className="ranking-row" key={name}>
                          <div className="ranking-label">
                            <span>
                              {index + 1}. {name}
                            </span>
                            <strong>{qty} terjual</strong>
                          </div>
                          <div className="ranking-track">
                            <span
                              style={{
                                width: `${(qty / maxProductSales) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="analytics-empty">
                      <span>📊</span>
                      <strong>Belum ada data produk terjual</strong>
                      <p>
                        Grafik akan terisi jika API riwayat transaksi
                        menyertakan detail item produk.
                      </p>
                    </div>
                  )}
                </article>

                <article className="analytics-card">
                  <div className="analytics-card-heading">
                    <div>
                      <h3>Ringkasan Transaksi</h3>
                      <p>Status transaksi pada bulan yang dipilih</p>
                    </div>
                  </div>
                  {analyticsOrders.length ? (
                    <div className="status-summary">
                      {[
                        {
                          key: "completed",
                          label: "Selesai",
                          statuses: ["completed"],
                        },
                        {
                          key: "waiting",
                          label: "Menunggu",
                          statuses: ["pending", "processing"],
                        },
                        {
                          key: "cancelled",
                          label: "Dibatalkan",
                          statuses: ["cancelled"],
                        },
                      ].map(({ key, label, statuses }) => {
                        const count = analyticsOrders.filter((order) =>
                          statuses.includes(
                            String(order.status || "").toLowerCase(),
                          ),
                        ).length;
                        return (
                          <div className="status-summary-row" key={key}>
                            <span>{label}</span>
                            <strong>{count}</strong>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="analytics-empty">
                      <span>🧾</span>
                      <strong>Belum ada transaksi</strong>
                      <p>
                        Data ringkasan akan muncul setelah transaksi tercatat.
                      </p>
                    </div>
                  )}
                </article>
              </div>

              <article className="analytics-card analytics-table-card">
                <div className="analytics-card-heading">
                  <div>
                    <h3>Transaksi Terbaru</h3>
                    <p>8 transaksi terbaru pada bulan yang dipilih</p>
                  </div>
                </div>
                {analyticsOrders.length ? (
                  <div className="analytics-table-wrap">
                    <table className="analytics-table">
                      <thead>
                        <tr>
                          <th>ID Pesanan</th>
                          <th>Tanggal</th>
                          <th>Status</th>
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analyticsOrders.slice(0, 8).map((order) => (
                          <tr key={order.id}>
                            <td>
                              #
                              {String(
                                monthlyOrderNumbers.get(order.id) || 0,
                              ).padStart(3, "0")}
                            </td>
                            <td>
                              {order.created_at
                                ? new Date(order.created_at).toLocaleDateString(
                                    "id-ID",
                                  )
                                : "—"}
                            </td>
                            <td>
                              <span className="analytics-status">
                                {order.status || "Tidak diketahui"}
                              </span>
                            </td>
                            <td>
                              {formatRupiah(
                                order.total_price ??
                                  order.total_amount ??
                                  order.total,
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="analytics-no-data">
                    Belum ada transaksi untuk ditampilkan.
                  </p>
                )}
              </article>
            </section>
          )}

          {activeTab === "ai" && (
            <section className="ai-page">
              <div className="ai-welcome">
                <div className="ai-avatar">✦</div>
                <div>
                  <h2>Halo, aku Matcha AI!</h2>
                  <p>
                    Asisten bisnis Matchamazu untuk membantu memahami data
                    penjualan.
                  </p>
                </div>
              </div>
              <div className="ai-suggestions">
                {[
                  "Produk apa yang paling laris?",
                  "Bagaimana ringkasan penjualan?",
                  "Apa yang perlu ditingkatkan dari toko?",
                ].map((question) => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => setAiQuestion(question)}
                  >
                    {question} <span>↗</span>
                  </button>
                ))}
              </div>
              <div className="ai-chat-panel">
                <div className="ai-chat-header">
                  <strong>Percakapan</strong>
                  <span>
                    {aiLoading
                      ? "AI sedang berpikir..."
                      : "Terhubung ke Matcha AI"}
                  </span>
                </div>
                <div className="ai-chat-messages">
                  {aiMessages.map((message, index) => (
                    <div className={`ai-message ${message.role}`} key={index}>
                      <span className="ai-message-avatar">
                        {message.role === "assistant" ? "✦" : "Kamu"}
                      </span>

                      <div className="ai-markdown">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {message.text}
                        </ReactMarkdown>
                      </div>

                      {message.grafik && message.grafik.data?.length > 0 && (
                        <div
                          style={{
                            width: "100%",
                            maxWidth: "700px",
                            height: "360px",
                            background: "#fff",
                            border: "1px solid #e3e9dc",
                            borderRadius: "12px",
                            padding: "16px",
                            marginTop: "12px",
                            boxSizing: "border-box",
                          }}
                        >
                          <h3
                            style={{
                              fontSize: "15px",
                              color: "#405735",
                              margin: "0 0 16px",
                            }}
                          >
                            {message.grafik.judul}
                          </h3>

                          <ResponsiveContainer width="100%" height="85%">
                            <BarChart data={message.grafik.data}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="label" />
                              <YAxis
                                tickFormatter={(value) =>
                                  value >= 1000000
                                    ? `${(value / 1000000).toFixed(1)}jt`
                                    : value >= 1000
                                      ? `${(value / 1000).toFixed(0)}rb`
                                      : value
                                }
                              />
                              <Tooltip
                                formatter={(value) => formatRupiah(value)}
                              />
                              <Bar
                                dataKey="nilai"
                                fill="#718d3e"
                                radius={[6, 6, 0, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <form className="ai-chat-form" onSubmit={handleAskAI}>
                  <input
                    value={aiQuestion}
                    onChange={(event) => setAiQuestion(event.target.value)}
                    placeholder="Tanyakan sesuatu tentang bisnis Matchamazu..."
                  />
                  <button
                    type="submit"
                    disabled={!aiQuestion.trim() || aiLoading}
                  >
                    {aiLoading ? "Mengirim..." : "Kirim ↑"}
                  </button>
                </form>
                <small className="ai-disclaimer">
                  Matcha AI membantu menganalisis informasi bisnis Matchamazu.
                </small>
              </div>
            </section>
          )}

          {/* HALAMAN PRODUK */}
          {activeTab === "products" && (
            <section className="admin-section">
              <div className="admin-heading">
                <div>
                  <h2>Daftar Produk</h2>
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {user.role === "admin" && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingProductId(null);
                      setProductForm({
                        name: "",
                        description: "",
                        price: "",
                        stock: "",
                        image: null,
                      });
                      setShowProductForm(true);
                    }}
                    style={{
                      padding: "10px 18px",
                      border: "none",
                      borderRadius: "9px",
                      background: "#718d3e",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    + Tambah Produk
                  </button>
                )}
              </div>

              {showProductForm && user.role === "admin" && (
                <form onSubmit={handleAddProduct} className="product-form-card">
                  <h3>
                    {editingProductId ? "Edit Produk" : "Tambah Produk Baru"}
                  </h3>

                  <label>Nama Produk</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        name: e.target.value,
                      })
                    }
                    placeholder="Contoh: Matcha Latte"
                    required
                    style={productInputStyle}
                  />

                  <label>Deskripsi</label>
                  <textarea
                    value={productForm.description}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        description: e.target.value,
                      })
                    }
                    placeholder="Deskripsi produk"
                    style={productInputStyle}
                  />

                  <label>Harga</label>
                  <input
                    type="number"
                    min="1"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        price: e.target.value,
                      })
                    }
                    placeholder="25000"
                    required
                    style={productInputStyle}
                  />

                  <label>Stok</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={productForm.stock}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        stock: e.target.value,
                      })
                    }
                    placeholder="20"
                    required
                    style={productInputStyle}
                  />

                  <div style={{ marginBottom: "20px" }}>
                    <label
                      style={{
                        display: "block",
                        marginBottom: "12px",
                        fontWeight: "600",
                        color: "#405438",
                      }}
                    >
                      Foto Produk
                    </label>

                    <input
                      id="product-image-upload"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      style={{ display: "none" }}
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          image: e.target.files[0] || null,
                        })
                      }
                    />

                    <label
                      htmlFor="product-image-upload"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        padding: "25px",
                        border: "2px dashed #9caf82",
                        borderRadius: "12px",
                        background: "#f7f9f1",
                        cursor: "pointer",
                        textAlign: "center",
                        width: "100%",
                        boxSizing: "border-box",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "30px",
                          background: "#e5edd9",
                          padding: "12px",
                          borderRadius: "10px",
                        }}
                      >
                        📷
                      </span>

                      <span
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "5px",
                        }}
                      >
                        <strong style={{ color: "#405438" }}>
                          {productForm.image
                            ? productForm.image.name
                            : "Pilih Foto Produk"}
                        </strong>
                        <small style={{ color: "#89917e" }}>
                          Klik untuk mengunggah foto · JPG, PNG, WEBP
                        </small>
                      </span>
                    </label>
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      type="submit"
                      disabled={savingProduct}
                      style={{
                        padding: "11px 20px",
                        background: "#718d3e",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      {savingProduct
                        ? "Menyimpan..."
                        : editingProductId
                          ? "Simpan Perubahan"
                          : "Simpan Produk"}
                    </button>

                    <button
                      type="button"
                      onClick={resetProductForm}
                      style={{
                        padding: "11px 20px",
                        background: "#eee",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Batal
                    </button>
                  </div>
                </form>
              )}

              {loading && menus.length === 0 && <p>Memuat data produk...</p>}

              {!loading && menus.length === 0 && (
                <div className="admin-heading">
                  <p>Belum ada produk yang tersedia.</p>
                </div>
              )}

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                  gap: "18px",
                }}
              >
                {menus.map((product) => (
                  <article
                    key={product.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      background: "#fff",
                      border: "1px solid #e5e8dc",
                      borderRadius: "14px",
                      padding: "14px",
                      overflow: "hidden",
                      minHeight: "430px",
                      height: "100%",
                    }}
                  >
                    {product.image ? (
                      <img
                        src={getImageUrl(product.image)}
                        alt={product.name}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                        style={{
                          width: "100%",
                          height: "150px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          marginBottom: "12px",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          height: "150px",
                          background: "#edf2e5",
                          borderRadius: "10px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "42px",
                          marginBottom: "12px",
                          flexShrink: 0,
                        }}
                      >
                        🍵
                      </div>
                    )}

                    <h3
                      style={{
                        margin: "5px 0 8px",
                        minHeight: "44px",
                        lineHeight: 1.4,
                      }}
                    >
                      {product.name}
                    </h3>

                    <p
                      style={{
                        color: "#718d3e",
                        fontWeight: "bold",
                        margin: "0 0 10px",
                      }}
                    >
                      {formatRupiah(product.price)}
                    </p>

                    <p
                      style={{
                        color: "#777",
                        fontSize: "13px",
                        lineHeight: 1.5,
                        minHeight: "40px",
                        margin: "0 0 10px",
                      }}
                    >
                      {product.desc || "Tidak ada deskripsi"}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "auto",
                        paddingTop: "12px",
                        borderTop: "1px solid #eee",
                      }}
                    >
                      <span style={{ fontSize: "13px", color: "#777" }}>
                        Stok tersedia
                      </span>
                      <strong>{product.stock}</strong>
                    </div>

                    {user.role === "admin" && (
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          marginTop: "14px",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => handleEditProduct(product)}
                          style={{
                            flex: 1,
                            minHeight: "40px",
                            border: "1px solid #718d3e",
                            borderRadius: "8px",
                            background: "#f4f7ee",
                            color: "#526b2d",
                            cursor: "pointer",
                            fontWeight: 700,
                          }}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteProductTarget(product)}
                          disabled={loading}
                          style={{
                            flex: 1,
                            minHeight: "40px",
                            border: "1px solid #e7caca",
                            borderRadius: "8px",
                            background: "#fff5f5",
                            color: "#b42318",
                            cursor: "pointer",
                            fontWeight: 700,
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* HALAMAN STOK BAHAN  */}
          {deleteProductTarget && (
            <div
              role="presentation"
              onClick={() => !loading && setDeleteProductTarget(null)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 1000,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "20px",
                background: "rgba(35, 45, 28, 0.42)",
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-product-title"
                onClick={(event) => event.stopPropagation()}
                style={{
                  width: "100%",
                  maxWidth: "420px",
                  padding: "28px",
                  borderRadius: "18px",
                  background: "#fffefa",
                  boxShadow: "0 18px 55px rgba(30, 40, 20, 0.2)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "32px", marginBottom: "10px" }}>🗑️</div>
                <h2
                  id="delete-product-title"
                  style={{ margin: "0 0 10px", color: "#34452d" }}
                >
                  Hapus Produk?
                </h2>
                <p
                  style={{ margin: "0 0 24px", color: "#777", lineHeight: 1.6 }}
                >
                  Apakah kamu yakin ingin menghapus produk{" "}
                  <strong>{deleteProductTarget.name}</strong>? Jika produk sudah
                  pernah masuk transaksi, produk akan disembunyikan dari daftar
                  tanpa menghapus riwayat transaksi.
                </p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => setDeleteProductTarget(null)}
                    style={{
                      flex: 1,
                      padding: "11px 16px",
                      border: "1px solid #dfe5d5",
                      borderRadius: "9px",
                      background: "#f4f6ef",
                      color: "#526b2d",
                      cursor: loading ? "not-allowed" : "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleDeleteProduct}
                    style={{
                      flex: 1,
                      padding: "11px 16px",
                      border: "none",
                      borderRadius: "9px",
                      background: "#718d3e",
                      color: "#fff",
                      cursor: loading ? "not-allowed" : "pointer",
                      fontWeight: 600,
                    }}
                  >
                    {loading ? "Menghapus..." : "Ya, Hapus"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {showLogoutConfirm && (
            <div
              role="presentation"
              onClick={() => setShowLogoutConfirm(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(25, 35, 20, 0.42)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 3000,
                padding: "20px",
              }}
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="logout-confirm-title"
                onClick={(event) => event.stopPropagation()}
                style={{
                  width: "100%",
                  maxWidth: "390px",
                  background: "#fff",
                  borderRadius: "18px",
                  padding: "28px",
                  boxShadow: "0 18px 55px rgba(30, 40, 20, 0.2)",
                  textAlign: "center",
                }}
              >
                <h2
                  id="logout-confirm-title"
                  style={{ margin: "0 0 10px", color: "#34452d" }}
                >
                  Yakin ingin keluar?
                </h2>
                <p
                  style={{ margin: "0 0 24px", color: "#777", lineHeight: 1.6 }}
                >
                  Kamu akan keluar dari akun Matchamazu.
                </p>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => setShowLogoutConfirm(false)}
                    style={{
                      flex: 1,
                      padding: "11px 16px",
                      border: "1px solid #dfe5d5",
                      borderRadius: "9px",
                      background: "#f4f6ef",
                      color: "#526b2d",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowLogoutConfirm(false);
                      handleLogout();
                    }}
                    style={{
                      flex: 1,
                      padding: "11px 16px",
                      border: "none",
                      borderRadius: "9px",
                      background: "#718d3e",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    Ya, Keluar
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
