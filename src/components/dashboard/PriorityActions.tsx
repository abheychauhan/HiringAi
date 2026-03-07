import { Task } from "@/types/dashboard"
import Button  from "@/components/ui/button"
import { AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface PriorityActionsProps {
  task: Task
}

 const priorityConfig = {
    high: {
      bg: "bg-red-100",
      text: "text-red-600",
      icon: <AlertTriangle className="w-4 h-4 text-red-600" />,
    },
    medium: {
      bg: "bg-blue-100",
      text: "text-blue-600",
      icon: <Clock className="w-4 h-4 text-blue-600" />,
    },
    low: {
      bg: "bg-green-100",
      text: "text-green-600",
      icon: <CheckCircle className="w-4 h-4 text-green-600" />,
    },
  }

  
  
  export default function PriorityActions({ task }: PriorityActionsProps) {

  const config = priorityConfig[task.priority]

  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md shadow-green-200 transition duration-300 shadow-lg hover:scale-101 transition ease">
      
      <div className="flex items-start gap-4">
        {/* Avatar circle */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${config.bg}`}>
          {config.icon}
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-800">
            {task.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            {task.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 text-gray-400">

        {task.cta && (
          <Button size="sm" variant="ghost">
            {task.cta}
          </Button>
        )}
      </div>
    </div>
  )
}