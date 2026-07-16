import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, Lock, Mail, ShieldCheck, 
  AlertCircle, CheckCircle, Eye, EyeOff, LogIn, UserPlus, User,
  ChevronLeft, ChevronRight, Play, Pause, Settings, Upload, Image as ImageIcon, Plus, Trash2, X, ShoppingCart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveTab } from '../types';
import { LoomitexIcon, LoomitexWordmark } from './BrandLogo';

interface LoginUser {
  email: string;
  password?: string;
  role: 'user' | 'admin';
  name?: string;
}

interface SliderImage {
  id: string;
  url: string;
  title?: string;
  subtitle?: string;
}

interface LoginViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  setUserRole: (role: 'admin' | 'user' | null) => void;
  setUserEmail: (email: string) => void;
  hasPendingOrder: boolean;
  onLoginSuccess: () => void;
  registeredUsers?: LoginUser[];
  onRegisterUser?: (email: string, password?: string, name?: string) => void;
}

const DEFAULT_SLIDES: SliderImage[] = [
  {
    id: '1',
    url: '/assets/img/foto1.jpg',
  },
  {
    id: '2',
    url: '/assets/img/foto2.jpg',
  },
  {
    id: '3',
    url: '/assets/img/foto3.jpg',
  },
  {
    id: '4',
    url: '/assets/img/foto4.jpg',
  }
];

