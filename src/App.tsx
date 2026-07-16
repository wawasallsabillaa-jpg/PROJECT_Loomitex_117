import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, Filter, MapPin, Star, MessageSquare, ShoppingCart, 
  TrendingUp, CheckCircle, Layers, Plus, Minus, Send, Sparkles, 
  DollarSign, Award, BookOpen, Heart, Info, ChevronRight, X, Phone, ShoppingBag, Users
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import SupplierCard from './components/SupplierCard';
import Footer from './components/Footer';
import LoginView from './components/LoginView';
import AdminDashboardView from './components/AdminDashboardView';
import UserDashboardView from './components/UserDashboardView';

import { products as initialProducts, suppliers, fashionInspirations } from './data';
import { Product, Supplier, FashionInspiration, ActiveTab } from './types';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved ? saved === 'dark' : false;
    }
    return false;
  });

  // Active Tab View State
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [userRole, setUserRole] = useState<'admin' | 'user' | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');
  const [pendingOrderProduct, setPendingOrderProduct] = useState<Product | null>(null);

  // Registered users state with default users (including Admin wawasallsabillaa@gmail.com)
  const [registeredUsers, setRegisteredUsers] = useState<{ email: string; password?: string; role: 'user' | 'admin'; name?: string }[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('registered_users');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }
      }
    }
    return [
      { email: 'wawasallsabillaa@gmail.com', password: 'wawa', role: 'admin', name: 'Wawa Salsabilla' },
      { email: 'user@loomitex.com', password: 'user', role: 'user', name: 'Mitra Loomitex' },
    ];
  });

  // Save registered users to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const handleRegisterUser = (email: string, password?: string, name?: string) => {
    const isWawaAdmin = email.toLowerCase() === 'wawasallsabillaa@gmail.com';
    const newEntry = {
      email: email.trim().toLowerCase(),
      password: password || '123456',
      role: isWawaAdmin ? 'admin' : ('user' as 'user' | 'admin'),
      name: name || email.split('@')[0],
    };
    setRegisteredUsers(prev => {
      // Avoid duplicates
      if (prev.some(u => u.email.toLowerCase() === newEntry.email)) {
        return prev;
      }
      return [...prev, newEntry];
    });
  };

  // Dynamic collections for products and suppliers to support addition in Admin
  const [productsList, setProductsList] = useState<Product[]>(initialProducts);
  const [suppliersList, setSuppliersList] = useState<Supplier[]>(suppliers);

  // Interactive like counts for fashion inspirations (stored in state so users can click heart to like!)
  const [inspirations, setInspirations] = useState<FashionInspiration[]>(fashionInspirations);
  const [likedIds, setLikedIds] = useState<string[]>([]);

  // Marketplace states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [sortOption, setSortOption] = useState('terpopuler'); // terpopuler, termurah, termahal, stok

  // Supplier states
  const [supplierSearch, setSupplierSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('Semua');

  // Fashion state
  const [fashionCategory, setFashionCategory] = useState('Semua');

  // Reseller Simulator Calculator state
  const [simSales, setSimSales] = useState(150); // meters per month
  const [simMargin, setSimMargin] = useState(15000); // Rp profit per meter

  // Modals States
  const [inquireProduct, setInquireProduct] = useState<Product | null>(null);
  const [inquiryType, setInquiryType] = useState('cek-stok'); // cek-stok, sampel, nego, kustom
  const [inquiryMessage, setInquiryMessage] = useState('');
  
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const [orderQty, setOrderQty] = useState(5);
  const [shippingName, setShippingName] = useState('');
  const [shippingPhone, setShippingPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('transfer'); // transfer, ewallet, cod

  const [resellerFormOpen, setResellerFormOpen] = useState(false);
  const [resellerName, setResellerName] = useState('');
  const [resellerPhone, setResellerPhone] = useState('');
  const [resellerCity, setResellerCity] = useState('');
  const [resellerExperience, setResellerExperience] = useState('pemula'); // pemula, sedang, pro

  // Success Notification Dialog Overlay State
  const [successDialog, setSuccessDialog] = useState<{
    show: boolean;
    title: string;
    message: string;
  }>({
    show: false,
    title: '',
    message: '',
  });

  // Apply Theme Toggle Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Route Guard / Protection Logic
  useEffect(() => {
    // 1. Guard for Admin Dashboard
    if (activeTab === 'dashboard-admin') {
      if (userRole !== 'admin' || userEmail !== 'wawasallsabillaa@gmail.com') {
        // Redirect to home if they attempt to access admin view directly without credentials
        setActiveTab('home');
        setSuccessDialog({
          show: true,
          title: 'Akses Rute Ditolak',
          message: 'Halaman Panel Admin dilindungi secara ketat. Anda tidak memiliki otoritas untuk mengakses rute ini secara langsung.'
        });
      }
    }
    // 2. Guard for User Dashboard
    if (activeTab === 'dashboard-user') {
      if (userRole !== 'user') {
        setActiveTab('login');
      }
    }
  }, [activeTab, userRole, userEmail]);

  // Autofill shipping info for premium buyers (like Kak Wawa Salsabilla)
  useEffect(() => {
    if (userRole === 'user' && userEmail.toLowerCase() === 'wawasallsabillaa@gmail.com') {
      setShippingName('Wawa Salsabilla');
      setShippingPhone('081240918831');
      setShippingAddress('Jl. Pasir Kaliki No. 125, Bandung, Jawa Barat');
    } else if (userRole === 'user' && userEmail) {
      const prefix = userEmail.split('@')[0];
      setShippingName(prefix.charAt(0).toUpperCase() + prefix.slice(1));
    } else {
      setShippingName('');
      setShippingPhone('');
      setShippingAddress('');
    }
  }, [userRole, userEmail]);

  // Purchase Protection: Intercept Beli Sekarang when guest or admin clicks it
  const handleInitiateOrder = (product: Product) => {
    if (userRole !== 'user') {
      setPendingOrderProduct(product);
      setActiveTab('login');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setOrderProduct(product);
      setOrderQty(product.minOrder || 5);
    }
  };

  // Callback on successful login
  const handleLoginSuccess = () => {
    if (pendingOrderProduct) {
      const productToOrder = pendingOrderProduct;
      setPendingOrderProduct(null); // Clear pending
      setActiveTab('marketplace'); // Stay on marketplace
      setOrderProduct(productToOrder);
      setOrderQty(productToOrder.minOrder || 5);
    } else {
      setActiveTab('dashboard-user');
    }
  };

  // Handle Likes for Fashion Inspiration
  const handleLikeInspiration = (id: string) => {
    if (likedIds.includes(id)) {
      setLikedIds(prev => prev.filter(item => item !== id));
      setInspirations(prev => prev.map(item => {
        if (item.id === id) {
          return { ...item, likes: item.likes - 1 };
        }
        return item;
      }));
    } else {
      setLikedIds(prev => [...prev, id]);
      setInspirations(prev => prev.map(item => {
        if (item.id === id) {
          return { ...item, likes: item.likes + 1 };
        }
        return item;
      }));
    }
  };

  // Helper for currency formatting
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Switch to Marketplace with Fabric preselected
  const handleRecommendFabricClick = (categoryName: string) => {
    setSelectedCategory('Semua');
    setSearchQuery(categoryName);
    setActiveTab('marketplace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSortOption('terpopuler');
  };

  // --- Filtering Logic for Marketplace ---
  const filteredProducts = useMemo(() => {
    let result = [...productsList];

    // Filter by category
    if (selectedCategory !== 'Semua') {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.supplierName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Sort options
    if (sortOption === 'termurah') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'termahal') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'stok') {
      result.sort((a, b) => b.stock - a.stock);
    } else {
      // terpopuler / rating
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortOption, productsList]);

  // Categories list extracted from product data
  const categories = ['Semua', 'Katun', 'Linen', 'Rayon', 'Fleece', 'Drill', 'Sutra', 'Kanvas', 'Batik'];

  // --- Filtering Logic for Suppliers ---
  const filteredSuppliers = useMemo(() => {
    let result = [...suppliersList];

    // Filter by city
    if (selectedCity !== 'Semua') {
      result = result.filter(s => s.city.toLowerCase().includes(selectedCity.toLowerCase()));
    }

    // Filter by search query (name or specialty)
    if (supplierSearch.trim() !== '') {
      const q = supplierSearch.toLowerCase();
      result = result.filter(s => 
        s.name.toLowerCase().includes(q) || 
        s.city.toLowerCase().includes(q) ||
        s.specialty.some(spec => spec.toLowerCase().includes(q))
      );
    }

    return result;
  }, [supplierSearch, selectedCity, suppliersList]);

  const supplierCities = ['Semua', 'Bandung', 'Jakarta', 'Solo', 'Surabaya'];

  // --- Filtering Logic for Fashion ---
  const filteredFashion = useMemo(() => {
    if (fashionCategory === 'Semua') return inspirations;
    return inspirations.filter(item => item.category.toLowerCase() === fashionCategory.toLowerCase());
  }, [fashionCategory, inspirations]);

  const fashionCategories = ['Semua', 'Kemeja', 'Sweater', 'Dress', 'Kaos', 'Seragam'];

  // --- Simulated Submit Actions ---
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const product = inquireProduct;
    if (!product) return;

    setInquireProduct(null);
    setInquiryMessage('');
    
    setSuccessDialog({
      show: true,
      title: 'Pesan Terkirim!',
      message: `Permintaan informasi (${inquiryType === 'cek-stok' ? 'Cek Ketersediaan Stok' : inquiryType === 'sampel' ? 'Permintaan Sampel Kain' : inquiryType === 'nego' ? 'Negosiasi Harga Grosir' : 'Kustomisasi Kain'}) untuk bahan "${product.name}" telah berhasil diteruskan ke pihak ${product.supplierName}. Supplier akan membalas via chat atau WhatsApp dalam beberapa menit ke depan.`
    });
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const product = orderProduct;
    if (!product) return;

    if (!shippingName || !shippingPhone || !shippingAddress) {
      alert('Mohon lengkapi semua kolom pengiriman!');
      return;
    }

    setOrderProduct(null);
    setShippingName('');
    setShippingPhone('');
    setShippingAddress('');

    const subtotal = product.price * orderQty;
    const shippingFee = subtotal > 200000 ? 0 : 15000;
    const grandTotal = subtotal + shippingFee;

    setSuccessDialog({
      show: true,
      title: 'Pesanan Berhasil Dibuat!',
      message: `Terima kasih! Invoice pesanan Anda untuk ${orderQty} meter "${product.name}" dengan total ${formatIDR(grandTotal)} telah dibuat. Tim admin TextileHub sedang menghubungi ${product.supplierName} untuk mempersiapkan pengiriman ke alamat ${shippingName} (${shippingAddress}). Silakan cek email/nomor telepon Anda untuk detail pembayaran.`
    });
  };

  const handleResellerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resellerName || !resellerPhone || !resellerCity) {
      alert('Mohon lengkapi semua kolom formulir pendaftaran!');
      return;
    }

    setResellerFormOpen(false);
    setResellerName('');
    setResellerPhone('');
    setResellerCity('');

    setSuccessDialog({
      show: true,
      title: 'Pendaftaran Berhasil!',
      message: `Selamat bergabung, Kak ${resellerName}! Akun Reseller Center Anda sedang diaktivasi oleh tim TextileHub. Mulai saat ini, Anda berhak mendapatkan harga khusus kemitraan (diskon up to 25%), akses katalog gambar HD tanpa watermark, serta kit pemasaran lengkap. Kami juga telah mengirimkan tautan grup bimbingan WhatsApp eksklusif ke nomor ${resellerPhone}.`
    });
  };

  const handleDirectSupplierContact = (supplier: Supplier) => {
    setSuccessDialog({
      show: true,
      title: `Menghubungkan ke ${supplier.name}`,
      message: `Sistem sedang membuka ruang chat direct-line dengan ${supplier.name} (${supplier.city}) terkait layanan spesialisasi bahan mereka. Silakan gunakan nomor kontak terdaftar ${supplier.contact} atau chat admin kami untuk bantuan negosiasi grosir gratis.`
    });
  };

  // Simulated profit per month calculation
  const simProfit = simSales * simMargin;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white transition-colors duration-300">
      
      {/* Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        userRole={userRole}
        setUserRole={setUserRole}
      />

      {/* Main Container */}
      <main className="flex-grow">
        
        {/* --- VIEW 1: HOME / BERANDA --- */}
        {activeTab === 'home' && (
          <div className="animate-fadeIn">
            <Hero 
              onExploreProducts={() => setActiveTab('marketplace')} 
              onJoinReseller={() => setActiveTab('reseller')} 
            />

            {/* Platform Highlights Section */}
            <section className="py-16 bg-slate-50 dark:bg-zinc-900/40 border-y border-gray-100 dark:border-zinc-800 transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <h2 className="font-display text-3xl font-extrabold text-zinc-900 dark:text-white sm:text-4xl">
                    Mengapa Memilih Loomitex?
                  </h2>
                  <p className="mt-4 text-lg text-zinc-500 dark:text-zinc-400">
                    Kami menghadirkan ekosistem tekstil terintegrasi yang memudahkan pengadaan bahan pakaian secara aman, cepat, dan transparan.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Grid Item 1 */}
                  <div className="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 text-left flex flex-col items-start space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Supplier Terverifikasi</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Seluruh supplier kain dan mitra konveksi di platform kami telah melewati kurasi ketat dan verifikasi hukum badan usaha untuk menjamin keamanan dana transaksi Anda.
                    </p>
                  </div>

                  {/* Grid Item 2 */}
                  <div className="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 text-left flex flex-col items-start space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Harga Grosir Pabrik</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Dapatkan harga kain termurah langsung dari produsen tangan pertama. Tanpa perantara tambahan, sangat cocok untuk meminimalkan modal produksi brand Anda.
                    </p>
                  </div>

                  {/* Grid Item 3 */}
                  <div className="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 text-left flex flex-col items-start space-y-4 shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 rounded-xl">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Bimbingan Reseller Center</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Mulai bisnis jualan kain atau konveksi baju tanpa pusing stok. Kami menyediakan materi foto/video promosi eksklusif siap pakai serta bimbingan intensif gratis.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Preview Produk Unggulan */}
            <section className="py-16 bg-slate-50 dark:bg-zinc-900/40 border-y border-gray-100 dark:border-zinc-800/80 transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
                  <div className="text-left">
                    <h2 className="font-display text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                      Produk Kain Unggulan
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
                      Bahan-bahan tekstil terpopuler dengan rating kepuasan pembeli tertinggi minggu ini.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory('Semua');
                      setActiveTab('marketplace');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 group cursor-pointer"
                  >
                    Lihat Semua di Marketplace
                    <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Grid (Max 4 items) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {productsList.slice(0, 4).map((product) => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      onInquire={(p) => {
                        setInquireProduct(p);
                        setInquiryMessage(`Halo ${p.supplierName}, saya tertarik untuk menanyakan bahan ${p.name}. Apakah stoknya ready?`);
                      }}
                      onOrder={handleInitiateOrder}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Quick Supplier Banner */}
            <section className="bg-slate-50 dark:bg-zinc-900/40 border-y border-gray-100 dark:border-zinc-800/80 py-16 transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5 text-left space-y-4">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                      Kemitraan Konveksi & Supplier
                    </span>
                    <h2 className="font-display text-3xl font-extrabold text-zinc-900 dark:text-white">
                      Hubungi Produsen Kain Terpercaya langsung dari Daerahnya
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      Kami bermitra dengan sentra konveksi dan pabrik tekstil besar di Bandung, Jakarta, Solo, hingga Surabaya untuk menyuplai kebutuhan pesanan seragam instansi, bahan fashion distro, hingga daster rumahan.
                    </p>
                    <div className="pt-2">
                      <button
                        onClick={() => {
                          setSelectedCity('Semua');
                          setActiveTab('suppliers');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md cursor-pointer"
                      >
                        <Users className="h-4 w-4" />
                        Cari Supplier & Pabrik
                      </button>
                    </div>
                  </div>

                  {/* Supplier Card items right (Max 2) */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {suppliersList.slice(0, 2).map((supplier) => (
                      <SupplierCard 
                        key={supplier.id}
                        supplier={supplier}
                        onContact={handleDirectSupplierContact}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* CTA Reseller Promotion Home */}
            <section className="py-20 relative overflow-hidden bg-gradient-to-r from-blue-600 to-sky-600 text-white text-left">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Ingin Memulai Bisnis Tekstil Tanpa Perlu Stok Kain?
                </h2>
                <p className="max-w-2xl mx-auto text-blue-100 text-base sm:text-lg">
                  Bergabunglah sebagai mitra Reseller Center Loomitex. Dapatkan harga super murah, jaminan retur barang cacat, foto katalog tanpa watermark, dan panduan optimasi toko online dari pemula sampai mahir.
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={() => {
                      setActiveTab('reseller');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-8 py-3.5 bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-xl transition-all shadow-xl cursor-pointer"
                  >
                    Pelajari Reseller Center
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* --- VIEW 2: MARKETPLACE / PRODUK KAIN --- */}
        {activeTab === 'marketplace' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn text-left">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-6 border-b border-gray-100 dark:border-zinc-800">
              <div>
                <h1 className="font-display text-3xl font-extrabold text-zinc-900 dark:text-white">
                  Marketplace Bahan Kain
                </h1>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="Cari kain (contoh: Linen, Katun)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
                />
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-zinc-400" />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-3.5 text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Filtering Utilities */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Sidebar Filters (3 Cols) */}
              <div className="lg:col-span-3 space-y-6 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-gray-100 dark:border-zinc-800 transition-colors duration-300">
                
                {/* Section Title */}
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5 uppercase tracking-wider">
                    <Filter className="h-4 w-4 text-blue-500" />
                    Filter Kain
                  </span>
                  <button
                    onClick={handleResetFilters}
                    className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Reset Semua
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-2 pt-2 border-t border-gray-50 dark:border-zinc-800/60">
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Kategori Bahan
                  </label>
                  <div className="flex flex-col gap-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between ${
                          selectedCategory === cat
                            ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold'
                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/50'
                        }`}
                      >
                        <span>{cat}</span>
                        {selectedCategory === cat && <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sorting options */}
                <div className="space-y-2 pt-4 border-t border-gray-50 dark:border-zinc-800/60">
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Urutkan Berdasarkan
                  </label>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-gray-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border border-gray-100 dark:border-zinc-700 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="terpopuler">Terpopuler & Rating</option>
                    <option value="termurah">Harga: Termurah</option>
                    <option value="termahal">Harga: Termahal</option>
                    <option value="stok">Stok Terbanyak</option>
                  </select>
                </div>

                {/* Info Box */}
                <div className="pt-4 border-t border-gray-50 dark:border-zinc-800/60 flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-400 bg-blue-50/30 dark:bg-blue-950/10 p-3.5 rounded-xl">
                  <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Setiap transaksi kain di TextileHub dilindungi asuransi pengiriman dan garansi refund 100% jika kain cacat produksi.
                  </p>
                </div>
              </div>

              {/* Product Grid Area (9 Cols) */}
              <div className="lg:col-span-9 space-y-6">
                
                {/* Search result indicator */}
                <div className="flex items-center justify-between">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Menampilkan <span className="font-bold text-zinc-900 dark:text-white">{filteredProducts.length}</span> produk kain
                  </p>
                </div>

                {/* Main Grid */}
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard 
                        key={product.id}
                        product={product}
                        onInquire={(p) => {
                          setInquireProduct(p);
                          setInquiryMessage(`Halo ${p.supplierName}, saya tertarik untuk menanyakan bahan ${p.name}. Apakah stoknya ready?`);
                        }}
                        onOrder={handleInitiateOrder}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800">
                    <ShoppingBag className="h-12 w-12 text-zinc-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Kain Tidak Ditemukan</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                      Kami tidak menemukan kain yang cocok dengan kata kunci "{searchQuery}" atau filter kategori terpilih. Silakan coba kata kunci lain.
                    </p>
                    <button
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg"
                    >
                      Reset Filter Pencarian
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* --- VIEW 3: SUPPLIER & KONVEKSI --- */}
        {activeTab === 'suppliers' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn text-left">
            {/* Header section */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-6 border-b border-gray-100 dark:border-zinc-800">
              <div>
                <h1 className="font-display text-3xl font-extrabold text-zinc-900 dark:text-white">
                  Katalog Supplier & Pabrik Konveksi
                </h1>
              </div>

              {/* Search */}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="Cari supplier atau spesialis bahan..."
                  value={supplierSearch}
                  onChange={(e) => setSupplierSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
                />
                <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
              </div>
            </div>

            {/* City Filtering Bar */}
            <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
              <span className="text-sm font-semibold text-zinc-500 shrink-0 mr-2 flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-500" />
                Lokasi Kota:
              </span>
              {supplierCities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCity === city
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-gray-100 dark:border-zinc-800 hover:border-gray-200 dark:hover:border-zinc-700'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

            {/* Grid display */}
            {filteredSuppliers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredSuppliers.map((supplier) => (
                  <SupplierCard 
                    key={supplier.id}
                    supplier={supplier}
                    onContact={handleDirectSupplierContact}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800">
                <Users className="h-12 w-12 text-zinc-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Supplier Tidak Ditemukan</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                  Maaf, tidak ada supplier terdaftar yang berlokasi di "{selectedCity}" dengan kata kunci pencarian tersebut.
                </p>
                <button
                  onClick={() => {
                    setSupplierSearch('');
                    setSelectedCity('Semua');
                  }}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg"
                >
                  Lihat Semua Supplier
                </button>
              </div>
            )}
          </div>
        )}

        {/* --- VIEW 4: INSPIRASI FASHION --- */}
        {activeTab === 'fashion' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn text-left">
            {/* Header section */}
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 rounded-full text-xs font-bold uppercase tracking-wider">
                Tren & Ide Desain Busana
              </span>
            </div>

            {/* Category Filter buttons */}
            <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
              {fashionCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFashionCategory(cat)}
                  className={`px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    fashionCategory === cat
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-gray-100 dark:border-zinc-800 hover:border-gray-200 dark:hover:border-zinc-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Inspiration Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredFashion.map((item) => {
                const isLiked = likedIds.includes(item.id);
                return (
                  <div 
                    key={item.id}
                    className="bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
                  >
                    {/* Visual Photo */}
                    <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-zinc-900/80 backdrop-blur-sm text-white text-xs font-bold rounded-full uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>

                      {/* Interactive Love Button */}
                      <button
                        onClick={() => handleLikeInspiration(item.id)}
                        className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
                          isLiked 
                            ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' 
                            : 'bg-white/80 hover:bg-white text-zinc-800 dark:bg-zinc-900/80 dark:text-white'
                        }`}
                      >
                        <Heart className={`h-4.5 w-4.5 ${isLiked ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Metadata Detail info */}
                    <div className="p-6 text-left flex flex-col flex-grow">
                      <h3 className="font-display font-extrabold text-lg text-zinc-900 dark:text-white mb-2 leading-tight">
                        {item.title}
                      </h3>
                      
                      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 line-clamp-3">
                        {item.description}
                      </p>

                      <div className="mt-auto space-y-4">
                        {/* Recommended Fabrics List */}
                        <div className="bg-slate-50 dark:bg-zinc-800/60 p-4 rounded-xl border border-gray-50 dark:border-zinc-800">
                          <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                            Rekomendasi Bahan Kain:
                          </span>
                          <div className="flex flex-col gap-1.5">
                            {item.recommendedFabrics.map((fabric, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleRecommendFabricClick(fabric)}
                                className="text-left text-xs text-blue-600 dark:text-blue-400 hover:underline font-semibold flex items-center justify-between group/link"
                              >
                                <span>{fabric}</span>
                                <ChevronRight className="h-3.5 w-3.5 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Likes tally */}
                        <div className="flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500">
                          <span>Kategori: {item.category}</span>
                          <span>Disukai {item.likes} orang</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* --- VIEW 5: RESELLER CENTER --- */}
        {activeTab === 'reseller' && (
          <div className="animate-fadeIn">
            {/* Intro Section */}
            <section className="bg-gradient-to-b from-blue-50/50 to-white dark:from-zinc-950 dark:to-zinc-900 py-16 text-left transition-colors duration-300">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Column Text */}
                  <div className="lg:col-span-7 space-y-6">
                    <span className="px-3.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
                      Peluang Bisnis 2026
                    </span>
                    
                    <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                      Bergabung Sebagai Reseller <br />
                      <span className="text-blue-600 dark:text-blue-400">Mitra Loomitex</span>
                    </h1>

                    <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl font-sans">
                      Bergabung Sebagai Mitra Loomitex
                      Temukan supplier tekstil terpercaya, akses pilihan kain berkualitas, dan lakukan transaksi dengan mudah dalam satu platform. Loomitex hadir untuk membantu pelaku usaha, reseller, hingga UMKM mengembangkan bisnis tekstil secara lebih cepat, aman, dan efisien.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
                      <button
                        onClick={() => setResellerFormOpen(true)}
                        className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all text-center cursor-pointer"
                      >
                        Daftar Kemitraan Reseller
                      </button>
                    </div>
                  </div>

                  {/* Right Column visual illustration */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-3xl overflow-hidden bg-gray-100 p-2 border border-gray-100 dark:border-zinc-800 shadow-xl max-w-md mx-auto">
                      <img 
                        src="/assets/img/ResellerCenter.jpg" 
                        alt="Reseller Business" 
                        className="w-full h-full object-cover rounded-2xl"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Keuntungan Menjadi Reseller */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="font-display text-3xl font-extrabold text-zinc-900 dark:text-white">
                  Benefit Eksklusif Reseller
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 mt-3 text-sm">
                  Kami mengutamakan kesuksesan mitra dengan menyediakan kemudahan operasional terlengkap di kelasnya.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Benefit 1 */}
                <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl space-y-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl w-fit">
                    <DollarSign className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Komisi & Diskon Jumbo</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Potongan harga kain hingga Rp 10.000 per meter dibanding harga umum, memberikan margin jualan yang gemuk dan leluasa bersaing di marketplace.
                  </p>
                </div>

                {/* Benefit 2 */}
                <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl space-y-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl w-fit">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Marketing Kit Gratis</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Akses Google Drive berisi foto kain beresolusi tinggi, video review tekstur jatuhnya kain (handfeel), hingga copywriter iklan siap copas.
                  </p>
                </div>

                {/* Benefit 3 */}
                <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl space-y-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl w-fit">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Tanpa Minimum Order</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Sistem dropship kain eceran diizinkan. Cukup fokus jualan, biar tim logistik Loomitex yang potong kain, kemas rapi, dan kirim atas nama toko Anda.
                  </p>
                </div>

                {/* Benefit 4 */}
                <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl space-y-4">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl w-fit">
                    <Award className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Bimbingan Mentor Bisnis</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Grup telegram dan live sharing mingguan membahas taktik beriklan di medsos, riset kata kunci marketplace, hingga cara deal pesanan seragam grosir.
                  </p>
                </div>
              </div>
            </section>

            {/* Simulasi Keuntungan Reseller Interactive Calculator */}
            <section className="bg-slate-100 dark:bg-zinc-900 py-16 text-left transition-colors duration-300">
              <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-gray-200/50 dark:border-zinc-800 shadow-xl">
                  <div className="text-center mb-8">
                    <h3 className="font-display text-2xl font-extrabold text-zinc-900 dark:text-white flex items-center justify-center gap-2">
                      <TrendingUp className="h-6 w-6 text-emerald-500" />
                      Simulasi Pendapatan Tambahan Reseller
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                      Geser indikator di bawah untuk melihat potensi keuntungan per bulan Anda sebagai dropshipper kain Loomitex.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Range 1 */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">Target Jual Kain per Bulan:</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">{simSales} meter</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="1000"
                        step="10"
                        value={simSales}
                        onChange={(e) => setSimSales(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-xxs text-zinc-400">
                        <span>20 m (Pecinta hobi rajut)</span>
                        <span>1000 m (Setara 20 gulungan kain besar)</span>
                      </div>
                    </div>

                    {/* Range 2 */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">Margin Keuntungan per Meter:</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">{formatIDR(simMargin)}</span>
                      </div>
                      <input
                        type="range"
                        min="5000"
                        max="40000"
                        step="1000"
                        value={simMargin}
                        onChange={(e) => setSimMargin(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                      />
                      <div className="flex justify-between text-xxs text-zinc-400">
                        <span>Rp 5.000 / m</span>
                        <span>Rp 40.000 / m (Sutra / Kain khusus premium)</span>
                      </div>
                    </div>

                    {/* Result Card Output */}
                    <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
                      <div className="text-center sm:text-left">
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                          Potensi Keuntungan Bersih Anda:
                        </span>
                        <h4 className="text-3xl font-extrabold text-zinc-950 dark:text-emerald-300 mt-1">
                          {formatIDR(simProfit)} <span className="text-xs font-normal text-zinc-500"> / bulan</span>
                        </h4>
                      </div>

                      <button
                        onClick={() => setResellerFormOpen(true)}
                        className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer transition-all shrink-0"
                      >
                        Ambil Peluang Sekarang
                      </button>
                    </div>

                    <p className="text-xxs text-center text-zinc-400 leading-relaxed italic">
                      *Perhitungan di atas bersifat estimasi simulasi. Banyak mitra kami melampaui 1.000 meter per bulan ketika berhasil mendapatkan pesanan seragam korporasi/sekolah besar.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* --- VIEW 6: LOGIN SCREEN (Task 1) --- */}
        {activeTab === 'login' && (
          <LoginView 
            setActiveTab={setActiveTab} 
            setUserRole={setUserRole} 
            setUserEmail={setUserEmail}
            hasPendingOrder={!!pendingOrderProduct}
            onLoginSuccess={handleLoginSuccess}
            registeredUsers={registeredUsers}
            onRegisterUser={handleRegisterUser}
          />
        )}

        {/* --- VIEW 7: USER DASHBOARD (Task 1) --- */}
        {activeTab === 'dashboard-user' && (
          <UserDashboardView 
            onNavigateToTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            userEmail={userEmail}
          />
        )}

        {/* --- VIEW 8: ADMIN DASHBOARD (Task 1) --- */}
        {activeTab === 'dashboard-admin' && (
          <AdminDashboardView 
            products={productsList}
            setProducts={setProductsList}
            suppliers={suppliersList}
            setSuppliers={setSuppliersList}
          />
        )}

      </main>

      {/* Footer Component */}
      <Footer onNavigate={(tab) => {
        setActiveTab(tab);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }} />


      {/* --- MODAL DIALOG 1: INQUIRE / HUBUNGI SUPPLIER --- */}
      {inquireProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-lg overflow-hidden border border-gray-100 dark:border-zinc-800 shadow-2xl animate-scaleUp text-left">
            {/* Title Bar */}
            <div className="flex items-center justify-between p-6 border-b border-gray-50 dark:border-zinc-800">
              <h3 className="font-display font-extrabold text-lg text-zinc-900 dark:text-white">
                Hubungi Supplier Bahan
              </h3>
              <button 
                onClick={() => setInquireProduct(null)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer"
              >
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>

            <form onSubmit={handleInquirySubmit}>
              <div className="p-6 space-y-4">
                {/* Product context box */}
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-zinc-800/60 rounded-xl">
                  <img 
                    src={inquireProduct.image} 
                    alt={inquireProduct.name} 
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-xxs text-zinc-400 uppercase font-mono">{inquireProduct.category}</span>
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-white line-clamp-1">{inquireProduct.name}</h4>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{inquireProduct.supplierName}</p>
                  </div>
                </div>

                {/* Inquiry Type Radio Grid */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Jenis Pertanyaan
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className={`flex items-center gap-2 p-3 border rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      inquiryType === 'cek-stok'
                        ? 'border-blue-500 bg-blue-50/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/40'
                    }`}>
                      <input 
                        type="radio" 
                        name="inquiryType" 
                        value="cek-stok"
                        checked={inquiryType === 'cek-stok'}
                        onChange={() => setInquiryType('cek-stok')}
                        className="sr-only"
                      />
                      <span>Cek Stok Ready</span>
                    </label>

                    <label className={`flex items-center gap-2 p-3 border rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      inquiryType === 'sampel'
                        ? 'border-blue-500 bg-blue-50/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/40'
                    }`}>
                      <input 
                        type="radio" 
                        name="inquiryType" 
                        value="sampel"
                        checked={inquiryType === 'sampel'}
                        onChange={() => setInquiryType('sampel')}
                        className="sr-only"
                      />
                      <span>Minta Sampel Handfeel</span>
                    </label>

                    <label className={`flex items-center gap-2 p-3 border rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      inquiryType === 'nego'
                        ? 'border-blue-500 bg-blue-50/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/40'
                    }`}>
                      <input 
                        type="radio" 
                        name="inquiryType" 
                        value="nego"
                        checked={inquiryType === 'nego'}
                        onChange={() => setInquiryType('nego')}
                        className="sr-only"
                      />
                      <span>Nego Harga Grosir</span>
                    </label>

                    <label className={`flex items-center gap-2 p-3 border rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                      inquiryType === 'kustom'
                        ? 'border-blue-500 bg-blue-50/20 text-blue-600 dark:text-blue-400'
                        : 'border-gray-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/40'
                    }`}>
                      <input 
                        type="radio" 
                        name="inquiryType" 
                        value="kustom"
                        checked={inquiryType === 'kustom'}
                        onChange={() => setInquiryType('kustom')}
                        className="sr-only"
                      />
                      <span>Custom Warna / Gramasi</span>
                    </label>
                  </div>
                </div>

                {/* Custom text message */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Pesan Pertanyaan Anda
                  </label>
                  <textarea
                    rows={4}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:text-white"
                    placeholder="Tuliskan spesifikasi detail yang ingin ditanyakan kepada supplier..."
                  ></textarea>
                </div>
              </div>

              {/* Submit footer */}
              <div className="p-6 bg-slate-50 dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setInquireProduct(null)}
                  className="px-5 py-2.5 bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-zinc-700 transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-blue-500/10"
                >
                  <Send className="h-4 w-4" />
                  Kirim Pesan Chat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* --- MODAL DIALOG 2: ORDER / BELI SEKARANG --- */}
      {orderProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-xl overflow-hidden border border-gray-100 dark:border-zinc-800 shadow-2xl my-8 animate-scaleUp text-left">
            {/* Title Bar */}
            <div className="flex items-center justify-between p-6 border-b border-gray-50 dark:border-zinc-800">
              <h3 className="font-display font-extrabold text-lg text-zinc-900 dark:text-white flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-blue-500" />
                Form Pemesanan Kain
              </h3>
              <button 
                onClick={() => setOrderProduct(null)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer"
              >
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>

            <form onSubmit={handleOrderSubmit}>
              <div className="p-6 space-y-5">
                {/* Product Summary Box */}
                <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-zinc-800/60 rounded-xl border border-gray-50 dark:border-zinc-800">
                  <img 
                    src={orderProduct.image} 
                    alt={orderProduct.name} 
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <h4 className="text-sm font-extrabold text-zinc-900 dark:text-white">{orderProduct.name}</h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Supplier: {orderProduct.supplierName}</p>
                    <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400 block mt-1">
                      {formatIDR(orderProduct.price)} <span className="text-xxs font-normal text-zinc-500"> / meter</span>
                    </span>
                  </div>
                </div>

                {/* Qty Selector & Calculations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Quantity Input */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      Jumlah Pesanan (meter)
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setOrderQty(prev => Math.max(orderProduct.minOrder || 5, prev - 1))}
                        className="p-2.5 bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 rounded-xl border border-gray-100 dark:border-zinc-700"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input 
                        type="number"
                        min={orderProduct.minOrder || 5}
                        value={orderQty}
                        onChange={(e) => setOrderQty(Math.max(orderProduct.minOrder || 5, parseInt(e.target.value) || 1))}
                        className="flex-1 text-center font-bold px-3 py-2 bg-gray-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border border-gray-100 dark:border-zinc-700 rounded-xl focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setOrderQty(prev => prev + 1)}
                        className="p-2.5 bg-gray-50 dark:bg-zinc-800 hover:bg-gray-100 rounded-xl border border-gray-100 dark:border-zinc-700"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="text-xxs text-amber-600 dark:text-amber-400 italic">
                      *Min. Order: {orderProduct.minOrder || 5} m untuk produk ini.
                    </span>
                  </div>

                  {/* Calculations breakdown info card */}
                  <div className="p-4 bg-blue-50/30 dark:bg-blue-950/10 rounded-xl border border-blue-100/30 dark:border-blue-950/20 text-xs space-y-2">
                    <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                      <span>Harga Bahan ({orderQty} m):</span>
                      <span>{formatIDR(orderProduct.price * orderQty)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                      <span>Ongkos Kirim JKT/BDG:</span>
                      <span>{orderProduct.price * orderQty > 200000 ? 'GRATIS' : formatIDR(15000)}</span>
                    </div>
                    <div className="h-px bg-gray-200 dark:bg-zinc-800 my-1"></div>
                    <div className="flex justify-between text-zinc-800 dark:text-white font-extrabold text-sm">
                      <span>Total Estimasi:</span>
                      <span className="text-blue-600 dark:text-blue-400">
                        {formatIDR((orderProduct.price * orderQty) + (orderProduct.price * orderQty > 200000 ? 0 : 15000))}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Shipping Form Inputs */}
                <div className="space-y-3.5 pt-2 border-t border-gray-50 dark:border-zinc-800">
                  <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">
                    Detail Alamat Penerima
                  </span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input 
                      type="text"
                      placeholder="Nama Penerima"
                      required
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-white"
                    />
                    <input 
                      type="tel"
                      placeholder="No. WhatsApp Aktif"
                      required
                      value={shippingPhone}
                      onChange={(e) => setShippingPhone(e.target.value)}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-white"
                    />
                  </div>

                  <input 
                    type="text"
                    placeholder="Alamat Lengkap Pengiriman (Jalan, No Rumah, Kelurahan, Kecamatan, Kota)"
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-white"
                  />
                </div>

                {/* Payment Method Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    Metode Pembayaran
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm bg-gray-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border border-gray-100 dark:border-zinc-700 rounded-xl focus:outline-none"
                  >
                    <option value="transfer">Bank Transfer (BCA, Mandiri, BNI)</option>
                    <option value="ewallet">E-Wallet (QRIS, GoPay, OVO)</option>
                    <option value="cod">Cash on Delivery (COD - Maks 10 meter)</option>
                  </select>
                </div>
              </div>

              {/* Submit footer */}
              <div className="p-6 bg-slate-50 dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setOrderProduct(null)}
                  className="px-5 py-2.5 bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-zinc-700 transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md"
                >
                  Konfirmasi Pembelian
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* --- MODAL DIALOG 3: DAFTAR RESELLER FORM --- */}
      {resellerFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-lg overflow-hidden border border-gray-100 dark:border-zinc-800 shadow-2xl animate-scaleUp text-left">
            {/* Title Bar */}
            <div className="flex items-center justify-between p-6 border-b border-gray-50 dark:border-zinc-800">
              <h3 className="font-display font-extrabold text-lg text-zinc-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-emerald-500" />
                Registrasi Kemitraan Reseller
              </h3>
              <button 
                onClick={() => setResellerFormOpen(false)}
                className="p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer"
              >
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>

            <form onSubmit={handleResellerSubmit}>
              <div className="p-6 space-y-4">
                <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100/30 dark:border-emerald-950/20 text-xs text-emerald-800 dark:text-emerald-300">
                  <p className="leading-relaxed">
                    <strong>Pendaftaran Gratis!</strong> Gabung sekarang untuk langsung memperoleh akses ke katalog e-commerce kain premium, harga dropshipper termurah, dan video tutorial optimasi digital.
                  </p>
                </div>

                {/* Form fields */}
                <div className="space-y-3.5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      Nama Lengkap Anda
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: Budi Santoso"
                      value={resellerName}
                      onChange={(e) => setResellerName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      Nomor WhatsApp Aktif
                    </label>
                    <input 
                      type="tel"
                      required
                      placeholder="Contoh: 0812XXXXXXXX"
                      value={resellerPhone}
                      onChange={(e) => setResellerPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      Kota Domisili Sekarang
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: Bandung, Solo, Jakarta"
                      value={resellerCity}
                      onChange={(e) => setResellerCity(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-white"
                    />
                  </div>

                  {/* Experience Selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                      Pengalaman Jualan / Bisnis
                    </label>
                    <select
                      value={resellerExperience}
                      onChange={(e) => setResellerExperience(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-gray-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border border-gray-100 dark:border-zinc-700 rounded-xl focus:outline-none"
                    >
                      <option value="pemula">Pemula (Belum pernah jualan online)</option>
                      <option value="sedang">Sedang (Sering jualan fashion eceran)</option>
                      <option value="pro">Berpengalaman (Memiliki brand pakaian/konveksi sendiri)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit footer */}
              <div className="p-6 bg-slate-50 dark:bg-zinc-900 border-t border-gray-100 dark:border-zinc-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setResellerFormOpen(false)}
                  className="px-5 py-2.5 bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl text-sm font-semibold hover:bg-gray-50 dark:hover:bg-zinc-700 transition-all"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold transition-all shadow-md shadow-emerald-500/10"
                >
                  Daftar Jadi Reseller
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {/* --- NOTIFICATION MODAL DIALOG: TRANSACTION SUCCESS OVERLAY --- */}
      {successDialog.show && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl w-full max-w-md p-8 text-center border border-gray-100 dark:border-zinc-800 shadow-2xl animate-scaleUp">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-6 shadow-md shadow-emerald-500/10">
              <CheckCircle className="h-10 w-10" />
            </div>

            <h3 className="font-display font-extrabold text-2xl text-zinc-900 dark:text-white mb-3">
              {successDialog.title}
            </h3>

            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
              {successDialog.message}
            </p>

            <button
              onClick={() => setSuccessDialog({ show: false, title: '', message: '' })}
              className="w-full py-3.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-blue-600 dark:hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-md cursor-pointer"
            >
              Kembali ke Aplikasi
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
