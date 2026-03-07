"use client";
import { useState } from "react";
import { Briefcase, ChevronLeft, LocateIcon, MapPin, Upload } from "lucide-react";
import HiringPipeline from "@/components/job/HiringPipeline";
import CandidateList from "@/components/job/CandidateSection";
import JobDescription from "@/components/job/JobDescription";
import UploadModal from "@/components/job/UploadModel";
import { JobDetails, Candidate } from "@/types/job";
import { LocationCity } from "@mui/icons-material";

export default function JobPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Using your JobDetails Interface
  const [job, setJob] = useState<JobDetails>({
    id: 101,
    title: "Full Stack Developer",
    department: "Engineering",
    status: "Active",
    posted: "5 hours ago",
    aiMatch: 80,
    candidates: 1,
    location: "Delhi",
    type: "PART_TIME",
    experience: "0-1 years",
    autoShortlist: 80,
    skills: ["React", "Node.js", "TypeScript", "AWS", "Python"],
    description: "We are seeking a highly motivated and experienced Full Stack Engineer to join our growing technology team. You will be responsible for building scalable web applications.",
    pipeline: [
      { stage: "Job Posted", count: 1, status: "active" },
      { stage: "Applicants", count: 1, status: "default" },
      { stage: "Shortlisted", count: 0, status: "default" },
      { stage: "Voice Call", count: 0, status: "locked" },
      { stage: "AI Interview", count: 0, status: "locked" },
      { stage: "HR Round", count: 0, status: "locked" },
    ]
  });

  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: 1, name: "Rahul Sharma", email: "rahul@example.com", aiScore: 92, status: "Shortlisted" }
  ]);

  const [processingIds, setProcessingIds] = useState<number[]>([]);

  const handleUpload = (fileNames: string[]) => {
    const newCandidates: Candidate[] = fileNames.map((name, i) => ({
      id: Date.now() + i,
      name: "Scanning...",
      email: name.toLowerCase().replace(/\s/g, '') + "@example.com",
      aiScore: 0,
      status: "Processing"
    }));

    setCandidates(prev => [...newCandidates, ...prev]);
    setProcessingIds(prev => [...prev, ...newCandidates.map(c => c.id)]);

    // Simulate AI Scan
    setTimeout(() => {
      setCandidates(prev => prev.map(c => 
        newCandidates.find(nc => nc.id === c.id) 
        ? { ...c, name: "New Applicant", aiScore: Math.floor(Math.random() * 30) + 65, status: "Applicants" } 
        : c
      ));
      setProcessingIds([]);
    }, 3000);
  };

  return (
    <div className="min-h-screen   space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="text-slate-500 flex cursor-pointer hover:text-emerald-500 transition-colors">
          <ChevronLeft />
          <span>back</span>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-black text-slate-900 italic tracking-tight">{job.title}</h1>
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-emerald-200">{job.status}</span>
            </div>
            <div className="flex gap-5 mt-3">
            <p className="text-slate-400 text-sm font-medium  flex items-center gap-2"><MapPin className="text-red-500"/> {job.location} </p>
            <p className="text-slate-400 text-sm font-medium  flex items-center gap-2"><Briefcase className="text-green-500"/> {job.type.replace('_', ' ')}</p>

            </div>
          </div>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-emerald-100 transition-all active:scale-95">
          <Upload size={18} /> Upload Resume
        </button>
      </header>

      <HiringPipeline pipeline={job.pipeline} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <JobDescription job={job} />
        </div>
        <div className="lg:col-span-2">
          <CandidateList candidates={candidates} processingIds={processingIds} />
        </div>

      </div>

      <UploadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onUpload={handleUpload} />
    </div>
  );
}