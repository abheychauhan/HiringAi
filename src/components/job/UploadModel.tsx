"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (fileNames: string[]) => void;
}

export default function UploadModal({ isOpen, onClose, onUpload }: UploadModalProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    const names = selectedFiles.map(f => f.name);
    onUpload(names);
    setSelectedFiles([]); // Clear after upload
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop with Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100"
          >
            <div className="p-8">
              {/* Header */}
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Upload Resumes</h2>
                  <p className="text-slate-400 text-sm font-medium">Add multiple files for AI candidate scoring</p>
                </div>
                <button 
                  onClick={onClose} 
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Drag & Drop Zone */}
              <label 
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => { e.preventDefault(); setIsDragging(false); /* handle drop logic here */ }}
                className={`relative flex flex-col items-center justify-center w-full h-56 border-2 border-dashed rounded-[2rem] cursor-pointer transition-all duration-300
                  ${isDragging 
                    ? 'border-emerald-500 bg-emerald-50/50' 
                    : 'border-slate-200 hover:border-emerald-400 hover:bg-slate-50'
                  }`}
              >
                <div className="flex flex-col items-center justify-center">
                  <motion.div 
                    animate={isDragging ? { y: -10 } : { y: 0 }}
                    className="p-5 bg-emerald-100 rounded-2xl mb-4"
                  >
                    <Upload className="text-emerald-600" size={32} strokeWidth={1.5} />
                  </motion.div>
                  <p className="text-slate-900 font-bold">Click to upload or drag and drop</p>
                  <p className="text-slate-400 text-xs mt-1 font-medium">Support: PDF, DOCX (Max 10MB per file)</p>
                </div>
                <input type="file" multiple className="hidden" onChange={handleFileChange} accept=".pdf,.docx" />
              </label>

              {/* Selected Files List */}
              <div className="mt-8 space-y-3 max-h-52 overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence initial={false}>
                  {selectedFiles.map((file, i) => (
                    <motion.div
                      key={file.name + i}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          <FileText size={18} className="text-slate-400" />
                        </div>
                        <div className="max-w-[200px] sm:max-w-[300px]">
                          <p className="text-sm font-bold text-slate-700 truncate">{file.name}</p>
                          <p className="text-[10px] text-slate-400 font-black uppercase">{(file.size / 1024).toFixed(1)} KB</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFile(i)}
                        className="p-1.5 text-slate-300 hover:text-rose-500 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Action Button */}
              <div className="mt-8 flex gap-3">
                <button 
                  onClick={onClose}
                  className="flex-1 py-4 font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  disabled={selectedFiles.length === 0}
                  onClick={handleSubmit}
                  className="flex-[2] py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-xl shadow-emerald-200 hover:bg-emerald-700 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={18} />
                  Process {selectedFiles.length} Candidates
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}