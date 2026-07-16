import React, { useState } from 'react';
import { 
  User, Package, Award, Sparkles, Phone, Mail, 
  MapPin, Copy, Check, Download, ExternalLink, ArrowRight, ShieldCheck,
  ShoppingBag, Gift, CreditCard, ChevronRight, CheckCircle2
} from 'lucide-react';

interface UserDashboardViewProps {
  onNavigateToTab: (tab: any) => void;
  userEmail?: string;
}

export default function UserDashboardView({ onNavigateToTab, userEmail = "wawasallsabillaa@gmail.com" }: UserDashboardViewProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [showUpgradeSuccess, setShowUpgradeSuccess] = useState(false);

  // Initialize dashboard mode from localStorage: defaults to 'retail' so general shoppers are NOT confused
  const [dashboardMode, setDashboardMode] = useState<'retail' | 'reseller'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`dashboard_mode_${userEmail}`);
      return (saved as 'retail' | 'reseller') || 'retail';
    }
    return 'retail';
  });

  const handleModeChange = (mode: 'retail' | 'reseller') => {
    setDashboardMode(mode);
    localStorage.setItem(`dashboard_mode_${userEmail}`, mode);
  };

  const handleUpgradeToReseller = () => {
    setShowUpgradeSuccess(true);
    setTimeout(() => {
      setShowUpgradeSuccess(false);
      handleModeChange('reseller');
    }, 2000);
  };
  
  // Dynamically set user name and initial letter based on email
  const isWawa = userEmail.toLowerCase() === "wawasallsabillaa@gmail.com";
  const userName = isWawa ? "Wawa Salsabilla" : userEmail.split('@')[0].split(/[._-]/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  const userInitial = userName.charAt(0).toUpperCase();
  
  const handleCopyReferral = () => {
    navigator.clipboard.writeText(`https://textilehub.co.id/ref?id=${isWawa ? 'wawa2026' : 'member2026'}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const orders = [
    {
      id: "TH-90218",
      date: "30 Juni 2026",
      fabric: "Linen Premium (Maroon #800020 Senada)",
      qty: "15 Meter",
      total: "Rp 1.125.000",
      status: "Sedang Dikirim",
      color: "border-amber-500 text-amber-600 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800",
      supplier: "CV Textile Bandung Raya"
    },
    {
      id: "TH-89031",
      date: "12 Juni 2026",
      fabric: "Katun Combed 30s Soft",
      qty: "120 Meter (2 Gulung)",
      total: "Rp 4.200.000",
      status: "Selesai",
      color: "border-emerald-500 text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:border-emerald-800",
      supplier: "PT Sinar Indah Garmen"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn text-left">
      
      {/* Dynamic Modal Notification on Upgrade */}
      {showUpgradeSuccess && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-sm w-full text-center border border-gray-100 dark:border-zinc-800 shadow-2xl animate-scaleUp">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-4">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display font-extrabold text-lg text-zinc-900 dark:text-white mb-1">
              Kemitraan Diaktifkan!
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Selamat! Profil akun Loomitex Anda berhasil di-upgrade ke Mitra Reseller secara gratis. Selamat menikmati harga grosir langsung dari produsen kain nasional!
            </p>
          </div>
        </div>
      )}

      {/* Elegant Account Type Mode Switcher Tab */}
      <div className="mb-6 flex justify-center p-4 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800/80 rounded-2xl shadow-sm">
        <div className="flex bg-gray-100 dark:bg-zinc-950 p-1 rounded-xl border border-gray-200/50 dark:border-zinc-800/60 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => handleModeChange('retail')}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              dashboardMode === 'retail'
                ? 'bg-white dark:bg-zinc-800 text-[#800020] dark:text-red-400 shadow-sm font-extrabold'
                : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Pembeli Retail
          </button>
          <button
            onClick={() => handleModeChange('reseller')}
            className={`flex-1 sm:flex-none px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              dashboardMode === 'reseller'
                ? 'bg-white dark:bg-zinc-800 text-[#800020] dark:text-red-400 shadow-sm font-extrabold'
                : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            Mitra Reseller
          </button>
        </div>
      </div>

      {/* --- RENDER 1: RETAIL CUSTOMER DASHBOARD (For standard buyers to prevent confusion) --- */}
      {dashboardMode === 'retail' ? (
        <div className="space-y-8">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-zinc-700/30 shadow-lg">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,#ffffff10_0%,transparent_100%)]"></div>
            <div className="relative z-10 max-w-3xl space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
                Halo, {userName}!
              </h1>
              <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl font-medium">
                Selamat datang di panel belanja pribadi Anda. Di sini Anda dapat melacak status pembelian eceran, mengelola alamat pengiriman, dan mengumpulkan poin rewards belanja harian.
              </p>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Side: Profile & Rewards */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#F2F2F2] dark:bg-zinc-800 flex items-center justify-center text-[#800020] dark:text-red-400 border-2 border-gray-100 dark:border-zinc-800 font-bold text-xl shadow-inner">
                    {userInitial}
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 dark:text-white text-lg">{userName}</h3>
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Pembeli Terverifikasi
                    </span>
                  </div>
                </div>

                <div className="h-px bg-gray-100 dark:bg-zinc-800"></div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-center gap-2.5 text-zinc-600 dark:text-zinc-300 font-medium">
                    <Mail className="h-4 w-4 text-[#800020] dark:text-red-400" />
                    <span>{userEmail}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-600 dark:text-zinc-300 font-medium">
                    <Phone className="h-4 w-4 text-[#800020] dark:text-red-400" />
                    <span>+62 812-4091-8831</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-600 dark:text-zinc-300 font-medium">
                    <MapPin className="h-4 w-4 text-[#800020] dark:text-red-400" />
                    <span>Bandung, Jawa Barat</span>
                  </div>
                </div>

                {/* Default Shipping Address Box */}
                <div className="bg-gray-50 dark:bg-zinc-800/40 p-4 rounded-xl border border-gray-200/40 dark:border-zinc-800/50">
                  <span className="block text-xxs font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider mb-1.5">
                    📍 Alamat Utama Pengiriman
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                    {isWawa ? 'Jl. Pasir Kaliki No. 125, Bandung, Jawa Barat' : 'Belum diatur. Alamat pengiriman akan tersimpan otomatis saat Anda pertama kali mengonfirmasi pemesanan.'}
                  </p>
                </div>
              </div>

            </div>

            {/* Right Side: Order tracking & Upgrade option */}
            <div className="lg:col-span-8 space-y-6">
              


              {/* Shopper indicators Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">
                    Total Volume Belanja
                  </span>
                  <p className="text-2xl font-black text-zinc-950 dark:text-white mt-1">
                    135 Meter
                  </p>
                  <span className="text-xxs text-zinc-500 mt-1 block">
                    Dipercaya oleh mitra jahit
                  </span>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">
                    Total Pengeluaran
                  </span>
                  <p className="text-2xl font-black text-zinc-950 dark:text-white mt-1">
                    Rp 5.325.000
                  </p>
                  <span className="text-xxs text-emerald-600 font-semibold mt-1 block">
                    ✓ Transaksi Aman
                  </span>
                </div>

                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">
                    Voucher Ongkir Aktif
                  </span>
                  <p className="text-2xl font-black text-zinc-950 dark:text-white mt-1">
                    2 Kupon
                  </p>
                  <span className="text-xxs text-blue-600 dark:text-blue-400 font-semibold mt-1 block">
                    Gunakan saat Checkout kain
                  </span>
                </div>
              </div>

              {/* Purchase History */}
              <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-zinc-800">
                  <h3 className="font-display font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                    <Package className="h-5 w-5 text-[#800020] dark:text-red-400" />
                    Lacak Status Pembelian Bahan Kain Anda
                  </h3>
                  <button
                    onClick={() => onNavigateToTab('marketplace')}
                    className="text-xs text-[#800020] dark:text-red-400 font-bold hover:underline cursor-pointer"
                  >
                    Beli Kain Baru
                  </button>
                </div>

                <div className="space-y-4">
                  {orders.map((order) => (
                    <div 
                      key={order.id}
                      className="p-4 rounded-xl border border-gray-100 dark:border-zinc-800 bg-[#F2F2F2]/20 hover:border-[#800020]/20 dark:hover:border-zinc-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#800020] dark:text-red-400">{order.id}</span>
                          <span className="text-xxs text-zinc-400">• {order.date}</span>
                        </div>
                        <h4 className="text-sm font-extrabold text-zinc-900 dark:text-white">
                          {order.fabric}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Supplier: <span className="font-medium text-zinc-600 dark:text-zinc-300">{order.supplier}</span>
                        </p>
                        <div className="flex gap-4 text-xs text-zinc-500 pt-1">
                          <span>Kuantitas: <strong className="text-zinc-800 dark:text-zinc-200">{order.qty}</strong></span>
                          <span>Total: <strong className="text-zinc-800 dark:text-zinc-200">{order.total}</strong></span>
                        </div>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-xxs font-bold border ${order.color} shrink-0`}>
                        ● {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* --- RENDER 2: THE DETAILED MITRA RESELLER BUSINESS DASHBOARD --- */
        <div className="space-y-8">
          {/* Welcome Banner */}
          <div className="bg-[#800020] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-red-950/20 shadow-lg">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,#ffffff10_0%,transparent_100%)]"></div>
            <div className="relative z-10 max-w-3xl space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
                Halo, {userName}!
              </h1>
              <p className="text-sm text-white/80 leading-relaxed max-w-2xl">
                Selamat datang kembali di panel akun Anda. Semua tools kemitraan, tracking pesanan kain, dan bimbingan bento-box marketing reseller sudah siap diakses.
              </p>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Side: Profile Summary Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#F2F2F2] dark:bg-zinc-800 flex items-center justify-center text-[#800020] dark:text-red-400 border-2 border-[#800020]/20 font-bold text-xl shadow-inner">
                    {userInitial}
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 dark:text-white text-lg">{userName}</h3>
                    <span className="text-xs text-[#800020] dark:text-red-400 font-bold flex items-center gap-1 mt-0.5">
                      <Award className="h-3.5 w-3.5 fill-current" />
                      Mitra Reseller Gold
                    </span>
                  </div>
                </div>

                <div className="h-px bg-gray-100 dark:bg-zinc-800"></div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-center gap-2.5 text-zinc-600 dark:text-zinc-300">
                    <Mail className="h-4 w-4 text-[#800020] dark:text-red-400" />
                    <span>{userEmail}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-600 dark:text-zinc-300">
                    <Phone className="h-4 w-4 text-[#800020] dark:text-red-400" />
                    <span>+62 812-4091-8831</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-zinc-600 dark:text-zinc-300">
                    <MapPin className="h-4 w-4 text-[#800020] dark:text-red-400" />
                    <span>Bandung, Jawa Barat</span>
                  </div>
                </div>

                <div className="bg-[#F2F2F2] dark:bg-zinc-800/50 p-4 rounded-xl border border-gray-200/50 dark:border-zinc-700/50 text-left">
                  <span className="block text-xxs font-bold text-zinc-400 uppercase tracking-wider mb-1">
                    Grup Bimbingan WhatsApp
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed mb-3 font-medium">
                    Sudah masuk grup bimbingan VIP untuk tips pemasaran tekstil terupdate?
                  </p>
                  <a
                    href="https://wa.me/#"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#800020] dark:text-red-400 hover:underline"
                  >
                    Hubungi Mentor Bisnis
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Marketing Kit Panel */}
              <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4">
                <h4 className="font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 text-sm uppercase tracking-wider">
                  <Download className="h-4 w-4 text-[#800020] dark:text-red-400" />
                  Reseller Marketing Kit
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Unduh foto kain tanpa watermark, video handfeel kain, dan template copywriting iklan siap pakai.
                </p>
                <div className="flex flex-col gap-2">
                  <button className="flex items-center justify-between p-3 rounded-xl bg-[#F2F2F2] dark:bg-zinc-800 hover:bg-[#E2E2E2] dark:hover:bg-zinc-700/50 transition-all text-xs font-bold text-zinc-800 dark:text-zinc-200 cursor-pointer text-left border border-transparent dark:border-zinc-800">
                    <span>Foto Kain HD Katalog</span>
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                  </button>
                  <button className="flex items-center justify-between p-3 rounded-xl bg-[#F2F2F2] dark:bg-zinc-800 hover:bg-[#E2E2E2] dark:hover:bg-zinc-700/50 transition-all text-xs font-bold text-zinc-800 dark:text-zinc-200 cursor-pointer text-left border border-transparent dark:border-zinc-800">
                    <span>Template Copywriting WA/IG</span>
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-400" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Side: Stats & Purchase History */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Key Indicators Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Stat Card 1 */}
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">
                    Total Komisi Pencairan
                  </span>
                  <p className="text-2xl font-black text-zinc-950 dark:text-white mt-1">
                    Rp 1.450.000
                  </p>
                  <span className="text-xxs font-semibold text-emerald-600 mt-1 block">
                    ✓ Rp 450k Siap Di-claim
                  </span>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">
                    Belanja Kain Kemitraan
                  </span>
                  <p className="text-2xl font-black text-zinc-950 dark:text-white mt-1">
                    135 Meter
                  </p>
                  <span className="text-xxs text-zinc-500 mt-1 block">
                    Setara Rp 5.325.000
                  </span>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-5 rounded-2xl shadow-sm text-left">
                  <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">
                    Reseller Referral
                  </span>
                  <p className="text-2xl font-black text-zinc-950 dark:text-white mt-1">
                    18 Orang
                  </p>
                  <span className="text-xxs text-emerald-600 font-bold mt-1 block">
                    +3 Anggota Minggu Ini
                  </span>
                </div>
              </div>

              {/* Referral Link & Code sharing */}
              <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4 text-left">
                <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                  Bagikan Kode Referral & Dapatkan Cashback 2.5%
                </h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value="https://textilehub.co.id/ref?id=wawa2026"
                    className="flex-1 bg-[#F2F2F2] dark:bg-zinc-800 border border-gray-200/60 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-600 dark:text-zinc-300 focus:outline-none"
                  />
                  <button
                    onClick={handleCopyReferral}
                    className="px-5 py-2.5 bg-[#800020] hover:bg-[#6b001a] text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-4 w-4" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Salin Link
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Purchase History */}
              <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-sm p-6 space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-zinc-800">
                  <h3 className="font-display font-extrabold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                    <Package className="h-5 w-5 text-[#800020] dark:text-red-400" />
                    Lacak Status Pembelian Bahan Kain
                  </h3>
                  <button
                    onClick={() => onNavigateToTab('marketplace')}
                    className="text-xs text-[#800020] dark:text-red-400 font-bold hover:underline cursor-pointer"
                  >
                    Beli Kain Baru
                  </button>
                </div>

                <div className="space-y-4">
                  {orders.map((order) => (
                    <div 
                      key={order.id}
                      className="p-4 rounded-xl border border-gray-100 dark:border-zinc-800 bg-[#F2F2F2]/20 hover:border-[#800020]/20 dark:hover:border-zinc-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#800020] dark:text-red-400">{order.id}</span>
                          <span className="text-xxs text-zinc-400">• {order.date}</span>
                        </div>
                        <h4 className="text-sm font-extrabold text-zinc-900 dark:text-white">
                          {order.fabric}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Supplier: <span className="font-medium text-zinc-600 dark:text-zinc-300">{order.supplier}</span>
                        </p>
                        <div className="flex gap-4 text-xs text-zinc-500 pt-1">
                          <span>Kuantitas: <strong className="text-zinc-800 dark:text-zinc-200">{order.qty}</strong></span>
                          <span>Total: <strong className="text-zinc-800 dark:text-zinc-200">{order.total}</strong></span>
                        </div>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-xxs font-bold border ${order.color} shrink-0`}>
                        ● {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
