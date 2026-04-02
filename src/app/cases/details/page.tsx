"use client";

import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { 
  Search, 
  Settings, 
  Bell, 
  ArrowLeft, 
  Edit, 
  Printer, 
  Share2, 
  FileText, 
  Download,
  Wallet,
  TrendingUp,
  FileBadge,
  Plus
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CaseDetailView() {
  return (
    <div className="flex min-h-screen font-body bg-surface text-on-surface">
      <Sidebar />

      <main className="flex-1 mr-64 flex flex-col h-screen overflow-hidden">
        {/* TopNavBar */}
        <header className="sticky top-0 w-full z-40 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-6 h-16 w-full font-headline border-b border-on-surface-variant/5">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-primary">قضية رقم: 2024/ق/1402</h2>
            <Link href="/cases" className="flex items-center gap-2 text-on-surface-variant/60 hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium text-sm">العودة للسجل</span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group flex-row-reverse flex">
              <input 
                className="bg-surface-container-low border-none rounded-full py-2 pr-10 pl-4 w-64 focus:ring-2 focus:ring-primary text-sm outline-none shadow-sm" 
                placeholder="بحث في السجل..." 
                type="text"
              />
              <Search className="absolute right-3 top-2 text-on-surface-variant/40 w-5 h-5" />
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-on-surface-variant/70 hover:bg-surface-container rounded-full transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border border-surface"></span>
              </button>
              <button className="p-2 text-on-surface-variant/70 hover:bg-surface-container rounded-full transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-primary-container shadow-sm">
                <img 
                  alt="صورة الملف الشخصي" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHCjTtGVN19Qjs70rHpfpZ0jRjvoK3nT4503TCZInPT3_odC3M-5-XI3msj1BjU27ogt73qzGIHJre1Jdz0KlatknXw0D4j6g2a_S8cbYouu7z_AwOrbM5fnOYwEHEFS0Lz10bQvu7-VH4ic7INJcxX9j-9rRqEadjrhPhrd3C_Welwl0cRQuQvqa487Z9pldUxa2nIxg8QV37eVFelM8MqFyz-7MZdpo3dy5UpsoZOuGPVBOrtHtCsVaXaH5QF_HLy1zFEns7F-K7"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 overflow-y-auto custom-scrollbar flex-1 pb-24">
          {/* Hero Header Section */}
          <div className="bg-surface-container-lowest border border-on-surface-variant/5 rounded-2xl p-8 mb-8 flex justify-between items-start gap-8 shadow-sm">
            <div className="flex-1 text-right">
              <div className="flex items-center justify-end gap-3 mb-3">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold ring-1 ring-primary/20">نزاع عقاري</span>
                <span className="bg-tertiary-container/20 text-tertiary px-3 py-1 rounded-full text-xs font-bold ring-1 ring-tertiary/20">قيد النظر</span>
              </div>
              <h1 className="text-3xl font-extrabold text-on-surface mb-6 leading-tight font-headline">شركة المشرق للتطوير ضد مؤسسة بناء المستقبل</h1>
              
              <div className="grid grid-cols-3 gap-6 text-right w-full justify-items-end">
                <div>
                  <p className="text-xs text-on-surface-variant/60 mb-1">قيمة المطالبة</p>
                  <p className="font-bold text-sm text-primary">2,450,000 ريال</p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant/60 mb-1">المحكمة</p>
                  <p className="font-bold text-sm">المحكمة التجارية العليا - الرياض</p>
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant/60 mb-1">تاريخ البدء</p>
                  <p className="font-bold text-sm">15 أكتوبر 2023</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="bg-surface-container-low text-on-surface px-4 py-3 rounded-xl font-medium hover:bg-surface-container transition-colors shadow-sm">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="bg-surface-container-low text-on-surface px-4 py-3 rounded-xl font-medium hover:bg-surface-container transition-colors shadow-sm">
                <Printer className="w-5 h-5" />
              </button>
              <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                <Edit className="w-4 h-4" />
                <span>تعديل البيانات</span>
              </button>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex border-b border-on-surface-variant/10 mb-8 overflow-x-auto flex-row-reverse">
            <button className="px-8 py-4 text-primary font-bold border-b-2 border-primary whitespace-nowrap text-sm">
              نظرة عامة
            </button>
            <button className="px-8 py-4 text-on-surface-variant/50 hover:text-primary transition-colors whitespace-nowrap text-sm font-medium">
              مدير الوثائق
            </button>
            <button className="px-8 py-4 text-on-surface-variant/50 hover:text-primary transition-colors whitespace-nowrap flex items-center gap-2 flex-row-reverse text-sm font-medium">
              <span>جدول الجلسات</span>
              <span className="bg-error-container text-error text-[10px] px-1.5 py-0.5 rounded-full font-bold">2</span>
            </button>
            <button className="px-8 py-4 text-on-surface-variant/50 hover:text-primary transition-colors whitespace-nowrap text-sm font-medium">
              تتبع التكاليف
            </button>
          </div>

          {/* Bento Grid Content */}
          <div className="grid grid-cols-12 gap-8">
            
            {/* Right Column: Details & Chronology */}
            <div className="col-span-8 space-y-8">
              
              {/* Case Overview Card */}
              <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-on-surface-variant/5 text-right">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-3 justify-end font-headline">
                  <span>تفاصيل النزاع</span>
                  <span className="w-1.5 h-6 bg-primary rounded-full"></span>
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-8 bg-surface p-4 rounded-xl border border-on-surface-variant/5">
                  تتعلق هذه القضية بنزاع حول تنفيذ عقد مقاولة رقم 402/2022 الموقع بتاريخ 5 مايو 2022. تدعي الجهة المدعية أن المدعى عليها قد تأخرت في تسليم مراحل المشروع (ب) و (ج) مما تسبب في أضرار مادية جسيمة. تم تقديم إشعار رسمي بالتقصير بتاريخ 12 سبتمبر، ولم يتم استلام رد مرضي حتى تاريخ رفع الدعوى.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-surface-container-low rounded-xl border-r-4 border-secondary border-y border-l border-y-on-surface-variant/5 border-l-on-surface-variant/5 shadow-sm">
                    <p className="text-xs text-on-surface-variant/60 mb-2">الطرف المقابل</p>
                    <p className="font-bold text-sm">مكتب القانون الدولي</p>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded-xl border-r-4 border-primary border-y border-l border-y-on-surface-variant/5 border-l-on-surface-variant/5 shadow-sm">
                    <p className="text-xs text-on-surface-variant/60 mb-2">المستشار المسؤول</p>
                    <p className="font-bold text-sm text-primary">أ. محمد العتيبي</p>
                  </div>
                </div>
              </section>

              {/* Document Quick View */}
              <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-on-surface-variant/5 text-right">
                <div className="flex justify-between items-center mb-6">
                  <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                    <span>عرض الكل</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <h3 className="text-xl font-bold font-headline">الوثائق الأخيرة</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="group flex items-center justify-between p-4 bg-surface hover:bg-surface-container-low rounded-xl transition-all border border-on-surface-variant/5 cursor-pointer">
                    <Download className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                    <div className="flex items-center gap-4 flex-row-reverse">
                      <div className="w-10 h-10 bg-error-container/20 rounded-lg flex items-center justify-center">
                        <FileBadge className="text-error w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">عقد المقاولة الأساسي.pdf</p>
                        <p className="text-[10px] text-on-surface-variant/50 mt-1">2.4 MB • 14 أكتوبر 2023</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="group flex items-center justify-between p-4 bg-surface hover:bg-surface-container-low rounded-xl transition-all border border-on-surface-variant/5 cursor-pointer">
                    <Download className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                    <div className="flex items-center gap-4 flex-row-reverse">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <FileText className="text-primary w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">مذكرة الدفاع الأولى.docx</p>
                        <p className="text-[10px] text-on-surface-variant/50 mt-1">450 KB • 02 نوفمبر 2023</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

            </div>

            {/* Left Column: Summary & Schedule */}
            <div className="col-span-4 space-y-8">
              
              {/* Financial Summary */}
              <section className="bg-primary text-white rounded-2xl p-8 shadow-xl shadow-primary/20 text-right overflow-hidden relative">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-br-full blur-2xl"></div>
                <h3 className="text-lg font-bold mb-8 font-headline relative z-10">الملخص المالي</h3>
                
                <div className="space-y-6 relative z-10">
                  <div>
                    <p className="text-xs text-white/70 mb-2">إجمالي الأتعاب المدفوعة</p>
                    <div className="flex justify-between items-end flex-row-reverse">
                      <p className="text-4xl font-extrabold tracking-tight">125,000</p>
                      <p className="text-sm font-medium text-white/90">ريال سعودي</p>
                    </div>
                  </div>
                  
                  <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-[78%] rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                  </div>
                  
                  <div className="flex justify-between text-xs font-medium text-white/80 flex-row-reverse">
                    <span>الميزانية المرصودة: 160k</span>
                    <span>78%</span>
                  </div>
                  
                  <button className="w-full bg-white text-primary hover:bg-surface transition-colors py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm">
                    <Wallet className="w-4 h-4" />
                    <span>تفاصيل الفواتير</span>
                  </button>
                </div>
              </section>

              {/* Upcoming Hearing Schedule */}
              <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-on-surface-variant/5 text-right">
                <h3 className="text-lg font-bold mb-6 font-headline">الجلسات القادمة</h3>
                
                <div className="space-y-6 relative before:absolute before:right-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-surface-container-high before:rounded-full">
                  <div className="relative pr-8">
                    <div className="absolute right-[10px] top-1 w-3 h-3 rounded-full bg-error ring-4 ring-white"></div>
                    <p className="text-xs text-error font-bold mb-1">الغد • 09:00 ص</p>
                    <p className="font-bold text-sm mb-1 text-on-surface">تقديم الرد النهائي</p>
                    <p className="text-[10px] text-on-surface-variant/50">القاعة رقم 4 - الدائرة الثانية</p>
                  </div>
                  
                  <div className="relative pr-8">
                    <div className="absolute right-[10px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-white shadow-sm"></div>
                    <p className="text-xs text-on-surface-variant/50 mb-1 font-medium">12 ديسمبر • 11:30 ص</p>
                    <p className="font-bold text-sm mb-1 text-on-surface">جلسة سماع الشهود</p>
                    <p className="text-[10px] text-on-surface-variant/50">القاعة الرئيسية</p>
                  </div>
                </div>
              </section>

              {/* Case Analytics (Mini Card) */}
              <section className="bg-on-surface text-surface rounded-2xl p-6 overflow-hidden relative shadow-lg text-right border border-on-surface-variant/20">
                <div className="relative z-10 flex flex-col justify-end">
                  <p className="text-[10px] opacity-70 mb-3 font-semibold">تقدير النجاح المتوقع</p>
                  <div className="flex items-center gap-3 justify-end flex-row-reverse mb-4">
                    <span className="text-5xl font-extrabold tracking-tight">84%</span>
                    <div className="bg-green-500/20 p-2 rounded-full pb-3">
                      <TrendingUp className="w-6 h-6 text-green-400" />
                    </div>
                  </div>
                  <p className="text-[10px] leading-relaxed text-surface/70 w-4/5 mx-auto text-right">
                    بناءً على السوابق القضائية المماثلة في الدائرة الثانية التجارية وفحص الذكاء الاصطناعي للمستندات.
                  </p>
                </div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl"></div>
              </section>

            </div>
          </div>
        </div>
      </main>

      {/* Contextual FAB */}
      <button className="fixed bottom-8 left-8 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-50 shadow-primary/30">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
