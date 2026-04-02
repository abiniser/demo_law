"use client";

import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { 
  Bot, 
  Send, 
  Paperclip, 
  History, 
  Bookmark, 
  Trash2, 
  ShieldCheck, 
  FileSearch, 
  AlertTriangle, 
  Edit, 
  Scale,
  Verified
} from "lucide-react";
import { motion } from "framer-motion";

export default function AIAssistant() {
  return (
    <div className="flex h-screen overflow-hidden font-body bg-surface">
      {/* Primary Navigation Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 mr-64 flex flex-col h-full overflow-hidden">
        <TopBar />

        <div className="flex flex-1 overflow-hidden">
          {/* Recent Conversations Sidebar (Left in LTR, Right in RTL) */}
          <aside className="w-80 bg-surface-container-low p-6 flex flex-col gap-8 border-l border-on-surface-variant/5">
            <section>
              <div className="flex flex-row-reverse items-center justify-between mb-4">
                <h3 className="font-headline font-bold text-on-surface">المحادثات الأخيرة</h3>
                <History className="w-4 h-4 text-on-surface-variant/50" />
              </div>
              <div className="space-y-3">
                {[
                  { title: "قضية شركة الاتحاد للتجارة", time: "منذ ساعتين", tag: "تحليل عقود" },
                  { title: "مراجعة اتفاقية التوظيف", time: "يوم أمس", tag: "استشارة عمالية" },
                  { title: "طلب تعديل لائحة دعوى", time: "٢ فبراير", tag: "صياغة قانونية" },
                ].map((chat, i) => (
                  <div key={i} className={`p-3 rounded-lg hover:bg-surface-container cursor-pointer group transition-all ${i === 0 ? "bg-surface-container-lowest border-r-2 border-primary shadow-sm" : ""}`}>
                    <p className={`text-right text-sm font-bold mb-1 ${i === 0 ? "text-primary" : "text-on-surface-variant"}`}>{chat.title}</p>
                    <div className="flex flex-row-reverse justify-between text-[10px] text-on-surface-variant/40">
                      <span>{chat.time}</span>
                      <span>{chat.tag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex-1 flex flex-col overflow-hidden">
              <div className="flex flex-row-reverse items-center justify-between mb-4">
                <h3 className="font-headline font-bold text-on-surface">ملخصات محفوظة</h3>
                <Bookmark className="w-4 h-4 text-on-surface-variant/50 fill-on-surface-variant/10" />
              </div>
              <div className="space-y-4 overflow-y-auto hide-scrollbar flex-1 pb-4">
                {[
                  { title: "تقرير مخاطر نظام الإفلاس الجديد", date: "١٥ يناير ٢٠٢٤", progress: 70, type: "ملخص تنفيذي" },
                  { title: "مقارنة بين القانون الكويتي والسعودي", date: "١٠ يناير ٢٠٢٤", type: "مقارنة قانونية" },
                ].map((item, i) => (
                  <div key={i} className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-on-surface-variant/5 group hover:shadow-md transition-all">
                    <div className="flex flex-row-reverse justify-between items-start mb-2">
                      <span className="px-2 py-1 bg-secondary-container/20 text-secondary rounded text-[10px] font-bold">{item.type}</span>
                      <button className="text-on-surface-variant/20 hover:text-error transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h4 className="text-right text-sm font-bold mb-2">{item.title}</h4>
                    {item.progress && (
                      <div className="h-1 w-full bg-surface-container-low rounded-full mb-3 overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${item.progress}%` }}></div>
                      </div>
                    )}
                    <div className="flex flex-row-reverse items-center gap-2 text-[10px] text-on-surface-variant/40">
                      <span>تم الحفظ في {item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-auto p-4 bg-primary/5 rounded-xl border border-primary/10">
              <div className="flex flex-row-reverse items-center gap-3 mb-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold text-primary">المساحة السحابية مؤمنة</span>
              </div>
              <p className="text-[10px] text-on-surface-variant/60 text-right leading-relaxed">يتم تشفير جميع المحادثات والملخصات لضمان سرية البيانات القانونية.</p>
            </div>
          </aside>

          {/* Main Chat Area */}
          <main className="flex-1 p-8 flex flex-col h-full bg-surface overflow-hidden">
            <div className="mb-8 text-right">
              <h1 className="text-3xl font-extrabold text-on-surface font-headline mb-2">المساعد القانوني الذكي</h1>
              <p className="text-on-surface-variant/60">جاهز لمساعدتك في تحليل القضايا، صياغة العقود، ومراجعة المخاطر.</p>
            </div>

            {/* Chat Container */}
            <div className="flex-1 bg-surface-container-lowest rounded-2xl shadow-sm overflow-hidden flex flex-col relative border border-on-surface-variant/10">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
                {/* AI Message */}
                <div className="flex flex-row-reverse items-start gap-4 max-w-2xl ml-auto">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="bg-surface-container-low p-5 rounded-2xl rounded-tr-none text-on-surface leading-relaxed shadow-sm">
                    <p className="mb-3">مرحباً بك في المحرر الحديث. أنا مساعدك الرقمي المتخصص في الأنظمة القانونية العربية.</p>
                    <p>كيف يمكنني مساعدتك في مهامك القانونية اليوم؟</p>
                  </div>
                </div>

                {/* User Message */}
                <div className="flex items-start gap-4 max-w-2xl">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                    <img 
                      alt="User" 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJIMF4_S762eMQ8LJ-4NBwuGlLcMvc8UN8VowBuSVWnv_elthkUnzbFva_J4OSybNSZyWs2mtoPKBYOvErJtowXW9k8oERav9R4E9z6eldA-NvExMkCFbD6GsMQ1Xr3SAz1Q4HNCXUF1YfnuI5JJXGrn5eh6_wDrV2gX4QdTFYj_7qf9TuDLOHJy6JWwLyoxM_ykWFWU4ExRlmgbGfjyYNipT19qEdNDqmABKKkNdVNIj3irpiRAayqMhL8zQoBq-C57_0iUzeVCbU"
                    />
                  </div>
                  <div className="bg-primary text-white p-5 rounded-2xl rounded-tl-none shadow-md">
                    <p>أحتاج إلى مراجعة سريعة للمخاطر في عقد التوريد رقم 4421 مع التركيز على بنود القوة القاهرة.</p>
                  </div>
                </div>

                {/* AI response with structured content */}
                <div className="flex flex-row-reverse items-start gap-4 max-w-3xl ml-auto">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="bg-surface-container-low p-6 rounded-2xl rounded-tr-none text-on-surface shadow-sm w-full border border-primary/5">
                    <div className="flex flex-row-reverse items-center gap-2 mb-4 text-primary font-bold">
                      <Verified className="w-4 h-4" />
                      <span>تحليل عقد التوريد #4421</span>
                    </div>
                    <div className="space-y-4 text-right">
                      <div className="bg-surface-container-lowest p-4 rounded-lg border-r-4 border-error">
                        <h4 className="font-bold text-sm mb-1 text-on-surface">خطر مرتفع: بند القوة القاهرة</h4>
                        <p className="text-sm text-on-surface-variant/60 leading-relaxed">البند الحالي لا يغطي حالات الجوائح الصحية العالمية بشكل صريح، مما قد يشكل خطراً قانونياً.</p>
                      </div>
                      <div className="bg-surface-container-lowest p-4 rounded-lg border-r-4 border-primary">
                        <h4 className="font-bold text-sm mb-1 text-on-surface">توصية الصياغة</h4>
                        <p className="text-sm text-on-surface-variant/60 leading-relaxed">يُنصح بإضافة عبارة "بما في ذلك الأوبئة والجوائح الصحية" لضمان الشمولية.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="p-6 bg-surface-container-low/50 backdrop-blur-md border-t border-on-surface-variant/10">
                <div className="flex flex-row-reverse items-center gap-3 mb-6 overflow-x-auto pb-2 hide-scrollbar">
                  {[
                    { text: "تلخيص القضية #4421", icon: FileSearch },
                    { text: "فحص مخاطر المواعيد", icon: AlertTriangle },
                    { text: "صياغة بند عدم إفصاح", icon: Edit },
                    { text: "البحث في السوابق", icon: Scale },
                  ].map((chip, i) => (
                    <button key={i} className="whitespace-nowrap px-4 py-2 bg-surface-container-lowest hover:bg-primary/5 border border-on-surface-variant/10 rounded-full text-sm font-medium text-on-surface-variant hover:text-primary transition-all flex items-center gap-2 shadow-sm">
                      <chip.icon className="w-4 h-4" />
                      {chip.text}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <textarea 
                    className="w-full bg-surface-container-lowest border-none rounded-2xl px-14 py-4 text-right focus:ring-2 focus:ring-primary shadow-sm min-h-[60px] max-h-48 resize-none transition-all placeholder:text-on-surface-variant/30"
                    placeholder="اكتب استفسارك القانوني هنا..."
                    rows={1}
                  />
                  <button className="absolute left-3 top-1/2 -translate-y-1/2 p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                    <Send className="w-5 h-5" />
                  </button>
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-on-surface-variant/40 hover:text-primary transition-all">
                    <Paperclip className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
