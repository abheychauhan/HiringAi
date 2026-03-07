"use client";
import { motion } from "framer-motion";
import { Target, Zap, Briefcase, Award } from "lucide-react";
import { JobDetails } from "@/types/job";

export default function JobDescription({ job }: { job: JobDetails }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm h-full flex flex-col"
    >
      {/* SECTION 1: HEADER & BIO */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-emerald-100 rounded-lg">
            <Briefcase size={18} className="text-emerald-600" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">Job Description</h2>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed font-medium">
          {job.description}
        </p>
      </div>

      <hr className="border-slate-50 mb-8" />

      {/* SECTION 2: AI PARAMETERS (Experience & Threshold) */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="flex items-center gap-2 mb-1">
            <Award size={14} className="text-slate-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Experience</span>
          </div>
          <p className="text-slate-900 font-bold text-sm">{job.experience}</p>
        </div>

        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 relative overflow-hidden group">
          <div className="flex items-center gap-2 mb-1">
            <Target size={14} className="text-emerald-500" />
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">AI Threshold</span>
          </div>
          <p className="text-emerald-700 font-black text-lg">{job.autoShortlist}%</p>
          {/* Subtle Decorative Icon */}
          <Zap size={40} className="absolute -right-2 -bottom-2 text-emerald-200/40 -rotate-12 group-hover:rotate-0 transition-transform duration-500" />
        </div>
      </div>

      {/* SECTION 3: SKILLS CLOUD */}
      <div>
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Required Skill Set</h3>
        <div className="flex flex-wrap gap-2">
          {job.skills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -2, backgroundColor: "#ECFDF5", borderColor: "#10B981", color: "#059669" }}
              className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-xl transition-all cursor-default shadow-sm shadow-black/5"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>


    </motion.div>
  );
}