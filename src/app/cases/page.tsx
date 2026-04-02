"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { 
  Filter, 
  Download, 
  TrendingUp, 
  MoreHorizontal, 
  Calendar, 
  AlertCircle 
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const casesData = [
  {
    id: "#CAS-2024-089",
    title: "نزاع الملكية الفكرية - تك",
    client: "المدعي: شركة التقنية الحديثة",
    branch: "فرع الرياض",
    status: "تحت المراجعة",
    statusColor: "bg-blue-100 text-blue-700 border-blue-200",
    date: "14 مايو 2024",
    budget: "450,000 ر.س",
    urgent: false
  },
  {
    id: "#CAS-2024-112",
    title: "تصفية العقارات الدولية",
    client: "المدعى عليه: مجموعة العالي",
    branch: "فرع دبي",
    status: "عاجل",
    statusColor: "bg-error-container text-error border-error/20",
    date: "غداً، 10:00 ص",
    budget: "1,200,000 ر.س",
    urgent: true
  },
  {
    id: "#CAS-2023-954",
    title: "اتفاقية توريد الخدمات",
    client: "المدعي: مؤسسة النور",
    branch: "المركز الرئيسي",
    status: "مغلق",
    statusColor: "bg-tertiary-container/20 text-tertiary border-tertiary/20",
    date: "---",
    budget: "85,000 ر.س",
    urgent: false
  },
  {
    id: "#CAS-2024-005",
    title: "إعادة هيكلة القوى العاملة",
    client: "الاستشارة: شركة الخليج",
    branch: "فرع جدة",
    status: "نشط",
    statusColor: "bg-green-100 text-green-700 border-green-200",
    date: "22 مايو 2024",
    budget: "210,000 ر.س",
    urgent: false
  }
];

