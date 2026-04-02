"use client";

import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { 
  ChevronDown, 
  Download, 
  FolderOpen, 
  Banknote, 
  Gavel, 
  AlertCircle,
  ChevronLeft
} from "lucide-react";

export default function LegalDirectorDashboard() {
  return (
    <div className="flex min-h-screen font-body bg-surface text-on-surface">
      <Sidebar />

      <main className="flex-1 mr-64 flex flex-col h-screen overflow-hidden">
        <TopBar />

        {/* Content Area */}
        <div className="p-8 overflow-y-auto custom-scrollbar flex-1 pb-12">
          
          {/* Executive Overview Section */}
          <section className="mb-8">
            <div className="flex justify-between items-end mb-6">
              <div className="text-right">
                <h2 className="text-3xl font-extrabold tracking-tight text-on-surface font-headline">نظرة عامة تنفيذية</h2>
                <p className="text-on-surface-variant/60 mt-1">ملخص الأداء القانوني والنشاط القضائي الحالي</p>
              </div>
              <div className="flex gap-3">
                <button className="px-5 py-2.5 bg-surface-container-lowest rounded-xl shadow-sm border border-on-surface-variant/5 text-sm font-medium flex items-center gap-2 text-on-surface-variant hover:bg-surface-container transition-colors">
                  <ChevronDown className="w-4 h-4" />
                  <span>آخر 30 يوم</span>
                </button>
                <button className="px-5 py-2.5 bg-primary text-white rounded-xl shadow-md shadow-primary/20 text-sm font-bold flex items-center gap-2 hover:scale-105 transition-transform active:scale-95">
                  <Download className="w-4 h-4" />
                  <span>تصدير التقرير</span>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Stat Card 1 */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-on-surface-variant/5 border-r-4 border-r-primary">
                <div className="flex justify-between items-start flex-row-reverse">
                  <span className="text-xs font-bold text-green-600 flex items-center bg-green-500/10 px-2.5 py-1 rounded-full">+12%</span>
                  <div className="p-2.5 bg-primary/10 rounded-xl">
                    <FolderOpen className="text-primary w-6 h-6" />
                  </div>
                </div>
                <div className="mt-5 text-right">
                  <p className="text-on-surface-variant/60 text-sm font-medium">إجمالي القضايا المفتوحة</p>
                  <h3 className="text-3xl font-bold mt-1 font-headline">1,284</h3>
                </div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-on-surface-variant/5 border-r-4 border-r-tertiary">
                <div className="flex justify-between items-start flex-row-reverse">
                  <span className="text-xs font-bold text-error flex items-center bg-error/10 px-2.5 py-1 rounded-full">+4.2%</span>
                  <div className="p-2.5 bg-tertiary/10 rounded-xl">
                    <Banknote className="text-tertiary w-6 h-6" />
                  </div>
                </div>
                <div className="mt-5 text-right">
                  <p className="text-on-surface-variant/60 text-sm font-medium">الميزانية المستهلكة</p>
                  <h3 className="text-3xl font-bold mt-1 font-headline">4.2M <span className="text-sm font-normal text-on-surface-variant/50">ر.س</span></h3>
                </div>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-on-surface-variant/5 border-r-4 border-r-secondary">
                <div className="flex justify-between items-start flex-row-reverse">
                  <span className="text-xs font-bold text-green-600 flex items-center bg-green-500/10 px-2.5 py-1 rounded-full">88%</span>
                  <div className="p-2.5 bg-secondary-container/50 rounded-xl">
                    <Gavel className="text-secondary w-6 h-6" />
                  </div>
                </div>
                <div className="mt-5 text-right">
                  <p className="text-on-surface-variant/60 text-sm font-medium">نسبة كسب القضايا</p>
                  <h3 className="text-3xl font-bold mt-1 font-headline">92</h3>
                </div>
              </div>

              {/* Stat Card 4 */}
              <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-on-surface-variant/5 border-r-4 border-r-error">
                <div className="flex justify-between items-start flex-row-reverse">
                  <span className="text-xs font-bold text-error flex items-center bg-error/10 px-2.5 py-1 rounded-full">3 عاجل</span>
                  <div className="p-2.5 bg-error-container/50 rounded-xl">
                    <AlertCircle className="text-error w-6 h-6" />
                  </div>
                </div>
                <div className="mt-5 text-right">
                  <p className="text-on-surface-variant/60 text-sm font-medium">المهل القانونية الوشيكة</p>
                  <h3 className="text-3xl font-bold mt-1 font-headline">14</h3>
                </div>
              </div>
            </div>
          </section>

          {/* Bento Grid - Detailed Analytics */}
          <div className="grid grid-cols-12 gap-8 mb-8">
            {/* Main Chart: Case Trends */}
            <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-on-surface-variant/5">
              <div className="flex justify-between items-center mb-10 text-right w-full flex-row-reverse">
                <h3 className="text-xl font-bold flex items-center gap-3 font-headline flex-row-reverse">
                  <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                  توزيع القضايا حسب النوع
                </h3>
                <div className="flex gap-4">
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <span className="w-3 h-3 rounded-full bg-primary"></span>
                    <span className="text-xs text-on-surface-variant/60">قضايا مدنية</span>
                  </div>
                  <div className="flex items-center gap-2 flex-row-reverse">
                    <span className="w-3 h-3 rounded-full bg-secondary"></span>
                    <span className="text-xs text-on-surface-variant/60">قضايا تجارية</span>
                  </div>
                </div>
              </div>
              
              {/* Pseudo Chart */}
              <div className="h-64 flex items-end justify-between gap-4 px-4 flex-row-reverse">
                {[
                  { month: "يناير", h: "h-32", ph: "h-3/4" },
                  { month: "فبراير", h: "h-48", ph: "h-2/3" },
                  { month: "مارس", h: "h-40", ph: "h-4/5" },
                  { month: "أبريل", h: "h-56", ph: "h-1/2" },
                  { month: "مايو", h: "h-32", ph: "h-5/6" },
                  { month: "يونيو", h: "h-44", ph: "h-2/5" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 w-full">
                    <div className={`w-full bg-surface-container-low rounded-t-lg relative ${item.h}`}>
                      <div className={`absolute bottom-0 w-full bg-primary rounded-t-lg ${item.ph}`}></div>
                    </div>
                    <span className="text-[10px] text-on-surface-variant/50">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Hearings */}
            <div className="col-span-12 lg:col-span-4 bg-surface-container-low p-8 rounded-2xl shadow-sm text-right">
              <h3 className="text-xl font-bold mb-6 font-headline">الجلسات القادمة</h3>
              <div className="space-y-4">
                {[
                  { day: "24", month: "OCT", color: "bg-tertiary-container/30 text-tertiary", title: "شركة الوفاق ضد وزارة التجارة", time: "محكمة الاستئناف - 09:00 ص" },
                  { day: "27", month: "OCT", color: "bg-primary/10 text-primary", title: "نزاع عقاري - حي الملقا", time: "المحكمة العامة - 11:30 ص" },
                  { day: "02", month: "NOV", color: "bg-secondary-container text-secondary", title: "تحكيم دولي - لوجستيات", time: "غرفة التجارة - 01:00 م" }
                ].map((conf, i) => (
                  <div key={i} className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-end gap-4 transition-all hover:translate-x-1 cursor-pointer border border-on-surface-variant/5 shadow-sm group">
                    <ChevronLeft className="text-on-surface-variant/30 group-hover:text-primary transition-colors" />
                    <div className="flex-1 text-right">
                      <p className="text-sm font-bold truncate">{conf.title}</p>
                      <p className="text-[10px] text-on-surface-variant/50">{conf.time}</p>
                    </div>
                    <div className={`text-center p-2 rounded-lg w-14 ${conf.color}`}>
                      <p className="text-[10px] font-bold opacity-80">{conf.month}</p>
                      <p className="text-lg font-extrabold">{conf.day}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-white text-primary font-bold text-sm hover:bg-surface rounded-xl transition-all shadow-sm">عرض جميع المواعيد</button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-8">
            {/* Top 5 Expensive Cases */}
            <div className="col-span-12 lg:col-span-7 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-on-surface-variant/5">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3 justify-end font-headline">
                أغلى 5 قضايا (المخاطر المالية)
                <span className="w-1.5 h-6 bg-tertiary rounded-full"></span>
              </h3>
              
              <div className="space-y-6">
                {[
                  { num: "01", title: "شركة نماء للطاقة - تحكيم الغاز", amount: "1.2M ر.س", w: "w-[85%]" },
                  { num: "02", title: "نزاع ملكية فكرية - تقنيات المستقبل", amount: "850K ر.س", w: "w-[60%]" },
                  { num: "03", title: "مطالبات عمالية جماعية - المصنع الوطني", amount: "620K ر.س", w: "w-[45%]" },
                  { num: "04", title: "قضية التهرب الضريبي المزعومة", amount: "440K ر.س", w: "w-[30%]" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 flex-row-reverse">
                    <div className="w-12 h-12 rounded-full bg-surface-container-low border border-on-surface-variant/5 flex items-center justify-center font-black text-on-surface-variant/30 text-sm shrink-0 shadow-inner">{item.num}</div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-2 flex-row-reverse">
                        <span className="text-sm font-bold text-on-surface">{item.title}</span>
                        <span className="text-sm font-bold text-tertiary">{item.amount}</span>
                      </div>
                      <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden flex justify-end">
                        <div className={`bg-tertiary h-full ${item.w} rounded-full`}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity Feed */}
            <div className="col-span-12 lg:col-span-5 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-on-surface-variant/5 text-right">
              <h3 className="text-xl font-bold mb-8 font-headline">آخر التحديثات</h3>
              <div className="space-y-6 relative before:absolute before:right-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-surface-container-low before:rounded-full">
                
                <div className="relative pr-8">
                  <div className="absolute right-0.5 top-1 w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-white shadow-sm"></div>
                  <p className="text-[10px] text-on-surface-variant/40 mb-1 font-bold">منذ 15 دقيقة</p>
                  <p className="text-sm leading-relaxed text-on-surface-variant/80"><span className="font-bold text-on-surface">خالد العتيبي</span> قام بتحديث مذكرة الدفاع في القضية <span className="text-primary font-bold">#CR-2023-452</span></p>
                </div>
                
                <div className="relative pr-8">
                  <div className="absolute right-0.5 top-1 w-3.5 h-3.5 rounded-full bg-tertiary ring-4 ring-white shadow-sm"></div>
                  <p className="text-[10px] text-on-surface-variant/40 mb-1 font-bold">منذ ساعتين</p>
                  <p className="text-sm leading-relaxed text-on-surface-variant/80"><span className="font-bold text-on-surface">النظام القضائي</span> تم تحديد موعد جلسة نطق بالحكم لقضية <span className="text-primary font-bold">#CV-8891</span> في 15 نوفمبر</p>
                </div>
                
                <div className="relative pr-8">
                  <div className="absolute right-0.5 top-1 w-3.5 h-3.5 rounded-full bg-green-500 ring-4 ring-white shadow-sm"></div>
                  <p className="text-[10px] text-on-surface-variant/40 mb-1 font-bold">منذ 5 ساعات</p>
                  <p className="text-sm leading-relaxed text-on-surface-variant/80">تم إغلاق القضية <span className="text-primary font-bold">#LB-442</span> بنجاح - تم التوصل إلى تسوية ودية</p>
                </div>
                
                <div className="relative pr-8">
                  <div className="absolute right-0.5 top-1 w-3.5 h-3.5 rounded-full bg-error ring-4 ring-white shadow-sm"></div>
                  <p className="text-[10px] text-on-surface-variant/40 mb-1 font-bold">أمس</p>
                  <p className="text-sm leading-relaxed text-on-surface-variant/80">تجاوز التكاليف القانونية للميزانية المحددة في فرع <span className="font-bold text-on-surface">جدة</span> بنسبة 5%</p>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
