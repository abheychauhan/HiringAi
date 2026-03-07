import Button from "@/components/ui/button";
import { ElectricBolt } from "@mui/icons-material";
import { Archive, Briefcase, BriefcaseBusiness, TruckElectric, User } from "lucide-react";

export default function QuickActions() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 shadow-lg hover:scale-101 transition ease">
      <h4 className="font-semibold text-gray-600 mb-4"><ElectricBolt className="text-yellow-500" /> Quick Actions</h4>

      <div className="grid grid-cols-2 gap-4">
        <Button variant="tile" leftIcon={
          <Briefcase
            style={{ width: 25, height: 25 }}
            className="text-green-500"
          />

        } className="text-sm"> Post New Job</Button>
        <Button variant="tile" leftIcon={
          <User
            style={{ width: 25, height: 25 }}
            className="text-blue-500"
          />

        } className="text-sm"> Update profile</Button>
        <Button variant="tile" leftIcon={
          <BriefcaseBusiness
            style={{ width: 25, height: 25 }}
            className="text-orange-500"
          />

        } className="text-sm"> All jobs</Button>
        <Button variant="tile" leftIcon={
          <Archive
            style={{ width: 25, height: 25 }}
            className="text-yellow-500"
          />

        } className="text-sm">View certificates </Button>
      </div>
    </div>
  )
}