export default function CaseRegistry() {
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState("الكل");

  const filteredCases = activeFilter === "الكل" 
    ? casesData 
    : casesData.filter(c => c.status === activeFilter);

  return (
    <div className="flex h-screen overflow-hidden font-body bg-surface">
      <Sidebar />

      <div className="flex-1 mr-64 flex flex-col h-full overflow-hidden">
        <TopBar />

        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-on-surface mb-2 font-headline">سجل القضايا المركزية</h2>
              <p className="text-on-surface-variant/60">نظرة شاملة على جميع النزاعات القانونية النشطة والمعلقة</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <button 
                  onClick={() => setShowFilter(!showFilter)}
                  className="bg-surface-container-lowest text-on-surface-variant px-5 py-2.5 rounded-lg flex items-center gap-2 font-semibold hover:bg-surface-container transition-colors shadow-sm"
                >
                  <Filter className="w-5 h-5" />
                  <span>تصفية</span>
                  {activeFilter !== "الكل" && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full ring-2 ring-white"></span>
                  )}
                </button>

                {showFilter && (
                  <div className="absolute top-12 -right-2 w-48 bg-white border border-on-surface-variant/10 shadow-xl rounded-xl p-2 z-50 text-right animate-in fade-in slide-in-from-top-2">
                    <button onClick={() => { setActiveFilter('الكل'); setShowFilter(false); }} className={`block w-full text-right px-4 py-2 rounded-lg transition-colors ${activeFilter === 'الكل' ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-surface-container'}`}>جميع القضايا</button>
                    <button onClick={() => { setActiveFilter('تحت المراجعة'); setShowFilter(false); }} className={`block w-full text-right px-4 py-2 rounded-lg transition-colors ${activeFilter === 'تحت المراجعة' ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-surface-container'}`}>تحت المراجعة</button>
                    <button onClick={() => { setActiveFilter('عاجل'); setShowFilter(false); }} className={`block w-full text-right px-4 py-2 rounded-lg transition-colors ${activeFilter === 'عاجل' ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-surface-container'}`}>عاجل</button>
                    <button onClick={() => { setActiveFilter('نشط'); setShowFilter(false); }} className={`block w-full text-right px-4 py-2 rounded-lg transition-colors ${activeFilter === 'نشط' ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-surface-container'}`}>نشط</button>
                    <button onClick={() => { setActiveFilter('مغلق'); setShowFilter(false); }} className={`block w-full text-right px-4 py-2 rounded-lg transition-colors ${activeFilter === 'مغلق' ? 'bg-primary/10 text-primary font-bold' : 'hover:bg-surface-container'}`}>مغلق</button>
                  </div>
                )}
              </div>
              <button className="bg-surface-container-lowest text-on-surface-variant px-5 py-2.5 rounded-lg flex items-center gap-2 font-semibold hover:bg-surface-container transition-colors shadow-sm">
                <Download className="w-5 h-5" />
                <span>تصدير البيانات</span>
              </button>
            </div>
          </div>

          {/* Bento Stats Grid */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-1 shadow-sm border border-on-surface-variant/5">
              <span className="text-on-surface-variant/60 text-sm">إجمالي القضايا</span>
              <span className="text-2xl font-bold text-primary">1,284</span>
              <span className="text-xs text-green-600 mt-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +12% الشهر الحالي
              </span>
            </div>
            
            <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-1 shadow-sm border border-on-surface-variant/5">
              <span className="text-on-surface-variant/60 text-sm">جلسات هذا الأسبوع</span>
              <span className="text-2xl font-bold text-on-surface">42</span>
              <span className="text-xs text-on-surface-variant/60 mt-2">6 جلسات اليوم</span>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-1 shadow-sm border border-on-surface-variant/5">
              <span className="text-on-surface-variant/60 text-sm">تحصيل الميزانية</span>
              <span className="text-2xl font-bold text-on-surface">84%</span>
              <div className="w-full bg-surface-container h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-primary w-[84%] h-full rounded-full"></div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col gap-1 shadow-sm border border-on-surface-variant/5">
              <span className="text-on-surface-variant/60 text-sm">التنبيهات العاجلة</span>
              <span className="text-2xl font-bold text-error">3</span>
              <span className="text-xs text-error mt-2 font-bold underline cursor-pointer hover:opacity-80">مراجعة الآن</span>
            </div>
          </div>

          {/* Modern Table Interface */}
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-on-surface-variant/5">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-on-surface-variant/10">
                  <th className="px-6 py-4 font-bold text-on-surface-variant/60 text-sm">معرف القضية</th>
                  <th className="px-6 py-4 font-bold text-on-surface-variant/60 text-sm">العنوان</th>
                  <th className="px-6 py-4 font-bold text-on-surface-variant/60 text-sm">التابعة</th>
                  <th className="px-6 py-4 font-bold text-on-surface-variant/60 text-sm">الحالة</th>
                  <th className="px-6 py-4 font-bold text-on-surface-variant/60 text-sm">الجلسة القادمة</th>
                  <th className="px-6 py-4 font-bold text-on-surface-variant/60 text-sm">الميزانية</th>
                  <th className="px-6 py-4 font-bold text-on-surface-variant/60 text-sm text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-on-surface-variant/5">
                {filteredCases.map((c, i) => (
                  <tr key={i} className="hover:bg-surface-container-low transition-colors group">
                    <td className="px-6 py-5 font-mono text-sm text-primary font-bold">
                      <Link href={`/cases/details`} className="hover:underline">{c.id}</Link>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-bold text-on-surface">{c.title}</div>
                      <div className="text-xs text-on-surface-variant/60 mt-0.5">{c.client}</div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="bg-secondary-container/30 text-secondary px-3 py-1 rounded-full text-xs font-semibold">
                        {c.branch}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${c.statusColor}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm">
                      {c.date === "---" ? (
                        <span className="text-on-surface-variant/40">---</span>
                      ) : (
                        <div className={`flex items-center gap-2 ${c.urgent ? 'text-error font-bold' : ''}`}>
                          {c.urgent ? <AlertCircle className="w-4 h-4" /> : <Calendar className="w-4 h-4 text-on-surface-variant/60" />}
                          {c.date}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-5 font-bold text-on-surface">{c.budget}</td>
                    <td className="px-6 py-5 text-center">
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-on-surface-variant hover:text-primary transition-all">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="px-6 py-4 bg-surface-container flex justify-between items-center text-sm font-body border-t border-on-surface-variant/10">
              <div className="text-on-surface-variant/60">عرض 1-4 من أصل 1,284 قضية</div>
              <div className="flex gap-2">
                <button className="px-4 py-1.5 border border-on-surface-variant/20 text-on-surface-variant rounded-lg hover:bg-surface-container-lowest transition-colors">السابق</button>
                <button className="px-4 py-1.5 bg-primary text-white rounded-lg">1</button>
                <button className="px-4 py-1.5 border border-on-surface-variant/20 text-on-surface-variant rounded-lg hover:bg-surface-container-lowest transition-colors">2</button>
                <button className="px-4 py-1.5 border border-on-surface-variant/20 text-on-surface-variant rounded-lg hover:bg-surface-container-lowest transition-colors">3</button>
                <span className="px-2 py-1.5 text-on-surface-variant/40">...</span>
                <button className="px-4 py-1.5 border border-on-surface-variant/20 text-on-surface-variant rounded-lg hover:bg-surface-container-lowest transition-colors">التالي</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
