"use client";

import React from "react";
import { Search, Bell, Settings } from "lucide-react";

export function TopBar() {
  return (
    <header className="sticky top-0 w-full z-40 bg-surface/80 backdrop-blur-xl flex flex-row-reverse justify-between items-center px-8 h-20 border-b border-on-surface-variant/5 font-headline">
      {/* Title / Logo Area */}
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-bold text-primary">السجل العربي</h1>
      </div>

      {/* Action Area */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative flex items-center bg-surface-container rounded-full px-4 py-2 w-80 shadow-inner">
          <input 
            className="bg-transparent border-none focus:ring-0 text-sm text-right w-full placeholder:text-on-surface-variant/40" 
            placeholder="بحث في السجلات والملفات..." 
            type="text"
          />
          <Search className="text-on-surface-variant/40 w-4 h-4 mr-2" />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2">
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors relative group">
            <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border border-surface"></span>
          </button>
          <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors group">
            <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 border-r border-on-surface-variant/10 pr-4">
          <div className="text-right">
            <p className="text-sm font-bold text-on-surface">أحمد المنصور</p>
            <p className="text-[10px] text-on-surface-variant/50 uppercase tracking-wider font-medium">مستشار قانوني</p>
          </div>
          <div className="relative w-10 h-10 rounded-full border-2 border-primary/20 overflow-hidden shadow-sm">
            <img 
              alt="صورة الملف الشخصي" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJIMF4_S762eMQ8LJ-4NBwuGlLcMvc8UN8VowBuSVWnv_elthkUnzbFva_J4OSybNSZyWs2mtoPKBYOvErJtowXW9k8oERav9R4E9z6eldA-NvExMkCFbD6GsMQ1Xr3SAz1Q4HNCXUF1YfnuI5JJXGrn5eh6_wDrV2gX4QdTFYj_7qf9TuDLOHJy6JWwLyoxM_ykWFWU4ExRlmgbGfjyYNipT19qEdNDqmABKKkNdVNIj3irpiRAayqMhL8zQoBq-C57_0iUzeVCbU"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
