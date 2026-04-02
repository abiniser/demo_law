"use client";

import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { 
  ChevronLeft, 
  FolderOpen, 
  Gavel, 
  AlertTriangle,
  Edit,
  CheckCircle2,
  TrendingUp
} from "lucide-react";

export default function SubsidiaryDashboard() {
  return (
    <div className="flex min-h-screen font-body bg-surface text-on-surface">
      <Sidebar />

      <main className="flex-1 mr-64 flex flex-col h-screen overflow-hidden">
        <TopBar />

        <div className="p-8 overflow-y-auto custom-scrollbar flex-1 pb-24">
          {/* Header Section */}
          <div className="mb-10 text-right">
            <div className="flex items-center gap-2 text-sm text-on-surface-variant/60 mb-2 justify-end flex-row-reverse">
              <span>الشركات التابعة</span>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-primary font-bold">الشركة التابعة س</span>
            </div>
            <h1 className="text-4xl font-headline font-bold text-on-surface">الشركة التابعة س</h1>
            <p className="text-on-surface-variant/70 mt-2 max-w-2xl font-body mr-auto">نظرة شاملة على الأداء القانوني، وإدارة المحافظ النشطة، وتحليل مستويات المخاطر للكيان الحالي.</p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-12 gap-6 mb-6">
            
            {/* Main KPI Stats */}
            <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Stat Card 1 */}
              <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm hover:translate-y-[-4px] transition-all duration-300 border border-on-surface-variant/5 border-r-4 border-r-primary flex flex-col items-end">
                <div className="flex justify-between items-start mb-6 w-full flex-row-reverse">
                  <div className="p-2.5 bg-primary/10 rounded-xl">
                    <FolderOpen className="text-primary w-6 h-6" />
                  </div>
                  <span className="text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full text-xs font-bold">+12%</span>
                </div>
                <h3 className="text-sm text-on-surface-variant/60 font-medium">المحفظة النشطة</h3>
                <p className="text-4xl font-headline font-bold mt-2 text-primary tracking-tight">842</p>
                <p className="text-[10px] text-on-surface-variant/40 mt-3 font-medium">ملف قيد المعالجة النشطة</p>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm hover:translate-y-[-4px] transition-all duration-300 border border-on-surface-variant/5 border-r-4 border-r-secondary flex flex-col items-end">
                <div className="flex justify-between items-start mb-6 w-full flex-row-reverse">
                  <div className="p-2.5 bg-secondary-container/50 rounded-xl">
                    <Gavel className="text-secondary w-6 h-6" />
                  </div>
                  <span className="text-secondary bg-secondary/10 px-2.5 py-1 rounded-full text-xs font-bold">مستقر</span>
                </div>
                <h3 className="text-sm text-on-surface-variant/60 font-medium">القضايا المفتوحة</h3>
                <p className="text-4xl font-headline font-bold mt-2 text-on-surface tracking-tight">156</p>
                <p className="text-[10px] text-on-surface-variant/40 mt-3 font-medium">تتطلب إجراءات فورية: 24</p>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm hover:translate-y-[-4px] transition-all duration-300 border border-on-surface-variant/5 border-r-4 border-r-error flex flex-col items-end">
                <div className="flex justify-between items-start mb-6 w-full flex-row-reverse">
                  <div className="p-2.5 bg-error-container/50 rounded-xl">
                    <AlertTriangle className="text-error w-6 h-6" />
                  </div>
                  <span className="text-error bg-error/10 px-2.5 py-1 rounded-full text-xs font-bold">مرتفع</span>
                </div>
                <h3 className="text-sm text-on-surface-variant/60 font-medium">مستوى المخاطر</h3>
                <p className="text-4xl font-headline font-bold mt-2 text-on-surface tracking-tight">68%</p>
                <p className="text-[10px] text-on-surface-variant/40 mt-3 font-medium">زيادة 4% عن الشهر الماضي</p>
              </div>

            </div>

            {/* Recent Activity Feed */}
            <div className="col-span-12 lg:col-span-4 bg-surface-container-low p-6 rounded-3xl row-span-2 shadow-sm border border-on-surface-variant/5">
              <h3 className="text-lg font-headline font-bold mb-8 flex items-center justify-between text-right w-full flex-row-reverse">
                <span>آخر النشاطات</span>
                <span className="text-xs text-primary cursor-pointer hover:underline">عرض الكل</span>
              </h3>
              
              <div className="space-y-6">
                
                <div className="flex gap-4 group flex-row-reverse">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center shadow-sm z-10 relative border border-on-surface-variant/10">
                      <Edit className="text-primary w-4 h-4" />
                    </div>
                    <div className="absolute top-10 right-1/2 w-px h-10 bg-on-surface-variant/10 group-last:hidden"></div>
                  </div>
                  <div className="flex-1 text-right mt-1">
                    <p className="text-sm font-bold text-on-surface">تحديث ملف القضية #4421</p>
                    <p className="text-xs text-on-surface-variant/50 mt-1">منذ ساعتين • الموارد البشرية</p>
                  </div>
                </div>

                <div className="flex gap-4 group flex-row-reverse">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center shadow-sm z-10 relative border border-error/20">
                      <AlertTriangle className="text-error w-4 h-4" />
                    </div>
                    <div className="absolute top-10 right-1/2 w-px h-10 bg-on-surface-variant/10 group-last:hidden"></div>
                  </div>
                  <div className="flex-1 text-right mt-1">
                    <p className="text-sm font-bold text-error">تنبيه خرق امتثال تنظيمي</p>
                    <p className="text-xs text-on-surface-variant/50 mt-1">منذ 5 ساعات • الشؤون المالية</p>
                  </div>
                </div>

                <div className="flex gap-4 group flex-row-reverse">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center shadow-sm z-10 relative border border-green-500/20">
                      <CheckCircle2 className="text-green-600 w-4 h-4" />
                    </div>
                    <div className="absolute top-10 right-1/2 w-px h-10 bg-on-surface-variant/10 group-last:hidden"></div>
                  </div>
                  <div className="flex-1 text-right mt-1">
                    <p className="text-sm font-bold text-on-surface">إغلاق قضية النزاع العمالي</p>
                    <p className="text-xs text-on-surface-variant/50 mt-1">منذ 8 ساعات • القسم القانوني</p>
                  </div>
                </div>

              </div>

              <div className="mt-12 bg-surface/50 p-5 rounded-2xl border border-on-surface-variant/5 shadow-sm">
                <div className="w-full h-32 bg-primary/5 rounded-xl mb-4 border border-primary/10 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-tertiary-container/20"></div>
                  <TrendingUp className="w-10 h-10 text-primary opacity-50 relative z-10" />
                </div>
                <p className="text-xs font-medium text-on-surface-variant/70 leading-relaxed text-right">
                  تم تحليل 85% من ملفات الربع الثالث. النظام يتوقع انخفاضاً في المخاطر بنسبة 10% الشهر القادم.
                </p>
              </div>
            </div>

            {/* Strategic Risk Map */}
            <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-3xl shadow-sm overflow-hidden relative border border-on-surface-variant/5">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 flex-row-reverse">
                <div className="text-right">
                  <h3 className="text-2xl font-headline font-bold text-on-surface">خارطة توزيع المخاطر الاستراتيجية</h3>
                  <p className="text-sm text-on-surface-variant/60 mt-1">توزيع القضايا حسب النوع ودرجة التأثير</p>
                </div>
                <div className="flex bg-surface-container-low p-1.5 rounded-xl border border-on-surface-variant/5">
                  <button className="px-4 py-2 text-xs font-bold rounded-lg bg-surface shadow-sm text-primary">أسبوعي</button>
                  <button className="px-4 py-2 text-xs font-bold rounded-lg text-on-surface-variant/60 hover:text-on-surface transition-colors">شهري</button>
                  <button className="px-4 py-2 text-xs font-bold rounded-lg text-on-surface-variant/60 hover:text-on-surface transition-colors">سنوي</button>
                </div>
              </div>
              
              <div className="h-64 flex items-end justify-between gap-3 px-4 border-b border-on-surface-variant/10 flex-row-reverse">
                {/* Custom Chart Bars with different heights */}
                {[
                  { name: "مالي", h: "45%", color: "bg-primary/20 group-hover:bg-primary/40" },
                  { name: "تشغيلي", h: "85%", color: "bg-error/20 group-hover:bg-error/40" },
                  { name: "عمالي", h: "60%", color: "bg-primary/20 group-hover:bg-primary/40" },
                  { name: "بيئي", h: "30%", color: "bg-tertiary-container/30 group-hover:bg-tertiary-container/50" },
                  { name: "عقاري", h: "70%", color: "bg-primary/20 group-hover:bg-primary/40" },
                  { name: "تجاري", h: "55%", color: "bg-primary/20 group-hover:bg-primary/40" }
                ].map((bar, i) => (
                  <div key={i} className="w-full flex flex-col items-center gap-3 group h-full justify-end cursor-pointer">
                    <div className={`w-full rounded-t-xl transition-colors ${bar.color}`} style={{ height: bar.h }}></div>
                    <span className="text-xs font-bold text-on-surface-variant/50">{bar.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subsidiary Entity Information */}
            <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="bg-surface-container p-8 rounded-3xl flex items-center gap-6 shadow-sm border border-on-surface-variant/5 flex-row-reverse">
                <div className="w-24 h-24 rounded-2xl bg-surface flex items-center justify-center p-4 shadow-sm shrink-0 border border-on-surface-variant/10">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary">S</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-primary px-2.5 py-1 bg-primary/10 rounded-md">المستوى الأول</span>
                  <h4 className="text-xl font-headline font-bold mt-3 text-on-surface">بيانات الشركة التابعة</h4>
                  <p className="text-sm text-on-surface-variant/70 leading-relaxed mt-2 font-medium">تأسست في 2012، تختص بتقديم الخدمات اللوجستية المتكاملة وتخضع للقوانين المحلية لمنطقة (أ).</p>
                </div>
              </div>

              <div className="bg-primary p-8 rounded-3xl relative overflow-hidden group shadow-xl shadow-primary/20 text-right">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-white rounded-full blur-3xl"></div>
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex justify-end items-start gap-3">
                    <TrendingUp className="text-white/50 w-6 h-6" />
                    <h4 className="text-white text-xl font-headline font-bold tracking-wide">ملخص الأداء القانوني</h4>
                  </div>
                  <div className="flex items-end justify-between mt-8 flex-row-reverse">
                    <div>
                      <p className="text-white/70 text-sm font-medium mb-1">نسبة نجاح القضايا</p>
                      <p className="text-white text-5xl font-headline font-black tracking-tight">92.4%</p>
                    </div>
                    <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm shadow-xl group-hover:scale-105 transition-transform active:scale-95">
                      تصدير التقرير
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
