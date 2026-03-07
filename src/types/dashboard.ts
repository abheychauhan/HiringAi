export interface Stats {
  activeRoles: number
  totalCandidates: number
  shortlisted: number
  hired: number
}

export interface PipelineData {
  shortlisted: number
  rejected: number
  hired: number
}

export interface WeeklyData {
  day: string
  newApps: number
  interviews: number
}



export interface Task {
  id: string
  title: string
  description: string
  priority: "high" | "medium" | "low"
  cta?: string
}

export interface DashboardResponse {
  stats: Stats
  pipeline: PipelineData
  weekly: WeeklyData[]
  tasks: Task[]
  insight: string
}