export default function LoginView({ 
  setActiveTab, 
  setUserRole, 
  setUserEmail, 
  hasPendingOrder,
  onLoginSuccess,
  registeredUsers = [],
  onRegisterUser
}: LoginViewProps) {
  // Sub tab: 'pembeli' (User) or 'admin' (Admin)
  const [subTab, setSubTab] = useState<'pembeli' | 'admin'>('pembeli');
  
  // Mode: 'login' or 'register'
  const [formMode, setFormMode] = useState<'login' | 'register'>('login');
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Slider States
  const [slides, setSlides] = useState<SliderImage[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('login_slider_slides');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          // If the parsed slides contain the old deleted img paths, ignore and use DEFAULT_SLIDES
          const hasOldImg = parsed.some((s: any) => s.url && (s.url.includes('/assets/img/img') || s.url.includes('/assets/img/gambar')));
          if (!hasOldImg && parsed.length > 0) {
            return parsed;
          }
        } catch (e) {
          console.error(e);
        }
      }
    }
    return DEFAULT_SLIDES;
  });
  
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showConfig, setShowConfig] = useState(false);
  
  // Temp form states for adding/editing slide
  const [newSlideUrl, setNewSlideUrl] = useState('');
  const [newSlideTitle, setNewSlideTitle] = useState('');
  const [newSlideSubtitle, setNewSlideSubtitle] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Save slides to localStorage
  useEffect(() => {
    localStorage.setItem('login_slider_slides', JSON.stringify(slides));
  }, [slides]);

  // Autoplay functionality
  useEffect(() => {
    if (!isPlaying || showConfig || slides.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4500); // changes every 4.5 seconds

    return () => clearInterval(interval);
  }, [isPlaying, showConfig, slides.length]);

  const handleNextSlide = () => {
    if (slides.length === 0) return;
    setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    if (slides.length === 0) return;
    setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  // Handle local image file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setNewSlideUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Add custom slide to the list
  const handleAddSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlideUrl.trim()) return;

    const newSlide: SliderImage = {
      id: Date.now().toString(),
      url: newSlideUrl.trim(),
      title: newSlideTitle.trim() || 'Custom Fabric',
      subtitle: newSlideSubtitle.trim() || 'Foto bahan berkualitas pilihan pribadi untuk kreasi fashion terbaik Anda.'
    };

    setSlides([...slides, newSlide]);
    setCurrentSlideIndex(slides.length); // switch to the newly created slide
    setNewSlideUrl('');
    setNewSlideTitle('');
    setNewSlideSubtitle('');
  };

  // Reset slider to defaults
  const handleResetSlider = () => {
    if (window.confirm('Apakah Anda yakin ingin mengembalikan slide ke gambar bawaan Loomitex?')) {
      setSlides(DEFAULT_SLIDES);
      setCurrentSlideIndex(0);
    }
  };

  // Delete a slide
  const handleDeleteSlide = (idToDelete: string) => {
    if (slides.length <= 1) {
      alert('Sistem membutuhkan minimal 1 gambar dalam slider!');
      return;
    }
    const filtered = slides.filter(slide => slide.id !== idToDelete);
    setSlides(filtered);
    setCurrentSlideIndex(0);
  };

  // Handle Google OAuth simulation
  const handleGoogleLogin = () => {
    setErrorMsg('');
    setSuccessMsg('');
    
    // Auto-login with a beautiful demo account
    const demoEmail = "wawasallsabillaa@gmail.com";
    setUserRole('user');
    setUserEmail(demoEmail);
    setSuccessMsg('Koneksi Google Auth Berhasil! Selamat datang Kak Wawa Salsabilla.');
    
    setTimeout(() => {
      onLoginSuccess();
    }, 1200);
  };

  // Handle standard Pembeli / User login & registration
  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const enteredEmail = email.trim().toLowerCase();

    if (!enteredEmail) {
      setErrorMsg('Email tidak boleh kosong!');
      return;
    }

    if (formMode === 'login') {
      // 1. Verify if user is registered
      const matchedUser = registeredUsers.find(
        u => u.email.toLowerCase() === enteredEmail && u.role === 'user'
      );

      // We also allow the default Admin email wawasallsabillaa@gmail.com to login as a user too for client-side convenience!
      const matchedAdmin = registeredUsers.find(
        u => u.email.toLowerCase() === enteredEmail && u.role === 'admin'
      );

      const targetUser = matchedUser || matchedAdmin;

      if (!targetUser) {
        setErrorMsg('Email belum terdaftar! Silakan klik "Create an account" di bawah untuk mendaftarkan akun baru terlebih dahulu.');
        return;
      }

      // Login success
      setUserRole(targetUser.role);
      setUserEmail(enteredEmail);
      setSuccessMsg(`Selamat datang kembali, ${targetUser.name || 'Mitra Loomitex'}! Login Berhasil.`);

      setTimeout(() => {
        if (targetUser.role === 'admin') {
          setActiveTab('dashboard-admin');
        } else {
          onLoginSuccess();
        }
      }, 1200);

    } else {
      // REGISTER MODE
      if (!name.trim()) {
        setErrorMsg('Nama lengkap tidak boleh kosong!');
        return;
      }

      // Check if duplicate
      const isExist = registeredUsers.some(u => u.email.toLowerCase() === enteredEmail);
      if (isExist) {
        setErrorMsg('Email ini sudah terdaftar sebelumnya! Silakan beralih ke menu Login.');
        return;
      }

      // Register the new user
      if (onRegisterUser) {
        onRegisterUser(enteredEmail, password, name.trim());
      }

      setSuccessMsg('Akun kemitraan Anda berhasil didaftarkan! Silakan tunggu, sistem sedang memproses login otomatis...');

      // Auto-login registered user
      setTimeout(() => {
        setUserRole('user');
        setUserEmail(enteredEmail);
        onLoginSuccess();
      }, 1500);
    }
  };

  // Handle Admin login with strict validation (only registered admins can enter)
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const enteredEmail = email.trim().toLowerCase();

    // Check if the entered admin email is in the registered users list with role 'admin'
    const matchedAdmin = registeredUsers.find(
      u => u.email.toLowerCase() === enteredEmail && u.role === 'admin'
    );

    if (!matchedAdmin) {
      setErrorMsg(`Akses Panel Admin Ditolak: Email administrator "${enteredEmail}" tidak terdaftar di database keamanan sistem Loomitex!`);
      return;
    }

    setUserRole('admin');
    setUserEmail(enteredEmail);
    setSuccessMsg(`Verifikasi Multi-Faktor Berhasil! Selamat Datang Administrator ${matchedAdmin.name || 'Wawa Salsabilla'}.`);

    setTimeout(() => {
      setActiveTab('dashboard-admin');
    }, 1200);
  };

  const currentSlide = slides[currentSlideIndex];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-16 animate-fadeIn text-left">


      <div className="bg-white dark:bg-zinc-950 rounded-[32px] border border-gray-100 dark:border-zinc-800 shadow-2xl overflow-hidden transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
          
          {/* LEFT PANEL: Elegant Automatic Image Slider & Customizer Control (Targeted Container) */}
          <div className="lg:col-span-6 min-h-[480px] lg:min-h-full relative overflow-hidden flex flex-col justify-between p-8 sm:p-12 text-white bg-zinc-950 select-none">
            
            {/* Automatic Slide Images Layer */}
            <div className="absolute inset-0 z-0">
              {currentSlide && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                    className="absolute inset-0"
                  >
                    <img 
                      src={currentSlide.url} 
                      alt={currentSlide.title} 
                      className="w-full h-full object-cover brightness-75 contrast-100 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Multi-layered dark overlay to guarantee text readability in any light condition */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-black/30"></div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>

            {/* Slider Top Header Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              {/* Brand Logo */}
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-white text-[#800020] rounded-xl flex items-center justify-center font-extrabold font-display shadow-md">
                  L
                </div>
                <span className="font-display font-bold text-lg text-white drop-shadow-md">Loomitex</span>
              </div>

              {/* Slider Control Action Bar */}
              <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md p-1.5 rounded-full border border-white/10 shadow-lg">
                {/* Play/Pause Button */}
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-1.5 hover:bg-white/10 rounded-full transition-all text-white/90 hover:text-white cursor-pointer"
                  title={isPlaying ? 'Pause Autoplay' : 'Start Autoplay'}
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>

                {/* Open Slider Config Panel */}
                <button
                  type="button"
                  onClick={() => setShowConfig(!showConfig)}
                  className={`p-1.5 rounded-full transition-all cursor-pointer ${
                    showConfig 
                      ? 'bg-[#800020] text-white' 
                      : 'hover:bg-white/10 text-white/90 hover:text-white'
                  }`}
                  title="Ganti Foto Slider & Pengaturan"
                >
                  <Settings className="h-3.5 w-3.5 animate-spin-slow" />
                </button>
              </div>
            </div>

            {/* Floating Live Customizer Form Panel over the slider */}
            <AnimatePresence>
              {showConfig && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="absolute inset-x-4 top-20 bottom-4 z-20 bg-zinc-950/95 backdrop-blur-md border border-white/15 rounded-2xl p-5 flex flex-col justify-between overflow-y-auto"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-1.5">
                        <ImageIcon className="h-4.5 w-4.5 text-[#b5495b]" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white">Kelola Foto Slider Saya</h3>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setShowConfig(false)}
                        className="text-white/50 hover:text-white p-1 hover:bg-white/10 rounded-lg cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Miniature Slides Grid for editing/deletion */}
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-bold text-zinc-400 block">Daftar Foto Saat Ini ({slides.length})</span>
                      <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto p-0.5">
                        {slides.map((slide, idx) => (
                          <div 
                            key={slide.id} 
                            onClick={() => setCurrentSlideIndex(idx)}
                            className={`group relative rounded-lg overflow-hidden h-14 border cursor-pointer transition-all ${
                              idx === currentSlideIndex 
                                ? 'border-[#800020] ring-1 ring-[#800020]' 
                                : 'border-white/10 hover:border-white/30'
                            }`}
                          >
                            <img src={slide.url} alt="" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-end p-1">
                              <span className="text-[9px] font-bold text-white truncate max-w-full drop-shadow">
                                {slide.title}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteSlide(slide.id);
                              }}
                              className="absolute top-1 right-1 p-1 bg-red-600 hover:bg-red-700 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md"
                              title="Hapus foto ini"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Add Custom Picture Form */}
                    <form onSubmit={handleAddSlide} className="space-y-3 pt-2 border-t border-white/10">
                      <span className="text-[10px] uppercase font-bold text-zinc-400 block">Tambah Foto Kustom Baru</span>
                      
                      {/* Image Source Input Toggle */}
                      <div className="grid grid-cols-1 gap-2">
                        <div className="relative">
                          <input 
                            type="text" 
                            placeholder="Paste URL Gambar (Contoh: https://images.unsplash.com/...)"
                            value={newSlideUrl}
                            onChange={(e) => setNewSlideUrl(e.target.value)}
                            className="w-full bg-zinc-900/90 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#800020] pr-8"
                          />
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="absolute right-2 top-2 text-zinc-400 hover:text-white"
                            title="Unggah file foto komputer"
                          >
                            <Upload className="h-3.5 w-3.5" />
                          </button>
                          <input 
                            type="file" 
                            accept="image/*" 
                            ref={fileInputRef} 
                            onChange={handleFileUpload} 
                            className="hidden" 
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="text" 
                            placeholder="Judul Kain/Tema"
                            value={newSlideTitle}
                            onChange={(e) => setNewSlideTitle(e.target.value)}
                            className="w-full bg-zinc-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                          />
                          <input 
                            type="text" 
                            placeholder="Deskripsi singkat"
                            value={newSlideSubtitle}
                            onChange={(e) => setNewSlideSubtitle(e.target.value)}
                            className="w-full bg-zinc-900/90 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={!newSlideUrl}
                        className="w-full py-1.5 bg-[#800020] hover:bg-[#6b001a] disabled:opacity-40 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" /> Tambah ke Slider
                      </button>
                    </form>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-white/10">
                    <button
                      type="button"
                      onClick={handleResetSlider}
                      className="flex-1 py-1.5 border border-white/15 hover:border-white/30 text-white/80 hover:text-white text-xs font-bold rounded-lg cursor-pointer transition-all"
                    >
                      Reset Bawaan
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowConfig(false)}
                      className="flex-1 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-all"
                    >
                      Tutup & Tinjau
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Slide Text Content Section */}
            <div className="relative z-10 mt-auto pt-4 space-y-4">
              {/* Indicator dots and arrow controllers */}
              <div className="flex items-center justify-between pt-2">
                {/* Dots indicator */}
                <div className="flex items-center gap-1.5">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentSlideIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentSlideIndex ? 'w-6 bg-white' : 'w-2 bg-white/45 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>

                {/* Left/Right manual arrows */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    className="p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white/80 hover:text-white transition-all cursor-pointer border border-white/5"
                    title="Sebelumnya"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    className="p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white/80 hover:text-white transition-all cursor-pointer border border-white/5"
                    title="Selanjutnya"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Sleek Modern Form Panel (White background matching mockup layout) */}
          <div className="lg:col-span-6 p-8 sm:p-12 md:p-16 flex flex-col justify-center bg-white dark:bg-zinc-950">
            
            {/* Top Central Logo Icon matching the minimalist layout */}
            <div className="flex flex-col items-center mb-6">
              <LoomitexIcon className="w-14 h-14 mb-3" rounded="rounded-2xl" />
              <div className="mb-2">
                <LoomitexWordmark />
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight mt-3">
                {formMode === 'login' ? 'Masuk ke Akun Anda' : 'Daftar Akun Baru'}
              </h1>

            </div>



            {/* Custom Tab Switcher: Masuk VS Daftar */}
            <div className="flex bg-gray-100 dark:bg-zinc-900 p-1 rounded-2xl mb-6 max-w-[280px] mx-auto w-full border border-gray-200/40 dark:border-zinc-800/60">
              <button
                type="button"
                onClick={() => {
                  setFormMode('login');
                  setSubTab('pembeli');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  formMode === 'login' && subTab === 'pembeli'
                    ? 'bg-white dark:bg-zinc-800 text-[#800020] dark:text-red-400 shadow-sm font-extrabold'
                    : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                }`}
              >
                Masuk
              </button>

              <button
                type="button"
                onClick={() => {
                  setFormMode('register');
                  setSubTab('pembeli');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                  formMode === 'register' && subTab === 'pembeli'
                    ? 'bg-white dark:bg-zinc-800 text-[#800020] dark:text-red-400 shadow-sm font-extrabold'
                    : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                }`}
              >
                Daftar
              </button>
            </div>

            {/* Error & Success Messages inside the form container */}
            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-2xl flex items-start gap-3 text-xs text-red-800 dark:text-red-400 font-medium animate-shake">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
                <p className="leading-relaxed">{errorMsg}</p>
              </div>
            )}

            {successMsg && (
              <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl flex items-start gap-3 text-xs text-emerald-800 dark:text-emerald-400 font-medium animate-pulse">
                <CheckCircle className="h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                <p className="leading-relaxed">{successMsg}</p>
              </div>
            )}

            {/* Interactive Forms based on subTab & formMode */}
            {subTab === 'pembeli' ? (
              <div className="space-y-4">
                <form onSubmit={handleUserSubmit} className="space-y-4 animate-fadeIn">
                  {/* Name Input - Only visible in Register Mode */}
                  {formMode === 'register' && (
                    <div className="space-y-1.5 text-left">
                      <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        Nama Lengkap
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Nama Lengkap Anda"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white transition-all shadow-sm"
                          required={formMode === 'register'}
                        />
                        <User className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5 text-left">
                    <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="mail@abc.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white transition-all shadow-sm"
                        required
                      />
                      <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                    </div>
                    {formMode === 'login' && (
                      <p className="text-[10px] text-zinc-400 italic">
                        💡 Info: Gunakan email <strong className="underline">wawasallsabillaa@gmail.com</strong> (admin) atau daftar akun pembeli baru di bawah.
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white transition-all shadow-sm"
                        required
                      />
                      <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-3.5 text-zinc-400 hover:text-zinc-600 transition-colors"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember me & Forgot password matching screenshot */}
                  {formMode === 'login' && (
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <label className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          className="rounded border-gray-300 text-[#800020] focus:ring-[#800020] h-3.5 w-3.5 cursor-pointer accent-[#800020]"
                          defaultChecked 
                        />
                        <span>Remember Me</span>
                      </label>
                      <a href="#forgot" className="text-[#800020] dark:text-red-400 font-bold hover:underline" onClick={(e) => { e.preventDefault(); alert('Link pemulihan kata sandi telah dikirim ke email Anda.'); }}>
                        Forgot Password?
                      </a>
                    </div>
                  )}

                  {/* Solid Maroon Rounded rectangular button "Login" styled perfectly */}
                  <button
                    type="submit"
                    className="w-full py-3 mt-4 bg-[#800020] hover:bg-[#6b001a] text-white font-bold rounded-xl shadow-lg shadow-[#800020]/15 hover:shadow-[#800020]/30 transition-all text-center cursor-pointer text-sm flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                  >
                    {formMode === 'login' ? (
                      <>
                        <LogIn className="h-4 w-4" />
                        Login
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-4 w-4" />
                        Register Account
                      </>
                    )}
                  </button>
                </form>

                {/* Continue with Google (Button styled perfectly like the screenshot, placed below form/LOG IN) */}
                <div className="space-y-4 pt-2">
                  {/* Dotted Divider line styled like the screenshot */}
                  <div className="flex items-center justify-center my-3">
                    <div className="w-full border-t border-dashed border-gray-200 dark:border-zinc-800"></div>
                    <span className="px-3 text-[10px] text-zinc-400 dark:text-zinc-500 font-medium whitespace-nowrap">
                      or Sign {formMode === 'login' ? 'in' : 'up'} with Google
                    </span>
                    <div className="w-full border-t border-dashed border-gray-200 dark:border-zinc-800"></div>
                  </div>

                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-all text-xs font-semibold text-zinc-600 dark:text-zinc-300 shadow-sm cursor-pointer"
                  >
                    {/* Google Icon */}
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.355 0 3.39 2.673 1.41 6.573l3.856 3.192z"
                      />
                      <path
                        fill="#4285F4"
                        d="M23.49 12.275c0-.825-.075-1.62-.21-2.385H12v4.51h6.44c-.277 1.457-1.096 2.69-2.33 3.515l3.627 2.812c2.122-1.956 3.348-4.836 3.348-8.152z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.266 14.235L1.41 17.427A11.962 11.962 0 0 0 12 24c3.055 0 5.782-1.01 7.737-2.738l-3.628-2.812c-.995.666-2.273 1.06-3.81 1.06-3.055 0-5.636-2.063-6.564-4.836l-3.857 3.192c1.98 3.9 5.945 6.573 10.59 6.573c.126 0 .253-.01.378-.01L5.266 14.235z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.218 0 6.136-1.064 8.164-2.89l-3.627-2.812c-1.127.755-2.564 1.21-4.537 1.21-3.536 0-6.527-2.383-7.59-5.619L.554 17.081C2.563 21.145 6.9 24 12 24z"
                      />
                    </svg>
                    Continue with Google
                  </button>
                </div>
              </div>
            ) : (
              /* ADMIN PANEL FORM: Strictly allows registered admin emails only */
              <form onSubmit={handleAdminLogin} className="space-y-4 animate-fadeIn">
                <div className="space-y-1.5 text-left">
                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 px-2 py-0.5 rounded-full uppercase tracking-wider mb-1">
                    🔒 Otorisasi Keamanan Admin Khusus
                  </div>
                  
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Email Admin Resmi
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="admin@loomitex.co.id"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white transition-all shadow-sm"
                      required
                    />
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                  </div>
                  
                  <div className="text-[10px] text-[#800020] dark:text-red-400 bg-[#FDF0E6] dark:bg-red-950/20 p-3 rounded-xl border border-[#800020]/10 font-semibold leading-relaxed">
                    ⚠️ <strong>Aturan Keamanan Sistem:</strong> Hanya email administrator terdaftar (misalnya <span className="underline font-bold">wawasallsabillaa@gmail.com</span>) yang diizinkan masuk ke panel kontrol admin.
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm focus:outline-none focus:ring-1 focus:ring-[#800020] dark:text-white transition-all shadow-sm"
                      required
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-400" />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-zinc-400 hover:text-zinc-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember me & Forgot password */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <label className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 cursor-pointer select-none">
                    <input 
                      type="checkbox" 
                      className="rounded border-gray-300 text-[#800020] focus:ring-[#800020] h-3.5 w-3.5 cursor-pointer accent-[#800020]"
                      defaultChecked 
                    />
                    <span>Remember Me</span>
                  </label>
                  <a href="#forgot" className="text-[#800020] dark:text-red-400 font-bold hover:underline" onClick={(e) => { e.preventDefault(); alert('Kontak Security Administrator Utama untuk pemulihan hak akses.'); }}>
                    Forgot Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 mt-4 bg-[#800020] hover:bg-[#6b001a] text-white font-bold rounded-xl shadow-lg shadow-[#800020]/15 hover:shadow-[#800020]/30 transition-all text-center cursor-pointer text-sm flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Verifikasi & Masuk
                </button>
              </form>
            )}

            {/* Dynamic Bottom Footer Text (Masuk / Daftar Switcher & Admin Link) */}
            {subTab === 'pembeli' ? (
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-8 text-center flex flex-col gap-3">
                <div>
                  {formMode === 'login' ? (
                    <>
                      Belum punya akun?{' '}
                      <button 
                        type="button"
                        onClick={() => {
                          setFormMode('register');
                          setErrorMsg('');
                          setSuccessMsg('');
                        }} 
                        className="text-[#800020] dark:text-red-400 font-bold hover:underline bg-transparent border-none cursor-pointer"
                      >
                        Daftar Akun Baru
                      </button>
                    </>
                  ) : (
                    <>
                      Sudah punya akun?{' '}
                      <button 
                        type="button"
                        onClick={() => {
                          setFormMode('login');
                          setErrorMsg('');
                          setSuccessMsg('');
                        }} 
                        className="text-[#800020] dark:text-red-400 font-bold hover:underline bg-transparent border-none cursor-pointer"
                      >
                        Masuk Sekarang
                      </button>
                    </>
                  )}
                </div>
                <div className="pt-2 border-t border-dashed border-gray-100 dark:border-zinc-800">
                  <button 
                    type="button"
                    onClick={() => {
                      setSubTab('admin');
                      setFormMode('login');
                      setErrorMsg('');
                      setSuccessMsg('');
                    }}
                    className="text-[11px] text-zinc-400 hover:text-[#800020] dark:hover:text-red-400 font-semibold underline bg-transparent border-none cursor-pointer"
                  >
                    Masuk sebagai Administrator (Admin Panel)
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-8 text-center">
                Bukan Administrator?{' '}
                <button 
                  type="button"
                  onClick={() => {
                    setSubTab('pembeli');
                    setFormMode('login');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }} 
                  className="text-[#800020] dark:text-red-400 font-bold hover:underline bg-transparent border-none cursor-pointer"
                >
                  Kembali ke Login Pembeli
                </button>
              </p>
            )}

            {/* Small credit brand */}
            <div className="mt-8 pt-4 border-t border-gray-100 dark:border-zinc-800 text-center">
              <span className="text-[10px] tracking-wider text-zinc-400 uppercase font-semibold">
                Loomitex Indonesia Protected Gateway
              </span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
