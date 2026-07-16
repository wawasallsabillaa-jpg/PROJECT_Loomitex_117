import React, { useState } from 'react';
import { 
  Layers, Menu, X, Sun, Moon, ShoppingBag, Users, 
  Sparkles, TrendingUp, Home, LogIn, LogOut, User, UserCheck, ShieldAlert 
} from 'lucide-react';
import { ActiveTab } from '../types';
import { LoomitexLogoWithText } from './BrandLogo';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  userRole: 'admin' | 'user' | null;
  setUserRole: (role: 'admin' | 'user' | null) => void;
}

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  darkMode, 
  setDarkMode, 
  userRole, 
  setUserRole 
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'suppliers', label: 'Supplier & Konveksi', icon: Users },
    { id: 'fashion', label: 'Inspirasi Fashion', icon: Sparkles },
    { id: 'reseller', label: 'Reseller Center', icon: TrendingUp },
  ] as const;

  const handleTabClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    setUserRole(null);
    setActiveTab('home');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#800020] text-white border-b border-red-950/30 shadow-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group animate-fadeIn" onClick={() => handleTabClick('home')}>
            <LoomitexLogoWithText />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => handleTabClick(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#800020] bg-[#F2F2F2] shadow-sm font-bold'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* Conditional Dashboards based on User Role */}
            {userRole === 'admin' && (
              <div className="hidden lg:flex items-center gap-1.5 mr-1">
                <button
                  onClick={() => handleTabClick('dashboard-admin')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    activeTab === 'dashboard-admin'
                      ? 'bg-white text-[#800020] border-white'
                      : 'border-white/30 text-white hover:bg-white/10'
                  }`}
                >
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Panel Admin
                </button>
              </div>
            )}

            {userRole === 'user' && (
              <div className="hidden lg:flex items-center gap-1.5 mr-1">
                <button
                  onClick={() => handleTabClick('dashboard-user')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    activeTab === 'dashboard-user'
                      ? 'bg-white text-[#800020] border-white'
                      : 'border-white/30 text-white hover:bg-white/10'
                  }`}
                >
                  <User className="h-3.5 w-3.5" />
                  Dashboard Saya
                </button>
              </div>
            )}

            {/* Login / Logout Trigger Button */}
            {!userRole ? (
              <button
                onClick={() => handleTabClick('login')}
                className={`hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  activeTab === 'login'
                    ? 'bg-white text-[#800020] border-white shadow-md'
                    : 'border-white/40 text-white hover:bg-white hover:text-[#800020]'
                }`}
              >
                <LogIn className="h-3.5 w-3.5" />
                Masuk
              </button>
            ) : (
              <button
                onClick={handleLogout}
                className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-white/20 text-white/90 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                title="Keluar akun"
              >
                <LogOut className="h-3.5 w-3.5" />
                Keluar
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-btn"
              className="p-2 md:hidden text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-red-950/20 bg-[#800020] px-4 py-3 space-y-1.5 shadow-lg animate-fadeIn text-left">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-tab-${item.id}`}
                onClick={() => handleTabClick(item.id)}
                className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-left text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#800020] bg-[#F2F2F2] font-bold shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                {item.label}
              </button>
            );
          })}

          <div className="h-px bg-white/10 my-2"></div>

          {userRole === 'admin' && (
            <div className="space-y-1">
              <button
                onClick={() => handleTabClick('dashboard-admin')}
                className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'dashboard-admin' ? 'text-[#800020] bg-white' : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <ShieldAlert className="h-4.5 w-4.5" />
                Panel Admin
              </button>
            </div>
          )}

          {userRole === 'user' && (
            <div className="space-y-1">
              <button
                onClick={() => handleTabClick('dashboard-user')}
                className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'dashboard-user' ? 'text-[#800020] bg-white' : 'text-white/90 hover:bg-white/10'
                }`}
              >
                <User className="h-4.5 w-4.5" />
                Dashboard Saya
              </button>
            </div>
          )}

          {/* Mobile Login / Logout Button */}
          {!userRole ? (
            <button
              onClick={() => handleTabClick('login')}
              className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-left text-sm font-bold border transition-all cursor-pointer ${
                activeTab === 'login'
                  ? 'bg-white text-[#800020] border-white shadow-sm'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <LogIn className="h-4.5 w-4.5" />
              Masuk / Login
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-left text-sm font-bold border border-white/20 text-white/90 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
            >
              <LogOut className="h-4.5 w-4.5" />
              Keluar Akun
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
