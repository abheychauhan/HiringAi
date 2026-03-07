"use client";

import { Job } from "@/types/job";
import { useRouter } from "next/navigation";

interface Props {
  job: Job;
}

export default function JobCard({ job }: Props) {
  const router = useRouter();

  return (
    <div className="bg-white w-full rounded-xl shadow-sm p-6 border hover:shadow-md transition">
      
      <div className="flex flex-wrap gap-2 justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            {job.title}
          </h2>

          <p className="text-sm text-gray-500">
            {job.department} • {job.posted}
          </p>
        </div>

        <span
          className={`px-3 py-1 text-xs rounded-full ${
            job.status === "Active"
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {job.status}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">AI Match Score</p>

          <p
            className={`text-xl font-bold ${
              job.aiMatch < 60
                ? "text-red-600"
                : job.aiMatch < 70
                ? "text-yellow-600"
                : "text-green-600"
            }`}
          >
            {job.aiMatch}%
          </p>
        </div>

        <div className="text-sm text-gray-500">
          {job.candidates} Candidates
        </div>

        {/* Navigate to job details page */}
        <button
          onClick={() => router.push(`/job-openings/${job.id}`)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
}