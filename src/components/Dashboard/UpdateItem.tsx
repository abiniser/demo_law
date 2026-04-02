"use client";

import React from "react";
import { CheckCircle2, FileUp, AlertCircle } from "lucide-react";

interface UpdateItemProps {
  time: string;
  title: string;
  description: string;
  author: string;
  authorImage: string;
  type: "status" | "file" | "note";
}

export function UpdateItem({ time, title, description, author, authorImage, type }: UpdateItemProps) {
  const Icon = {
    status: CheckCircle2,
    file: FileUp,
    note: AlertCircle,
  }[type];

  const bgColor = {
    status: "bg-primary/5",
    file: "bg-secondary-container/10",
    note: "bg-error-container/10",
  }[type];

  const iconColor = {
    status: "text-primary",
    file: "text-secondary",
    note: "text-error",
  }[type];

  return (
    <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 border border-on-surface-variant/5 cursor-pointer">
      <div className="flex items-center justify-end gap-3 mb-4">
        <div className="text-right">
          <p className="text-[10px] text-on-surface-variant/40">{time}</p>
          <h5 className="text-sm font-bold">{title}</h5>
        </div>
        <div className={`w-10 h-10 ${bgColor} rounded-full flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </div>
      <p className="text-xs text-on-surface-variant/60 text-right leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex items-center justify-end">
        <img 
          alt={author} 
          className="w-6 h-6 rounded-full border border-surface shadow-sm" 
          src={authorImage}
        />
        <span className="text-[10px] mr-2 text-on-surface-variant/40">بواسطة {author}</span>
      </div>
    </div>
  );
}
