"use client";
import { Search, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Candidate } from "@/types/job";

export default function CandidateList({ candidates, processingIds }: { candidates: Candidate[], processingIds: number[] }) {
  return (
    <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm h-full">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-xl font-bold text-slate-900">Candidates ({candidates.length})</h2>
        <div className="relative w-full sm:w-72">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="w-full pl-10 pr-4 py-3 bg-slate-100 text-slate-500 rounded-2xl text-sm outline-none" placeholder="Search candidates..." />
        </div>
      </div>

      <div className="space-y-4 h-100 overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {candidates.map((c) => {
            const isScanning = processingIds.includes(c.id);
            return (
              <motion.div key={c.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                className="flex flex-col md:flex-row justify-between items-center p-2 border border-slate-200 rounded-[1rem] bg-white hover:bg-slate-100/50 transition-all">
                <div className="flex items-center gap-2">
                  <div className={`w-12 h-12  rounded-full flex items-center justify-center font-bold ${isScanning ? 'bg-slate-100 text-slate-300' : 'bg-emerald-100 text-emerald-600'}`}>
                    {isScanning ? '?' : c.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className={`font-bold text-sm ${isScanning ? 'text-slate-400 italic' : 'text-slate-900'}`}>{c.name}</p>
                      {!isScanning && <span className="text-[9px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded font-black uppercase tracking-tighter border border-emerald-100">{c.status}</span>}
                    </div>
                    <p className="text-xs w-100 text-slate-400">{c.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 mt-4 md:mt-0">
                  {isScanning ? (
                    <div className="flex items-center gap-2 text-emerald-500 font-black text-[10px] animate-pulse tracking-widest italic">
                      <Loader2 size={16} className="animate-spin" /> SCANNING...
                    </div>
                  ) : (
                    <div className="p-5">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">AI Score</p>
                      <p className="text-emerald-600 font-black text-xl">{c.aiScore}%</p>
                    </div>
                  )}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <button className="bg-emerald-500 text-white p-2 rounded-xl text-xs font-bold shadow-lg shadow-emerald-300 active:scale-95">Shortlist</button>
                    <button className="bg-rose-500 text-white p-2 rounded-xl text-xs font-bold shadow-lg shadow-rose-300 active:scale-95">Reject</button>
                    <button className="bg-rose-500 text-white p-2 rounded-xl text-xs font-bold shadow-lg shadow-rose-300 active:scale-95">delete</button>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}