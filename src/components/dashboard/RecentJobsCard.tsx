"use client";

import { Briefcase, ArrowRight } from "lucide-react";

interface Job {
  id: number;
  title: string;
  applicants: number;
  status: "Active" | "Closed";
}

interface RecentJobsCardProps {
  jobs: Job[];
}

export default function RecentJobsCard({ jobs }: RecentJobsCardProps) {
  return (
    <div className="bg-white flex-1  rounded-2xl shadow-lg hover:scale-101 transition ease   p-6 w-full h-full">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center gap-2">
          <Briefcase className="text-green-600" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">
            Recent Jobs
          </h3>
        </div>

        <button className="text-sm text-green-600 font-medium flex items-center gap-1 hover:underline">
          View all <ArrowRight size={16} />
        </button>
      </div>

      {/* Jobs List */}
      <div className="space-y-2">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="flex justify-between items-center p-4 rounded-xl hover:bg-gray-50 transition border "
          >
            <div>
              <p className="font-medium text-gray-700">{job.title}</p>
              <p className="text-xs text-gray-400">
                {job.applicants} Applicants
              </p>
            </div>

            <span
              className={`text-xs font-medium px-3 py-1 rounded-full ${
                job.status === "Active"
                  ? "bg-green-100 text-green-600"
                  : "bg-red-100 text-red-500"
              }`}
            >
              {job.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}