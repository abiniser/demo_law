"use client";

import React from "react";
import { X, Save, Gavel, Users, Info, Calendar, Paperclip, UploadCloud } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NewCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewCaseModal({ isOpen, onClose }: NewCaseModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden font-body"
        >
          {/* Header */}
          <div className="bg-primary p-6 text-white flex justify-between items-center flex-row-reverse">
            <div className="flex items-center gap-3 flex-row-reverse">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <PlusIcon className="w-6 h-6" />
              </div>
              <div className="text-right">
                <h3 className="text-xl font-bold font-headline">إضافة قضية جديدة</h3>
                <p className="text-white/60 text-xs">أدخل تفاصيل المنزاعة القانونية الجديدة</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Form */}
          <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-2 gap-6">
              {/* Case Title */}
              <div className="col-span-2 space-y-2 text-right">
                <label className="text-sm font-bold text-on-surface-variant flex items-center justify-end gap-2">
                  <span>عنوان القضية</span>
                  <Gavel className="w-4 h-4 text-primary" />
                </label>
                <input 
                  type="text" 
                  placeholder="مثال: نزاع عقاري - مشروع الملقا"
                  className="w-full px-4 py-3 bg-surface border border-on-surface-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-right"
                />
              </div>

              {/* Client Info */}
              <div className="space-y-2 text-right">
                <label className="text-sm font-bold text-on-surface-variant flex items-center justify-end gap-2">
                  <span>الموكل / الخصم</span>
                  <Users className="w-4 h-4 text-primary" />
                </label>
                <input 
                  type="text" 
                  placeholder="اسم الطرف المعني"
                  className="w-full px-4 py-3 bg-surface border border-on-surface-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-right"
                />
              </div>

              {/* Branch Selection */}
              <div className="space-y-2 text-right">
                <label className="text-sm font-bold text-on-surface-variant flex items-center justify-end gap-2">
                  <span>الفرع / التابعة</span>
                  <Info className="w-4 h-4 text-primary" />
                </label>
                <select className="w-full px-4 py-3 bg-surface border border-on-surface-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-right appearance-none">
                  <option>فرع الرياض الرئيسي</option>
                  <option>فرع جدة</option>
                  <option>مجموعة الكيانات الدولية</option>
                </select>
              </div>

              {/* Court Date */}
              <div className="space-y-2 text-right">
                <label className="text-sm font-bold text-on-surface-variant flex items-center justify-end gap-2">
                  <span>تاريخ أول جلسة</span>
                  <Calendar className="w-4 h-4 text-primary" />
                </label>
                <input 
                  type="date" 
                  className="w-full px-4 py-3 bg-surface border border-on-surface-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-right"
                />
              </div>

              {/* Budget */}
              <div className="space-y-2 text-right">
                <label className="text-sm font-bold text-on-surface-variant flex items-center justify-end gap-2">
                  <span>الميزانية التقديرية</span>
                  <span className="text-primary font-bold">ر.س</span>
                </label>
                <input 
                  type="number" 
                  placeholder="0.00"
                  className="w-full px-4 py-3 bg-surface border border-on-surface-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-right font-mono"
                />
              </div>

              {/* Description */}
              <div className="col-span-2 space-y-2 text-right">
                <label className="text-sm font-bold text-on-surface-variant flex items-center justify-end gap-2">
                  <span>وصف مختصر</span>
                </label>
                <textarea 
                  rows={2}
                  placeholder="تفاصيل إضافية عن القضية..."
                  className="w-full px-4 py-3 bg-surface border border-on-surface-variant/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-right resize-none"
                ></textarea>
              </div>

              {/* Attachments */}
              <div className="col-span-2 space-y-2 text-right">
                <label className="text-sm font-bold text-on-surface-variant flex items-center justify-end gap-2">
                  <span>المرفقات والوثائق</span>
                  <Paperclip className="w-4 h-4 text-primary" />
                </label>
                <div className="border-2 border-dashed border-on-surface-variant/10 rounded-2xl p-8 transition-all hover:border-primary/40 hover:bg-primary/5 cursor-pointer flex flex-col items-center justify-center gap-3 bg-surface group">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-on-surface">اسحب الملفات هنا أو اضغط للاختيار</p>
                    <p className="text-[10px] text-on-surface-variant/40 mt-1">PDF, DOCX, JPG (بحد أقصى 25 ميجابايت)</p>
                  </div>
                  <input type="file" className="hidden" multiple />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 bg-surface-container-low flex gap-3 justify-end">
            <button 
              onClick={onClose}
              className="px-6 py-2.5 text-on-surface-variant font-bold hover:bg-on-surface/5 rounded-xl transition-colors"
            >
              إلغاء
            </button>
            <button 
              className="px-8 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>حفظ القضية</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function PlusIcon(props: any) {
  return (
    <svg 
      fill="none" 
      viewBox="0 0 24 24" 
      strokeWidth={2.5} 
      stroke="currentColor" 
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  );
}
