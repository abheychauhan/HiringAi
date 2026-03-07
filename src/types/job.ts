export type JobStatus = "Active" | "Closed";

export interface Job {
  id: number;
  title: string;
  department: string;
  status: JobStatus;
  posted: string;
  aiMatch: number;
  candidates: number;
}

export interface Candidate {
  id: number;
  name: string;
  email: string;
  aiScore: number;
  status: string;
}

export type PipelineStage =
  | "Job Posted"
  | "Applicants"
  | "Shortlisted"
  | "Voice Call"
  | "AI Interview"
  | "HR Round";

export interface Pipeline {
  stage: PipelineStage;
  count: number;
  status: "active" | "locked" | "default";
}

export interface JobDetails extends Job {
  location: string;
  type: string;
  description: string;
  experience: string;
  autoShortlist: number;
  skills: string[];
  pipeline: Pipeline[];
}