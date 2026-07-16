import React, { useState } from 'react';
import { 
  ShieldAlert, TrendingUp, Users, ShoppingBag, MessageSquare, 
  Plus, Edit2, Trash2, Check, RefreshCw, Layers, DollarSign,
  AlertCircle, ChevronRight, CheckCircle2, Phone, MapPin, Star
} from 'lucide-react';
import { Product, Supplier } from '../types';

interface AdminDashboardViewProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
}

const FABRIC_IMAGE_PRESETS = [
  { name: 'Linen Maroon Premium', url: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=600&q=80' },
  { name: 'Katun Sage Green Soft', url: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80' },
  { name: 'Denim Indigo Heavy', url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80' },
  { name: 'Sutra Organza Cream', url: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80' },
  { name: 'Fleece Corduroy Mustard', url: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=600&q=80' },
];

const SUPPLIER_IMAGE_PRESETS = [
  { name: 'Pabrik Tekstil Modern', url: 'https://images.unsplash.com/photo-1558441719-ff34b0524a24?auto=format&fit=crop&w=400&q=80' },
  { name: 'Garmen Bandung Raya', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80' },
  { name: 'Studio Konveksi Kreatif', url: 'https://images.unsplash.com/photo-1542060748-10c28b629f6f?auto=format&fit=crop&w=400&q=80' },
];

export default function AdminDashboardView({ 
  products, 
  setProducts, 
  suppliers, 
  setSuppliers 
}: AdminDashboardViewProps) {
  // Tabs within Admin Dashboard
  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'catalog' | 'suppliers'>('overview');

  // Local notifications
  const [successMsg, setSuccessMsg] = useState('');

  // --- FORM STATE: NEW FABRIC CATALOG ---
  const [fabricName, setFabricName] = useState('');
  const [fabricCategory, setFabricCategory] = useState('Katun');
  const [fabricPrice, setFabricPrice] = useState('');
  const [fabricStock, setFabricStock] = useState('');
  const [fabricSupplier, setFabricSupplier] = useState(suppliers[0]?.name || 'PT Sinar Indah Garmen');
  const [fabricMinOrder, setFabricMinOrder] = useState('10');
  const [fabricDesc, setFabricDesc] = useState('');
  const [fabricImgIdx, setFabricImgIdx] = useState('0');
  const [customFabricImg, setCustomFabricImg] = useState('');
  const [showAddFabricForm, setShowAddFabricForm] = useState(false);

  // --- FORM STATE: NEW SUPPLIER ---
  const [supName, setSupName] = useState('');
  const [supCity, setSupCity] = useState('Bandung');
  const [supContact, setSupContact] = useState('');
  const [supSpecialties, setSupSpecialties] = useState('');
  const [supImgIdx, setSupImgIdx] = useState('0');
  const [customSupImg, setCustomSupImg] = useState('');
  const [showAddSupForm, setShowAddSupForm] = useState(false);

  // General Inquiries / Reseller Requests mockup state
  const [inquiries, setInquiries] = useState([
    {
      id: "INQ-219",
      buyer: "Wawa Salsabilla",
      fabric: "Linen Premium (Maroon)",
      type: "Cek Ketersediaan Stok",
      message: "Halo CV Textile Bandung Raya, apakah stok ready untuk 150 meter?",
      date: "Hari ini, 13:14",
      status: "Menunggu Balasan",
      statusClass: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-900"
    },
    {
      id: "INQ-218",
      buyer: "Budi Santoso",
      fabric: "Katun Combed 30s Soft",
      type: "Negosiasi Grosir",
      message: "Kami butuh 500 meter, bisa nego harga grosir dari Rp 35.000 ke Rp 32.000?",
      date: "Kemarin, 16:45",
      status: "Sudah Dijawab",
      statusClass: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900"
    }
  ]);

  const [resellerRequests, setResellerRequests] = useState([
    { name: "Anisa Rahma", city: "Surabaya", phone: "0819-2231-1102", status: "Pending" },
    { name: "Dimas Saputra", city: "Yogyakarta", phone: "0877-3312-9011", status: "Pending" }
  ]);

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
    }, 5000);
  };

  // Adjust stock inline (+10m)
  const handleStockIncrease = (id: string) => {
    setProducts(prev => prev.map(p => {
      if (p.id === id) {
        return { ...p, stock: p.stock + 10 };
      }
      return p;
    }));
    triggerSuccess("Stok berhasil ditambahkan sebanyak 10 meter!");
  };

  // Delete product from catalog
  const handleDeleteProduct = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus produk kain ini dari katalog?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
      triggerSuccess("Produk kain berhasil dihapus dari katalog!");
    }
  };

  // Delete supplier
  const handleDeleteSupplier = (id: string) => {
    if (confirm("Apakah Anda yakin ingin menghapus supplier ini?")) {
      setSuppliers(prev => prev.filter(s => s.id !== id));
      triggerSuccess("Supplier berhasil dihapus dari sistem!");
    }
  };

  const handleApproveReseller = (index: number) => {
    const approved = resellerRequests[index];
    setResellerRequests(prev => prev.filter((_, idx) => idx !== index));
    alert(`Pendaftaran Kemitraan Reseller atas nama "${approved.name}" Berhasil Disetujui!`);
  };

  const handleInquiryReply = (id: string) => {
    setInquiries(prev => prev.map(inq => {
      if (inq.id === id) {
        return { ...inq, status: "Sudah Dijawab", statusClass: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900" };
      }
      return inq;
    }));
    triggerSuccess(`Balasan terkirim untuk tiket ${id}!`);
  };

  // --- ADD NEW PRODUCT SUBMIT ---
  const handleAddFabricSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fabricName || !fabricPrice || !fabricStock) {
      alert("Mohon isi semua field wajib!");
      return;
    }

    const imgUrl = customFabricImg || FABRIC_IMAGE_PRESETS[parseInt(fabricImgIdx)].url;

    const newProduct: Product = {
      id: `FAB-${Date.now().toString().slice(-4)}`,
      name: fabricName,
      price: parseFloat(fabricPrice),
      stock: parseInt(fabricStock),
      category: fabricCategory,
      rating: 5.0,
      supplierName: fabricSupplier,
      minOrder: parseInt(fabricMinOrder) || 5,
      description: fabricDesc || "Bahan berkualitas tinggi siap kirim, handfeel sangat lembut dan awet.",
      image: imgUrl
    };

    setProducts(prev => [newProduct, ...prev]);
    triggerSuccess(`Katalog kain "${fabricName}" berhasil didaftarkan ke Marketplace!`);
    
    // Reset Form
    setFabricName('');
    setFabricPrice('');
    setFabricStock('');
    setFabricDesc('');
    setCustomFabricImg('');
    setShowAddFabricForm(false);
  };

  // --- ADD NEW SUPPLIER SUBMIT ---
  const handleAddSupplierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supName || !supContact) {
      alert("Mohon isi nama supplier dan kontak!");
      return;
    }

    const imgUrl = customSupImg || SUPPLIER_IMAGE_PRESETS[parseInt(supImgIdx)].url;
    const specialtiesList = supSpecialties 
      ? supSpecialties.split(',').map(s => s.trim()) 
      : ['Tenun', 'Grosir Kain'];

    const newSupplier: Supplier = {
      id: `SPL-${Date.now().toString().slice(-4)}`,
      name: supName,
      city: supCity,
      rating: 4.9,
      contact: supContact,
      specialty: specialtiesList,
      isVerified: true,
      image: imgUrl
    };

    setSuppliers(prev => [newSupplier, ...prev]);
    triggerSuccess(`Supplier baru "${supName}" berhasil diregistrasikan ke database!`);

    // Reset Form
    setSupName('');
    setSupContact('');
    setSupSpecialties('');
    setCustomSupImg('');
    setShowAddSupForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn text-left">
      
      {/* Title Header Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-gray-200 dark:border-zinc-800 mb-6">
        <div>
          <span className="text-xs font-extrabold text-[#800020] uppercase tracking-widest flex items-center gap-1.5">
            <ShieldAlert className="h-4.5 w-4.5" />
            Control Center Administrator
          </span>
          <h1 className="font-display text-3xl font-extrabold text-zinc-950 dark:text-white mt-1.5">
            Sistem Management TextileHub
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Moderasi katalog produk, registrasikan supplier, pantau pendaftaran reseller, dan kelola operasional kain nasional.
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => {
              setActiveAdminTab('catalog');
              setShowAddFabricForm(true);
            }}
            className="px-4 py-2 bg-[#800020] hover:bg-[#6b001a] text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            + Tambah Kain Baru
          </button>
          <button 
            onClick={() => {
              setActiveAdminTab('suppliers');
              setShowAddSupForm(true);
            }}
            className="px-4 py-2 bg-zinc-900 dark:bg-zinc-800 hover:bg-zinc-800 dark:hover:bg-zinc-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Users className="h-4 w-4" />
            + Tambah Supplier
          </button>
        </div>
      </div>

      {/* Success Notification Alert */}
      {successMsg && (
        <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl flex items-start gap-3 text-emerald-800 dark:text-emerald-400 text-xs font-semibold animate-fadeIn">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p className="font-bold">Aksi Berhasil!</p>
            <p className="text-xxs font-medium text-emerald-600/90 dark:text-emerald-400/80 mt-0.5">{successMsg}</p>
          </div>
        </div>
      )}

      {/* Inner Dashboard Tabs Switcher */}
      <div className="flex border-b border-gray-200 dark:border-zinc-800 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveAdminTab('overview')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
            activeAdminTab === 'overview'
              ? 'border-[#800020] text-[#800020] dark:text-white'
              : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
          }`}
        >
          <TrendingUp className="h-4.5 w-4.5" />
          Ringkasan & Moderasi Masuk
        </button>
        <button
          onClick={() => setActiveAdminTab('catalog')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
            activeAdminTab === 'catalog'
              ? 'border-[#800020] text-[#800020] dark:text-white'
              : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
          }`}
        >
          <ShoppingBag className="h-4.5 w-4.5" />
          Katalog Kain ({products.length})
        </button>
        <button
          onClick={() => setActiveAdminTab('suppliers')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all shrink-0 cursor-pointer flex items-center gap-2 ${
            activeAdminTab === 'suppliers'
              ? 'border-[#800020] text-[#800020] dark:text-white'
              : 'border-transparent text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
          }`}
        >
          <Users className="h-4.5 w-4.5" />
          Database Supplier ({suppliers.length})
        </button>
      </div>

      {/* KPI Stats Panel (Always visible at top for overview and catalog) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">Total Penjualan</span>
            <div className="p-2 bg-[#F2F2F2] dark:bg-zinc-800 text-[#800020] dark:text-red-400 rounded-lg">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-zinc-950 dark:text-white mt-2">Rp 48.910.000</p>
          <p className="text-xxs text-emerald-600 font-semibold mt-1">↑ 14.2% Bulan Ini</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">Mitra Reseller</span>
            <div className="p-2 bg-[#F2F2F2] dark:bg-zinc-800 text-[#800020] dark:text-red-400 rounded-lg">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-zinc-950 dark:text-white mt-2">1,248 Orang</p>
          <p className="text-xxs text-amber-600 font-semibold mt-1">{resellerRequests.length} Registrasi Pending</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">Chat Inquiries</span>
            <div className="p-2 bg-[#F2F2F2] dark:bg-zinc-800 text-[#800020] dark:text-red-400 rounded-lg">
              <MessageSquare className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-zinc-950 dark:text-white mt-2">{inquiries.filter(i => i.status !== "Sudah Dijawab").length} Tiket Baru</p>
          <p className="text-xxs text-zinc-500 mt-1">Sistem Fast-Respond Aktif</p>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">Katalog Terdaftar</span>
            <div className="p-2 bg-[#F2F2F2] dark:bg-zinc-800 text-[#800020] dark:text-red-400 rounded-lg">
              <ShoppingBag className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-black text-zinc-950 dark:text-white mt-2">{products.length} Varian Kain</p>
          <p className="text-xxs text-[#800020] font-semibold mt-1">{suppliers.length} Supplier Aktif</p>
        </div>
      </div>

      {/* --- TAB 1: OVERVIEW TAB --- */}
      {activeAdminTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inbox & Server Stats */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="font-display font-extrabold text-base text-zinc-950 dark:text-white flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-[#800020]" />
                Inbox Pertanyaan Pembeli Terkini (Buyer Enquiries)
              </h3>
              
              <div className="space-y-4 pt-2">
                {inquiries.map((inq) => (
                  <div 
                    key={inq.id}
                    className="p-4 rounded-xl border border-gray-100 dark:border-zinc-800/80 bg-[#F2F2F2]/20 dark:bg-zinc-950 text-xs text-left space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-[#800020]">{inq.id}</span>
                        <span className="text-zinc-400 mx-1.5">•</span>
                        <span className="font-semibold text-zinc-700 dark:text-zinc-300">{inq.buyer}</span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full font-bold border text-xxs ${inq.statusClass}`}>
                        {inq.status}
                      </span>
                    </div>

                    <div>
                      <p className="text-zinc-500">
                        Bahan: <strong className="text-zinc-800 dark:text-white">{inq.fabric}</strong> ({inq.type})
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-300 italic mt-1 bg-white dark:bg-zinc-900 p-2.5 rounded-lg border border-gray-100 dark:border-zinc-800">
                        "{inq.message}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xxs text-zinc-400">{inq.date}</span>
                      {inq.status !== "Sudah Dijawab" && (
                        <button
                          onClick={() => handleInquiryReply(inq.id)}
                          className="px-3.5 py-1.5 bg-[#800020] hover:bg-[#6b001a] text-white text-xxs font-bold rounded-lg shadow-sm cursor-pointer"
                        >
                          Kirim Balasan Template
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="font-display font-extrabold text-base text-zinc-950 dark:text-white">
                Panduan Operasional Administrator
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-600 dark:text-zinc-400">
                <div className="p-4 bg-[#F2F2F2]/30 dark:bg-zinc-950 rounded-xl space-y-1.5 border border-gray-100 dark:border-zinc-800">
                  <span className="font-bold text-[#800020] block">⚡ Penambahan Katalog</span>
                  <p className="text-xxs leading-relaxed">Pastikan harga sudah kompetitif dan foto produk merepresentasikan variasi warna asli kain.</p>
                </div>
                <div className="p-4 bg-[#F2F2F2]/30 dark:bg-zinc-950 rounded-xl space-y-1.5 border border-gray-100 dark:border-zinc-800">
                  <span className="font-bold text-[#800020] block">🏭 Verifikasi Supplier</span>
                  <p className="text-xxs leading-relaxed">Semua supplier yang ditambahkan otomatis diverifikasi agar dipercaya oleh mitra reseller dan garmen.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Reseller registrations & server info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="font-display font-extrabold text-sm text-zinc-950 dark:text-white uppercase tracking-wider pb-2 border-b border-gray-100 dark:border-zinc-800">
                Registrasi Kemitraan Pending
              </h3>

              {resellerRequests.length > 0 ? (
                <div className="space-y-4">
                  {resellerRequests.map((req, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-xl bg-[#F2F2F2]/40 dark:bg-zinc-950 border border-gray-200/50 dark:border-zinc-800 space-y-2.5"
                    >
                      <div className="text-left">
                        <h4 className="font-bold text-zinc-950 dark:text-white text-xs">{req.name}</h4>
                        <p className="text-xxs text-zinc-400">{req.city} • {req.phone}</p>
                      </div>

                      <button
                        onClick={() => handleApproveReseller(idx)}
                        className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xxs font-bold rounded-lg shadow-sm flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Setujui Kemitraan
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-zinc-400">
                  Semua pendaftaran kemitraan reseller telah selesai diverifikasi.
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-4 text-xs">
              <h4 className="font-bold text-zinc-900 dark:text-white uppercase tracking-wider text-sm">
                Status Server & Enclave
              </h4>
              <div className="space-y-2.5 text-zinc-500">
                <div className="flex justify-between">
                  <span>Versi CMS:</span>
                  <span className="font-mono text-zinc-700 dark:text-zinc-300 font-semibold">v4.2.1-prod</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Garmen Terhubung:</span>
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">54 Pabrik</span>
                </div>
                <div className="flex justify-between">
                  <span>Gateway Status:</span>
                  <span className="text-emerald-600 font-semibold">Aktif (100% Online)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 2: CATALOG MANAGEMENT TAB --- */}
      {activeAdminTab === 'catalog' && (
        <div className="space-y-8">
          
          {/* Add New Fabric Form Panel */}
          {showAddFabricForm && (
            <div className="bg-white dark:bg-zinc-900 border-2 border-[#800020]/20 rounded-2xl shadow-lg p-6 sm:p-8 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-800 mb-6">
                <div>
                  <h3 className="font-display font-extrabold text-lg text-zinc-950 dark:text-white flex items-center gap-2">
                    <ShoppingBag className="h-5.5 w-5.5 text-[#800020]" />
                    Form Registrasi Katalog Kain Baru
                  </h3>
                  <p className="text-xxs text-zinc-500 mt-1">Masukkan spesifikasi bahan untuk di-publish ke halaman marketplace.</p>
                </div>
                <button 
                  onClick={() => setShowAddFabricForm(false)}
                  className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                >
                  Batal / Sembunyikan
                </button>
              </div>

              <form onSubmit={handleAddFabricSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  {/* Left inputs */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Nama Kain *</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Katun Toyobo Premium Soft"
                        value={fabricName}
                        onChange={(e) => setFabricName(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Kategori *</label>
                        <select 
                          value={fabricCategory}
                          onChange={(e) => setFabricCategory(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white"
                        >
                          <option value="Katun">Katun</option>
                          <option value="Linen">Linen</option>
                          <option value="Rayon">Rayon</option>
                          <option value="Sutra">Sutra</option>
                          <option value="Fleece">Fleece</option>
                          <option value="Denim">Denim</option>
                          <option value="Drill">Drill</option>
                          <option value="Batik">Batik</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Supplier Produksi *</label>
                        <select 
                          value={fabricSupplier}
                          onChange={(e) => setFabricSupplier(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white"
                        >
                          {suppliers.map(s => (
                            <option key={s.id} value={s.name}>{s.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-1.5">
                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Harga (Rp/m) *</label>
                        <input 
                          type="number" 
                          placeholder="35000"
                          value={fabricPrice}
                          onChange={(e) => setFabricPrice(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Stok Awal (meter) *</label>
                        <input 
                          type="number" 
                          placeholder="500"
                          value={fabricStock}
                          onChange={(e) => setFabricStock(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                          required
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Min. Order (meter)</label>
                        <input 
                          type="number" 
                          placeholder="10"
                          value={fabricMinOrder}
                          onChange={(e) => setFabricMinOrder(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Right inputs */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Foto Kain (Preset Premium)</label>
                      <select
                        value={fabricImgIdx}
                        onChange={(e) => setFabricImgIdx(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white"
                      >
                        {FABRIC_IMAGE_PRESETS.map((preset, i) => (
                          <option key={i} value={i}>{preset.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Atau Link Foto Kustom (Opsional)</label>
                      <input 
                        type="url" 
                        placeholder="https://..."
                        value={customFabricImg}
                        onChange={(e) => setCustomFabricImg(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Deskripsi Bahan & Rekomendasi Penggunaan</label>
                      <textarea 
                        rows={3}
                        placeholder="Contoh: Serat kain rapat, menyerap keringat dengan baik, sangat cocok untuk kemeja casual, dress hijab, maupun seragam formal."
                        value={fabricDesc}
                        onChange={(e) => setFabricDesc(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white resize-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3 text-xs">
                  <button 
                    type="button"
                    onClick={() => setShowAddFabricForm(false)}
                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-white font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Batalkan
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 bg-[#800020] hover:bg-[#6b001a] text-white font-bold rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    Simpan & Daftarkan Kain
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Catalog Listing Table */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-800 gap-4 mb-4">
              <h3 className="font-display font-extrabold text-base text-zinc-950 dark:text-white flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#800020]" />
                Seluruh Daftar Katalog Produk Tekstil
              </h3>
              <button 
                onClick={() => setShowAddFabricForm(true)}
                className="px-3.5 py-1.5 bg-[#800020]/10 hover:bg-[#800020]/20 text-[#800020] dark:text-red-400 text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer transition-all"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Produk Baru
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-zinc-800 text-zinc-400 font-bold uppercase tracking-wider">
                    <th className="pb-3 font-semibold">Produk Kain</th>
                    <th className="pb-3 font-semibold">Kategori</th>
                    <th className="pb-3 font-semibold">Supplier</th>
                    <th className="pb-3 font-semibold">Harga / meter</th>
                    <th className="pb-3 font-semibold">Stok Saat Ini</th>
                    <th className="pb-3 font-semibold text-right">Aksi Moderasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-zinc-800/60">
                  {products.map((product) => (
                    <tr key={product.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/10">
                      <td className="py-4 flex items-center gap-3">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-12 h-12 rounded-lg object-cover border border-gray-200/50 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="text-xxs text-[#800020] font-bold block font-mono">{product.id}</span>
                          <span className="font-bold text-zinc-950 dark:text-white">{product.name}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="px-2.5 py-1 bg-red-50 dark:bg-red-950/20 text-[#800020] dark:text-red-400 rounded-full font-bold text-xxs">
                          {product.category}
                        </span>
                      </td>
                      <td className="py-4 text-zinc-500 dark:text-zinc-400 font-medium">
                        {product.supplierName}
                      </td>
                      <td className="py-4 font-semibold text-zinc-800 dark:text-zinc-200">
                        Rp {product.price.toLocaleString('id-ID')}
                      </td>
                      <td className="py-4">
                        <div className="space-y-1">
                          <span className="font-bold text-zinc-950 dark:text-white block">{product.stock} meter</span>
                          <span className="text-xxs text-zinc-400 block">Min Order: {product.minOrder || 5}m</span>
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleStockIncrease(product.id)}
                            className="px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-[#800020] dark:text-red-400 text-xxs font-extrabold rounded-lg transition-colors cursor-pointer"
                            title="Tambah stok (+10m)"
                          >
                            +10m
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg dark:bg-red-950/20 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                            title="Hapus Produk"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* --- TAB 3: SUPPLIER DATABASE TAB --- */}
      {activeAdminTab === 'suppliers' && (
        <div className="space-y-8">
          
          {/* Add New Supplier Form Panel */}
          {showAddSupForm && (
            <div className="bg-white dark:bg-zinc-900 border-2 border-zinc-900/20 dark:border-zinc-800 rounded-2xl shadow-lg p-6 sm:p-8 animate-fadeIn">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-800 mb-6">
                <div>
                  <h3 className="font-display font-extrabold text-lg text-zinc-950 dark:text-white flex items-center gap-2">
                    <Users className="h-5.5 w-5.5 text-[#800020]" />
                    Form Registrasi Supplier Baru
                  </h3>
                  <p className="text-xxs text-zinc-500 mt-1">Registrasikan pabrik atau konveksi tekstil ke sistem TextileHub.</p>
                </div>
                <button 
                  onClick={() => setShowAddSupForm(false)}
                  className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                >
                  Batal / Sembunyikan
                </button>
              </div>

              <form onSubmit={handleAddSupplierSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Nama Supplier / Pabrik *</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: PT Tenun Tekstil Nusantara"
                        value={supName}
                        onChange={(e) => setSupName(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Kota Lokasi *</label>
                        <select 
                          value={supCity}
                          onChange={(e) => setSupCity(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white"
                        >
                          <option value="Bandung">Bandung</option>
                          <option value="Solo">Solo</option>
                          <option value="Surabaya">Surabaya</option>
                          <option value="Jakarta">Jakarta</option>
                          <option value="Yogyakarta">Yogyakarta</option>
                          <option value="Pekalongan">Pekalongan</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Kontak WhatsApp *</label>
                        <input 
                          type="text" 
                          placeholder="Contoh: 0812-3456-7890"
                          value={supContact}
                          onChange={(e) => setSupContact(e.target.value)}
                          className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Spesialisasi Bahan (Pisahkan dengan Koma)</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Tenun, Batik, Printing Digital, Rajut Kaos"
                        value={supSpecialties}
                        onChange={(e) => setSupSpecialties(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Foto/Logo Preset Supplier</label>
                      <select
                        value={supImgIdx}
                        onChange={(e) => setSupImgIdx(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white"
                      >
                        {SUPPLIER_IMAGE_PRESETS.map((preset, i) => (
                          <option key={i} value={i}>{preset.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Atau Link Logo Kustom (Opsional)</label>
                      <input 
                        type="url" 
                        placeholder="https://..."
                        value={customSupImg}
                        onChange={(e) => setCustomSupImg(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 focus:ring-1 focus:ring-[#800020] focus:outline-none dark:text-white"
                      />
                    </div>

                    <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 rounded-xl flex items-start gap-2 text-xxs text-amber-800 dark:text-amber-300 leading-relaxed">
                      <AlertCircle className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <p>Semua supplier yang didaftarkan melalui Panel Admin TextileHub akan secara otomatis mendapatkan badge <strong>Verified Partner</strong> secara langsung untuk membangun kepercayaan pembeli.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3 text-xs">
                  <button 
                    type="button"
                    onClick={() => setShowAddSupForm(false)}
                    className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-white font-bold rounded-xl transition-all cursor-pointer"
                  >
                    Batalkan
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2.5 bg-[#800020] hover:bg-[#6b001a] text-white font-bold rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    Daftarkan Supplier
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Suppliers list grid in Admin */}
          <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 dark:border-zinc-800 gap-4 mb-6">
              <h3 className="font-display font-extrabold text-base text-zinc-950 dark:text-white flex items-center gap-2">
                <Users className="h-5 w-5 text-[#800020]" />
                Kelola Database Supplier Terdaftar
              </h3>
              <button 
                onClick={() => setShowAddSupForm(true)}
                className="px-3.5 py-1.5 bg-[#800020]/10 hover:bg-[#800020]/20 text-[#800020] dark:text-red-400 text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer transition-all"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah Supplier Baru
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {suppliers.map((supplier) => (
                <div 
                  key={supplier.id}
                  className="p-5 rounded-2xl border border-gray-100 dark:border-zinc-850 bg-white dark:bg-zinc-900/50 hover:shadow-md transition-all flex items-start justify-between gap-4 text-xs"
                >
                  <div className="flex items-start gap-3.5">
                    <img 
                      src={supplier.image} 
                      alt={supplier.name} 
                      className="w-14 h-14 rounded-xl object-cover border border-gray-100 dark:border-zinc-800 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-zinc-950 dark:text-white">{supplier.name}</span>
                        {supplier.isVerified && (
                          <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/25 text-emerald-700 dark:text-emerald-400 text-xxs font-bold rounded-md border border-emerald-100 dark:border-emerald-900">
                            Verified Partner
                          </span>
                        )}
                      </div>

                      <div className="space-y-1 text-zinc-500 dark:text-zinc-400">
                        <p className="flex items-center gap-1.5 font-medium">
                          <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                          {supplier.city}
                        </p>
                        <p className="flex items-center gap-1.5 font-medium">
                          <Phone className="h-3.5 w-3.5 text-zinc-400" />
                          {supplier.contact}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {supplier.specialty.map((spec, i) => (
                          <span key={i} className="px-2 py-0.5 bg-[#F2F2F2] dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded text-xxs">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDeleteSupplier(supplier.id)}
                    className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl transition-all cursor-pointer"
                    title="Hapus Supplier"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
