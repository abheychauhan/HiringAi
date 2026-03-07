import { DashboardResponse } from "@/types/dashboard"
import StatsCard from "@/components/dashboard/StatsCard"
import DonutChart from "@/components/dashboard/DonutChart"
import WeeklyBarChart from "@/components/dashboard/WeeklyBarChart"
import TaskCard from "@/components/dashboard/PriorityActions"
import QuickActions from "@/components/dashboard/OuickActions"
import InsightBanner from "@/components/dashboard/InsightBanner"
import { BellRing, Briefcase, Clock, LucideHandshake, Users } from "lucide-react"
import Shortlists from "@/components/dashboard/Shortlists"
import RecentJobsCard from "@/components/dashboard/RecentJobsCard"

export default async function DashboardPage() {
  // Replace with real API later
  const data: DashboardResponse = {
    stats: {
      activeRoles: 24,
      totalCandidates: 200,
      shortlisted: 30,
      hired: 120,
    },
    pipeline: {
      shortlisted: 300,
      rejected: 450,
      hired: 120,
    },
    weekly: [
      { day: "Mon", newApps: 40, interviews: 12 },
      { day: "Tue", newApps: 55, interviews: 18 },
      { day: "Wed", newApps: 35, interviews: 24 },
      { day: "Thu", newApps: 80, interviews: 30 },
      { day: "Fri", newApps: 60, interviews: 27 },
      { day: "Sat", newApps: 20, interviews: 8 },
      { day: "Sun", newApps: 10, interviews: 4 },
    ],
    tasks: [
      {
        id: "1",
        title: "Complete Profile",
        description: "Add your resume to boost visiblity.",
        priority: "high",
      },
      {
        id: "2",
        title: "Review Interview Invite",
        description: "Google Inc. sent an invite for tomorrow.",
        priority: "medium",
      },
      {
        id: "3",
        title: "Final Interview Approval",
        description: "Senior React Developer needs sign-off",
        priority: "high",

      }

    ],
    insight:
      "Python Developers are accepting offers 15% faster than last month.",
  }



  const statsConfig = [
    {
      title: "Active Roles",
      value: data.stats.activeRoles,
      icon: <Briefcase className="h-6 w-6 text-orange-700" />,
      trend: "+8%",
      bgColor: "#ffe0e4"
    },
    {
      title: "Total Candidates",
      value: data.stats.totalCandidates,
      icon: <Users className="h-6 w-6 text-blue-600" />,
      trend: "+12%",
      bgColor: "#fff4de"
    },
    {
      title: "Shortlisted",
      value: `${data.stats.shortlisted}`,
      icon: <Clock className="h-6 w-6 text-blue-300" />,
      trend: "+1",
      bgColor: "#dcfce7"
    },
    {
      title: "Hired",
      value: `${data.stats.hired}`,
      icon: <LucideHandshake className="h-6 w-6 text-yellow-500" />,
      trend: "+0.3",
      bgColor: "#F4E8FF"
    },
  ]

  const recentJobs = [
    { id: 1, title: "Senior Frontend Developer", applicants: 34, status: "Active" },
    { id: 2, title: "Backend Engineer", applicants: 21, status: "Active" },
    { id: 3, title: "UI/UX Designer", applicants: 12, status: "Closed" },
  ];


  const userName = "Abhey"
  const shortlistedCandidates = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Frontend Developer",
      aiMatch: 92,
      experience: "4 Years",
      status: "Interview Scheduled",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Backend Engineer",
      aiMatch: 78,
      experience: "5 Years",
      status: "Under Review",
    },
    {
      id: 3,
      name: "Ananya Singh",
      role: "Product Designer",
      aiMatch: 65,
      experience: "3 Years",
      status: "Screening",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen space-y-5">

      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-indigo-500 to-pink-500">
            Welcome back, {userName}!
          </span>
        </h1>
        <p className="text-gray-500 text-sm md:text-base">
          Here's your comprehensive hiring intelligence overview.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* LEFT MAIN SECTION */}
        <div className="xl:col-span-2 flex flex-col gap-6">


          <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {statsConfig.map((stat) => (
              <StatsCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                bgColor={stat.bgColor}
                trend={stat.trend}
              />
            ))}
          </div>


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DonutChart data={data.pipeline} />
            <RecentJobsCard jobs={recentJobs} />
          </div>

          <WeeklyBarChart data={data.weekly} />

        </div>


        {/* RIGHT SIDEBAR */}
        <div className="flex flex-col gap-6">

          <InsightBanner text={data.insight} />

          <QuickActions />

          <div className="space-y-3 bg-white p-4 rounded-2xl shadow-lg hover:scale-[1.01] transition">

            <div className="flex justify-between items-center">
              <div className="flex gap-2 items-center">
                <BellRing className="text-yellow-400" />
                <h3 className="text-gray-600 text-md font-semibold">
                  Priority Actions
                </h3>
              </div>

              <span className="text-yellow-500 text-sm border rounded-xl px-3 py-1">
                {data.tasks.length === 1
                  ? "1 Pending"
                  : `${data.tasks.length} Pendings`}
              </span>
            </div>

            {data.tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}

          </div>

        </div>

      </div>

      {/* shortlisted candidates */}
      <div className="bg-white rounded-2xl border overflow-hidden shadow-lg hover:scale-[1.01] transition-all duration-300">
        {/* Header */}
        <div className="px-6 py-6 border-b flex justify-between items-center bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-800 tracking-tight">
              Shortlisted Candidates
            </h2>
            <p className="text-sm text-gray-500">
              AI-selected candidates ready for next stage
            </p>
          </div>

          <div className="bg-green-50 flex gap-2 whitespace-none border border-green-100 text-green-600 text-xs font-bold px-4 py-2 rounded-full shadow-sm">
            <span>
              {shortlistedCandidates.length}
            </span> 
            <span>
              Candidates
            </span>
          </div>
        </div>

        {/* Table Header - HIDDEN ON MOBILE */}
        <div className="hidden lg:grid grid-cols-7 px-8 py-4 text-xs font-bold uppercase tracking-wider text-gray-400 bg-gray-50/50">
          <div className="col-span-2">Candidate</div>
          <div>Role</div>
          <div>AI Match</div>
          <div>Experience</div>
          <div>Status</div>
          <div className="text-right">Action</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-100">
          {shortlistedCandidates.map((candidate) => (
            <Shortlists key={candidate.id} candidate={candidate} />
          ))}
        </div>
      </div>
    </div>
  )
}