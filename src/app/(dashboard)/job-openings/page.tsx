"use client";

import { useMemo, useState } from "react";
import JobCard from "@/components/job/jobCard";
import { Job } from "@/types/job";
import AnimatedDropdown from "@/components/job/Filters";
import { BriefcaseConveyorBelt, File, Search } from "lucide-react";
import EmptyState from "@/components/job/EmptyState";
import Loader from "../../../components/ui/Loader";

export default function JobsPage() {
  const [search, setSearch] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [departmentFilter, setDepartmentFilter] = useState<string>("All");


  const jobs: Job[] = [
    {
      id: 1,
      title: "Senior Software Engineer",
      department: "Engineering",
      status: "Active",
      posted: "2 days ago",
      aiMatch: 2,
      candidates: 98,
    },
    {
      id: 2,
      title: "Product Designer",
      department: "Design",
      status: "Active",
      posted: "1 week ago",
      aiMatch: 60,
      candidates: 75,
    },
    {
      id: 3,
      title: "Marketing Manager",
      department: "Marketing",
      status: "Closed",
      posted: "2 weeks ago",
      aiMatch: 88,
      candidates: 60,
    },
  ];

  // 🔹 Filtering Logic
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      return (
        (statusFilter === "All" || job.status === statusFilter) &&
        (departmentFilter === "All" ||
          job.department === departmentFilter) &&
        job.title.toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [jobs, search, statusFilter, departmentFilter]);

  // 🔹 Stats Calculation
  const totalApplicants = jobs.reduce(
    (acc, job) => acc + job.candidates,
    0
  );

  const totalJobs = jobs.length;

  const activeJobs = jobs.filter(
    (job) => job.status === "Active"
  ).length;

  const pendingReview = jobs.filter(
    (job) => job.status === "Active"
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-700">Job Openings</h1>
            <p className="text-gray-500">
              Manage your job openings and track applications
            </p>
          </div>

          <button className="bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition">
            + Add Job Opening
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Applicants" value={totalApplicants} />
          <StatCard title="Total Jobs" value={totalJobs} />
          <StatCard title="Active Jobs" value={activeJobs} />
          <StatCard title="Pending Review" value={pendingReview} />
        </div>

        {/* Open Positions Section */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border">

          <div className="mb-6">
            <h2 className="text-2xl text-gray-700 font-semibold">Open Positions</h2>
            <p className="text-gray-500">
              Search and filter through your active listings
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-6 flex-wrap items-end mb-8">

            {/* Search Field */}
            <div className="flex flex-col flex-1 min-w-[240px]">
              <label className="text-xs text-gray-500 mb-1 font-medium">
                Search
              </label>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Search job titles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="
                          w-full
                          bg-white
                          border border-gray-200
                          rounded-xl
                          pl-10 pr-4 py-2.5
                          text-sm text-gray-700
                          shadow-sm
                          transition-all duration-300
                          focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500
                          hover:shadow-md
                        "
                />

                {/* Search Icon */}
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  <Search />
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              {/* Dropdowns */}
              <AnimatedDropdown
                label="Status"
                options={["All", "Active", "Closed"]}
                value={statusFilter}
                onChange={setStatusFilter}
              />

              <AnimatedDropdown
                label="Department"
                options={["All", "Engineering", "Design", "Marketing"]}
                value={departmentFilter}
                onChange={setDepartmentFilter}
              />

            </div>


          </div>

          {/* Job Grid or Empty State */}
          {isLoading ? (
            <Loader/>

          ) : filteredJobs.length > 0 ? (
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
}





interface StatCardProps {
  title: string;
  value: number;
}


function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border p-6 shadow-sm">
      <p className="text-gray-500 text-sm mb-2">{title}</p>
      <h3 className="text-3xl text-gray-600 font-bold">{value}</h3>
    </div>
  );
}



