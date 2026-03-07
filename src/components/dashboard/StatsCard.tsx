import { Card, CardContent } from "@/components/ui/card"
import { LucideIcon, TrendingUp } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon?: React.ReactNode
  trend?: string
  bgColor?:string
  trendDirection?: "up" | "down"
}


export default function StatsCard({
  title,
  value,
  description,
  icon,
  trend,
  bgColor,
  trendDirection = "up",
}: StatsCardProps) {
  return (
    <Card className={`rounded-2xl   shadow-[0px_0px_10px] shadow-green-200 hover:shadow-[0px_0px_25px]  transition-all duration-300`}
           style={{
            backgroundColor:bgColor
           }}
    >
      <CardContent className="">
        {/* Top Section */}

        <div className="flex items-center justify-between">
          <div className="w-5 flex items-center justify-center rounded-full bg-primary/10 text-gray-500">
            {icon}
          </div>

          {trend && (
            <div
              className={`flex items-center gap-1 text-xs font-medium ${trendDirection === "up"
                  ? "text-green-600"
                  : "text-red-600"
                }`}
            >
              <TrendingUp
                className={`h-4 w-4 ${trendDirection === "down" ? "rotate-180" : ""
                  }`}
              />
              {trend}
            </div>
          )}
        </div>
        <div className="flex items-start  justify-between">
          <div className="space-y-2">
            <p className="text-xs text-gray-400 ">
              {title}
            </p>
            <h3 className="text-xl font-bold text-gray-800 tracking-tight">
              {value}
            </h3>
          </div>

    

        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-gray-400 ">
            {description ?? "Updated this week"}
          </p>


        </div>
      </CardContent>
    </Card>
  )
}