"use client";

import React from "react";
import { FileText, FileSignature, History, Edit3 } from "lucide-react";

interface SummaryCardProps {
  title: string;
  description: string;
  status: "urgent" | "pending";
  date: string;
  iconType: "description" | "contract";
}

export function SummaryCard({ title, description, status, date, iconType }: SummaryCardProps) {
  const Icon = iconType === "description" ? FileText : FileSignature;
  const statusColor = status === "urgent" ? "bg-error-container text-error" : "bg-secondary-container text-secondary";
  const statusText = status === "urgent" ? "عاجل جداً" : "قيد الانتظار";

  return (
    <div className="bg-surface-container-low rounded-xl p-5 hover:bg-surface-container transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 group shadow-sm border border-on-surface-variant/5 cursor-pointer">
      <div className="flex items-start justify-between mb-4">
        <span className={`px-3 py-1 ${statusColor} text-[10px] rounded-full font-bold`}>
          {statusText}
        </span>
        <Icon className="w-5 h-5 text-on-surface-variant/40 group-hover:text-primary transition-colors" />
      </div>
      <h4 className="font-bold text-on-surface mb-1 text-right">{title}</h4>
      <p className="text-xs text-on-surface-variant/60 text-right mb-4 leading-relaxed line-clamp-2">
        {description}
      </p>
      <div className="flex items-center justify-end gap-2 pt-4 border-t border-on-surface-variant/10">
        <span className="text-[10px] text-on-surface-variant/40">آخر تعديل: {date}</span>
        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
          {iconType === "description" ? <Edit3 className="w-3 h-3 text-primary" /> : <History className="w-3 h-3 text-primary" />}
        </div>
      </div>
    </div>
  );
}

interface CalendarItemProps {
  time: string;
  title: string;
  subtitle: string;
  type: "primary" | "gray" | "error";
}

export function CalendarItem({ time, title, subtitle, type }: CalendarItemProps) {
  const typeStyles = {
    primary: "before:bg-primary text-primary",
    gray: "before:bg-on-surface-variant/30 text-on-surface-variant/50",
    error: "before:bg-error text-error",
  };

  return (
    <div className={`relative pr-6 before:absolute before:right-0 before:top-0 before:bottom-0 before:w-1 before:rounded-full ${typeStyles[type]} transition-transform duration-300 ease-out hover:-translate-x-1 cursor-pointer`}>
      <p className="text-xs font-bold mb-1">{time}</p>
      <h4 className="font-bold text-sm text-on-surface">{title}</h4>
      <p className="text-[10px] text-on-surface-variant/40">{subtitle}</p>
    </div>
  );
}
