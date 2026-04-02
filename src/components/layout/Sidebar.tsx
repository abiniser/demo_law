"use client";

import React from "react";
import { 
  LayoutDashboard, 
  Gavel, 
  Calendar, 
  BarChart3, 
  ShieldCheck, 
  Plus, 
  HelpCircle, 
  LogOut 
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { NewCaseModal } from "@/components/modals/NewCaseModal";

const navItems = [
  { name: "لوحة القيادة", icon: LayoutDashboard, href: "/" },
  { name: "المدير القانوني", icon: ShieldCheck, href: "/director" },
  { name: "فروع الشركة", icon: BarChart3, href: "/subsidiary" },
  { name: "سجل القضايا", icon: Gavel, href: "/cases" },
  { name: "التقويم", icon: Calendar, href: "/calendar" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <>
      <aside className="fixed right-0 top-0 h-screen w-64 bg-surface-container-low flex flex-col py-8 px-4 border-l border-on-surface-variant/10 z-50 transition-all font-body">
        <div className="mb-10 px-2 flex flex-col items-end">
          <div className="flex items-center gap-3 mb-2 flex-row-reverse">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Gavel className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-on-surface">الميزان القانوني</span>
          </div>
          <p className="text-[10px] text-on-surface-variant/60 font-medium">نظام إدارة القضايا</p>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-end gap-3 py-3 px-4 rounded-xl transition-all duration-300 relative group ${
                  isActive 
                    ? "bg-surface-container-lowest text-primary font-bold border-r-4 border-primary" 
                    : "text-on-surface-variant hover:bg-surface-container hover:-translate-x-1"
                }`}
              >
                <span className="text-sm">{item.name}</span>
                <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-on-surface-variant/70 group-hover:text-on-surface"}`} />
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 border-t border-on-surface-variant/10 space-y-2">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full mb-4 py-3 bg-gradient-to-br from-primary to-primary-container text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>قضية جديدة</span>
            <Plus className="w-4 h-4" />
          </button>
          
          <Link 
            href="/help"
            className="flex items-center justify-end gap-3 py-2 px-4 text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-surface-container"
          >
            <span className="text-xs">المساعدة</span>
            <HelpCircle className="w-4 h-4" />
          </Link>
          
          <button className="w-full flex items-center justify-end gap-3 py-2 px-4 text-error hover:opacity-80 transition-opacity rounded-lg hover:bg-error/5">
            <span className="text-xs font-semibold">تسجيل الخروج</span>
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>
      
      <NewCaseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
