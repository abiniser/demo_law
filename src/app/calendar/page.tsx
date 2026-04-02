"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  MoreVertical,
  Filter
} from "lucide-react";

const events = [
  { id: 1, title: "جلسة نطق بالحكم - قضية #4421", time: "09:00 ص", date: 15, type: "urgent", location: "المحكمة العامة بالرياض" },
  { id: 2, title: "اجتماع مع موكل - شركة الوفاق", time: "11:30 ص", date: 15, type: "normal", location: "المكتب الرئيسي" },
  { id: 3, title: "تقديم مذكرة استئناف", time: "01:00 م", date: 16, type: "alert", location: "محكمة الاستئناف" },
  { id: 4, title: "جلسة تهيئة - نزاع تجاري", time: "10:00 ص", date: 18, type: "normal", location: "غرفة التحكيم" },
];

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState("أكتوبر 2024");
  
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const startDay = 2; // Offset for grid start

  return (
    <div className="flex h-screen overflow-hidden font-body bg-surface text-on-surface">
      <Sidebar />

      <main className="flex-1 mr-64 flex flex-col h-full overflow-hidden">
        <TopBar />

        <div className="p-8 overflow-y-auto custom-scrollbar flex-1 pb-24">
          <div className="flex justify-between items-end mb-8">
            <div className="text-right">
              <h2 className="text-3xl font-extrabold tracking-tight text-on-surface font-headline">التقويم القضائي</h2>
              <p className="text-on-surface-variant/60 mt-1 flex items-center justify-end gap-2">
                إدارة المواعيد والجلسات والمهل القانونية
                <Clock className="w-4 h-4" />
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex bg-surface-container-low p-1 rounded-xl border border-on-surface-variant/5">
                <button className="px-6 py-2 bg-white rounded-lg shadow-sm font-bold text-primary text-sm transition-all hover:bg-surface duration-300">شهر</button>
                <button className="px-6 py-2 rounded-lg font-medium text-on-surface-variant/60 text-sm hover:text-on-surface transition-all duration-300">أسبوع</button>
                <button className="px-6 py-2 rounded-lg font-medium text-on-surface-variant/60 text-sm hover:text-on-surface transition-all duration-300">يوم</button>
              </div>
              <button className="bg-primary text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                <Plus className="w-5 h-5" />
                <span>حدث جديد</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-8 h-fit">
            {/* Calendar Main Grid */}
            <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-on-surface-variant/5">
              <div className="flex justify-between items-center mb-8 flex-row-reverse">
                <h3 className="text-xl font-bold text-on-surface font-headline">{currentMonth}</h3>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-surface-container rounded-lg border border-on-surface-variant/10 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button className="p-2 hover:bg-surface-container rounded-lg border border-on-surface-variant/10 transition-colors">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-px bg-on-surface-variant/5 rounded-2xl overflow-hidden border border-on-surface-variant/5">
                {["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"].map((day) => (
                  <div key={day} className="bg-surface-container-low py-4 text-center text-xs font-bold text-on-surface-variant/60 uppercase tracking-wider">
                    {day}
                  </div>
                ))}
                
                {Array.from({ length: startDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="bg-surface-container-lowest h-32 p-3 opacity-30">
                    <span className="text-xs font-medium text-on-surface-variant/20">{28 + i}</span>
                  </div>
                ))}
                
                {days.map((day) => {
                  const hasEvents = events.filter(e => e.date === day);
                  const isToday = day === 15;
                  
                  return (
                    <div key={day} className={`bg-surface-container-lowest h-32 p-3 hover:bg-surface transition-all group relative border-[0.5px] border-on-surface-variant/5 cursor-pointer ${isToday ? 'ring-2 ring-primary ring-inset z-10' : ''}`}>
                      <div className="flex justify-between items-center mb-2">
                        <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold transition-all ${isToday ? 'bg-primary text-white shadow-md' : 'text-on-surface-variant group-hover:text-primary'}`}>
                          {day}
                        </span>
                        {hasEvents.length > 0 && (
                          <div className="flex gap-0.5">
                            {hasEvents.map((_, idx) => (
                              <div key={idx} className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-1 overflow-hidden">
                        {hasEvents.slice(0, 2).map((event) => (
                          <div key={event.id} className={`text-[10px] p-1.5 rounded-md truncate font-bold shadow-sm transition-all hover:scale-[1.02] border-r-2 ${
                            event.type === 'urgent' ? 'bg-error-container/20 text-error border-error' : 
                            event.type === 'alert' ? 'bg-tertiary-container/30 text-tertiary border-tertiary' : 
                            'bg-primary/5 text-primary border-primary'
                          }`}>
                            {event.title}
                          </div>
                        ))}
                        {hasEvents.length > 2 && (
                          <div className="text-[9px] text-on-surface-variant/40 font-bold px-1">+{hasEvents.length - 2} المزيد</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Event Details Panel */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <div className="bg-surface-container-low p-6 rounded-3xl shadow-sm border border-on-surface-variant/5">
                <div className="flex justify-between items-center mb-6 flex-row-reverse">
                  <h3 className="text-xl font-bold font-headline">أجندة اليوم</h3>
                  <button className="p-2 hover:bg-surface-container rounded-lg transition-colors">
                    <Filter className="w-5 h-5 text-on-surface-variant/60" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  {events.filter(e => e.date === 15).map((event) => (
                    <div key={event.id} className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm border border-on-surface-variant/5 hover:translate-x-[-4px] transition-all duration-300 group cursor-pointer">
                      <div className="flex justify-between items-start mb-3 flex-row-reverse">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          event.type === 'urgent' ? 'bg-error-container/30 text-error' : 'bg-primary/10 text-primary'
                        }`}>
                          {event.time}
                        </span>
                        <button className="opacity-20 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                      <h4 className="text-sm font-bold text-on-surface text-right mb-4">{event.title}</h4>
                      <div className="flex flex-col gap-2 items-end">
                        <div className="flex items-center gap-2 text-[10px] text-on-surface-variant/60">
                          <span>{event.location}</span>
                          <MapPin className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-4 mt-4 border-t border-dashed border-on-surface-variant/10 text-center">
                    <p className="text-xs text-on-surface-variant/40 font-medium">لا توجد مواعيد أخرى لهذا اليوم</p>
                  </div>
                </div>
              </div>

              {/* Quick Summary Stat Card */}
              <div className="bg-primary p-8 rounded-3xl relative overflow-hidden group shadow-xl shadow-primary/20">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white rounded-full blur-2xl"></div>
                </div>
                <div className="relative z-10 text-right">
                  <h4 className="text-white/60 text-xs font-bold mb-2">إجمالي الجلسات لهذا الشهر</h4>
                  <div className="flex items-baseline justify-end gap-2">
                    <span className="text-white text-4xl font-extrabold font-headline">42</span>
                    <span className="text-white/40 text-xs">+5 عن الشهر الماضي</span>
                  </div>
                  <button className="w-full mt-6 py-3 bg-white text-primary font-bold text-sm rounded-xl hover:-translate-y-1 transition-transform shadow-lg shadow-white/10">تحميل تقرير المواعيد</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
