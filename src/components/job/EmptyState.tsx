import { BriefcaseConveyorBelt } from "lucide-react";


function EmptyState() {
  return (
    <div className="border rounded-2xl py-20 flex flex-col items-center justify-center text-center bg-gray-50">
      <div className="mb-6 text-gray-400 text-5xl"><BriefcaseConveyorBelt className="text-yellow-500 " style={{ width: "50px", height: "50px" }} /></div>

      <h3 className="text-xl text-red-300 font-semibold mb-2">
        No listings found
      </h3>

      <p className="text-gray-500 mb-6">
        Ready to grow your team? Create your first job posting now.
      </p>

      <button className="bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition">
        + Create Job
      </button>
    </div>
  );
}

export default EmptyState