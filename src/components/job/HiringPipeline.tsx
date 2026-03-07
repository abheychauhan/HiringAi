"use client";
import { motion } from "framer-motion";
import { Briefcase, Users, CheckCircle, Phone, Monitor, UserCheck, Lock, Check } from "lucide-react";
import { Pipeline } from "@/types/job";

const ICONS: Record<string, any> = {
  "Job Posted": Briefcase, "Applicants": Users, "Shortlisted": CheckCircle,
  "Voice Call": Phone, "AI Interview": Monitor, "HR Round": UserCheck
};

const COLORS: Record<string, string> = {
  "Job Posted": "bg-emerald-500", "Applicants": "bg-blue-600", "Shortlisted": "bg-purple-600",
  "Voice Call": "bg-amber-500", "AI Interview": "bg-pink-500", "HR Round": "bg-cyan-500"
};

export default function HiringPipeline({ pipeline }: { pipeline: Pipeline[] }) {
  return (
    <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        {pipeline.map((p, i) => {
          const isLocked = p.status === "locked" || p.count === 0;
          const Icon = ICONS[p.stage];
          
          return (
            <motion.div key={i} whileHover={{ y: -5 }} className="flex flex-col items-center gap-3">
              <div className={`relative w-full aspect-square rounded-[2rem] flex items-center justify-center border-2 transition-all duration-500
                ${isLocked ? 'bg-slate-50 border-dashed border-slate-500 grayscale opacity-40' : `${COLORS[p.stage]} border-transparent shadow-lg shadow-black/5`}`}>
                <Icon size={32} className={isLocked ? 'text-slate-500' : 'text-white'} />
                <div className="absolute -top-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-xl border border-slate-100">
                  {isLocked ? <Lock size={12} className="text-slate-500" /> : <Check size={14} className="text-emerald-500" strokeWidth={4} />}
                </div>
              </div>
              <p className={`text-[13px] font-bold ${isLocked ? 'text-slate-300' : 'text-slate-800'}`}>{p.stage}</p>
              <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded border 
                ${isLocked ? 'bg-slate-50 text-slate-300 border-slate-200' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                {isLocked ? 'Locked' : `${p.count} Applied`}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}