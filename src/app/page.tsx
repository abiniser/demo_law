"use client";

import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { SummaryCard, CalendarItem } from "@/components/Dashboard/SummaryCard";
import { UpdateItem } from "@/components/Dashboard/UpdateItem";
import { FolderClock, ArrowLeftCircle, ChevronLeft, ChevronRight, LayoutDashboard } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden font-body">
      {/* Sidebar - Fixed Right */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 mr-64 flex flex-col h-full">
        {/* Top Navigation */}
        <TopBar />

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar pb-12 bg-surface">
          {/* Welcome Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-end gap-2"
          >
            <h2 className="text-4xl font-extrabold font-headline text-on-surface">صباح الخير يا مدير</h2>
            <p className="text-lg text-on-surface-variant/60">إليك ملخص للأعمال القانونية العاجلة لهذا اليوم</p>
          </motion.section>

          {/* Grid Layout */}
          <div className="grid grid-cols-12 gap-6">
            {/* Critical Dossier (الوثائق المهمة) */}
            <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-on-surface-variant/5">
              <div className="flex items-center justify-between mb-8">
                <a className="text-primary text-sm font-semibold flex items-center gap-2 hover:underline group" href="#">
                  <ArrowLeftCircle className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  عرض الكل
                </a>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold font-headline">الوثائق المهمة</h3>
                  <FolderClock className="text-primary w-6 h-6 fill-primary/10" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SummaryCard 
                  title="قضية استئناف - شركة الوفاء"
                  description="تحتاج هذه الوثيقة إلى مراجعة نهائية قبل موعد التقديم يوم غد الساعة 10 صباحاً."
                  status="urgent"
                  date="منذ ساعتين"
                  iconType="description"
                />
                <SummaryCard 
                  title="عقد الشراكة العقارية - جدة"
                  description="مراجعة البنود المتعلقة بفسخ التعاقد والشرط الجزائي في المادة الرابعة."
                  status="pending"
                  date="يوم أمس"
                  iconType="contract"
                />
              </div>
            </div>

            {/* Court Calendar (تقويم المحكمة) */}
            <div className="col-span-12 lg:col-span-4 bg-surface-container-low rounded-2xl p-6 border border-on-surface-variant/5 shadow-sm">
              <div className="flex items-center justify-end gap-3 mb-8">
                <h3 className="text-xl font-bold font-headline">تقويم المحكمة</h3>
                <LayoutDashboard className="text-primary w-6 h-6" />
              </div>

              <div className="space-y-6">
                <CalendarItem 
                  time="09:00 صباحاً"
                  title="جلسة استماع - محكمة الاحوال"
                  subtitle="رقم القضية: 4421/ب"
                  type="primary"
                />
                <CalendarItem 
                  time="11:30 صباحاً"
                  title="اجتماع صلح - مكتب المستشار"
                  subtitle="موكل: ناصر العتيبي"
                  type="gray"
                />
                <CalendarItem 
                  time="01:00 ظهراً"
                  title="تقديم مذكرة الدفاع - المحكمة الكلية"
                  subtitle="الموعد النهائي للتقديم"
                  type="error"
                />
              </div>

              <button className="w-full mt-10 py-3 bg-white text-on-surface border border-on-surface-variant/10 rounded-xl text-sm font-semibold hover:bg-surface-container transition-all active:scale-[0.98] shadow-sm">
                تحميل التقويم الكامل
              </button>
            </div>

            {/* Updates Section */}
            <div className="col-span-12 bg-surface-container-low/50 rounded-2xl p-8 border border-on-surface-variant/5">
              <div className="flex items-center justify-between mb-10">
                <div className="flex gap-3">
                  <button className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
                    <ChevronLeft className="w-5 h-5 text-on-surface-variant" />
                  </button>
                  <button className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
                    <ChevronRight className="w-5 h-5 text-on-surface-variant" />
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold font-headline">آخر تحديثات السجل</h3>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <UpdateItem 
                  time="منذ 15 دقيقة"
                  title="تغيير حالة القضية"
                  description='تم تحديث حالة قضية "المنشآت الحديثة" إلى **مغلقة** بعد صدور الحكم النهائي.'
                  author="سارة منصور"
                  authorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuAgLsxh4RefKUGtwtF3DjHBQPZvWQh4t7AeMHR1iXq0f93Z2AljUONa5WWZuioy93ch-LZ233DjFjMOAIydtlNjURplSJJ4lx5fXXlgY_6mXOu8GVt9VZmGz7EGmqA1ZFRS2Qo6vkAA_MolRh6AlMTc0WWMnONDEZ95gxBekWhSrG62Ud5HrrKx2hfJ7oh1M9dxN-c0B5x7RepPgJmAv46XoQbKABav4P__mZY4wZnPc-X5e3bw3Xp8bOhIeS6nMTrGNWfIjaB64upj"
                  type="status"
                />
                <UpdateItem 
                  time="منذ 45 دقيقة"
                  title="إضافة مستند جديد"
                  description="تم رفع تقرير الخبير المحاسبي الملحق بقضية النزاع الضريبي رقم 889."
                  author="خالد إبراهيم"
                  authorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuCAnF_NeXFw98P6WKdGUv-xfTA6MJR5ELJbYaPT92TDXzsM9m_vJ_DDzI6zK5JaL2fdVdYBGLR4PsvPC5D9vhtf2qcSQ_VQTkpyP7wDkZ_4pvejicIQ5Jl875KW1OHAL-mfV8lwzkZrt_L-jcmd3exFYopcn9nfTe195aDbHAcuLpYOV_pSqR9ou_C7kLbYcojaBbxLoY2g0Y6b0doENpF8EATXLeOulXQlkNo4kHIsDqN84eQZ_hSj67RiyYRj78XHQHq4qke4xWi9"
                  type="file"
                />
                <UpdateItem 
                  time="منذ ساعة"
                  title="ملاحظة جديدة"
                  description='أهمية قصوى: الموكل يرفض التسوية الودية ويصر على المتابعة القضائية.'
                  author="أحمد المنصور"
                  authorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuD_BDjWvgG9ZYvpwEaWmjGMcLvugXRKOiNdSRLqYsE2gM9A2KqhtySBX3y0NlAhex91vQIdoqqlapz9iXqBHuMoAVa-rVmCYHtdpQRP9ZBq2VDIFSmlsyTKkOz9A8KY2UM1KcpFQM42UdZHk05ixZvw_pJE1dGCiybrBzRBAt20fm62Iz3YwOI24maGbfkblZbf2hLbWthQIhscLo-FOziUpjhRYU6fjMabthJ5f-Io7BKpCP46DtkrBrnIPKoRYNlsM4zZxLEc_EEY"
                  type="note"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
