
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onHomeClick: () => void;
  onAddPostClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onHomeClick, onAddPostClick }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFDFD]">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-8 h-24 flex items-center justify-between">
          <div 
            className="flex items-center gap-4 cursor-pointer group" 
            onClick={onHomeClick}
          >
            <div className="w-12 h-12 bg-slate-900 rounded-[1.25rem] flex items-center justify-center text-white shadow-xl shadow-slate-200 group-hover:rotate-12 transition-all">
              <i className="fas fa-gem text-xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tighter">
                ThaiWan <span className="text-slate-400">LUXE</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] leading-none mt-0.5">Fashion & Lifestyle</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8 text-sm font-black text-slate-400 uppercase tracking-widest">
              <a href="#" onClick={onHomeClick} className="hover:text-slate-900 transition-colors border-b-2 border-transparent hover:border-slate-900 pb-1">Explore</a>
              <a href="#" className="hover:text-slate-900 transition-colors border-b-2 border-transparent hover:border-slate-900 pb-1">Trending</a>
              <a href="#" className="hover:text-slate-900 transition-colors border-b-2 border-transparent hover:border-slate-900 pb-1">Stores</a>
            </nav>
            <button 
              onClick={onAddPostClick}
              className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95 flex items-center gap-2 text-xs uppercase tracking-widest"
            >
              <i className="fas fa-plus-circle"></i>
              <span>แชร์พิกัดไอเทม</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-6xl mx-auto w-full px-8 py-12">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-900">
                  <i className="fas fa-gem"></i>
                </div>
                <span className="font-black text-xl text-slate-900">ThaiWan</span>
              </div>
              <p className="text-slate-400 font-medium leading-relaxed max-w-xs">
                Community Hub สำหรับคนไทยในไต้หวัน ที่หลงใหลในแฟชั่น การแต่งตัว และไลฟ์สไตล์ที่ทันสมัย
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-black text-xs uppercase tracking-[0.2em] text-slate-900">Categories</h4>
              <ul className="text-slate-400 text-sm font-bold space-y-2">
                <li><a href="#" className="hover:text-slate-900">Streetwear</a></li>
                <li><a href="#" className="hover:text-slate-900">Luxury Watches</a></li>
                <li><a href="#" className="hover:text-slate-900">Lifestyle Cafes</a></li>
                <li><a href="#" className="hover:text-slate-900">Sneaker Head</a></li>
              </ul>
            </div>

            <div className="space-y-6 text-right md:text-left">
               <h4 className="font-black text-xs uppercase tracking-[0.2em] text-slate-900">Follow the Vibe</h4>
               <div className="flex gap-4 justify-end md:justify-start">
                <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
                <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                  <i className="fab fa-tiktok text-xl"></i>
                </a>
                <a href="#" className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                  <i className="fab fa-line text-xl"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="mt-20 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">
            <p>© 2024 THAIWAN COMMUNITY. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
