interface ShortlistedProps {
  candidate: {
    id: number;
    name: string;
    role: string;
    aiMatch: number;
    experience: string;
    status: string;
  };
}

export default function Shortlists({ candidate }: ShortlistedProps) {
  // Determine color for AI Match
  const matchColor = 
    candidate.aiMatch >= 85 ? "text-green-600 bg-green-50" : 
    candidate.aiMatch >= 70 ? "text-yellow-600 bg-yellow-50" : 
    "text-red-600 bg-red-50";

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-7 items-center px-6 lg:px-8 py-5 hover:bg-slate-50 transition-all duration-200 group">
      
      {/* 1. Candidate Info (Avatar + Name + Role on Mobile) */}
      <div className="flex items-center justify-between w-full lg:col-span-2 lg:justify-start gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold shrink-0 shadow-sm">
            {candidate.name.charAt(0)}
          </div>
          <div className="truncate">
            <p className="font-bold text-gray-800 truncate leading-tight">
              {candidate.name}
            </p>
            <p className="text-xs text-gray-500 lg:hidden mt-0.5">
              {candidate.role} • {candidate.experience}
            </p>
            <p className="hidden lg:block text-xs text-gray-400 mt-0.5">
              Shortlisted recently
            </p>
          </div>
        </div>
        
        {/* Mobile-only AI Match Badge */}
        <div className={`lg:hidden px-2 py-1 rounded-md text-xs font-bold ${matchColor}`}>
          {candidate.aiMatch}%
        </div>
      </div>

      {/* 2. Role (Desktop Only) */}
      <div className="hidden lg:block text-gray-600 font-medium">
        {candidate.role}
      </div>

      {/* 3. AI Match (Desktop Only) */}
      <div className={`hidden lg:block font-bold text-base ${matchColor.split(' ')[0]}`}>
        {candidate.aiMatch}%
      </div>

      {/* 4. Experience (Desktop Only) */}
      <div className="hidden lg:block text-gray-500">
        {candidate.experience}
      </div>

      {/* 5. Status (Desktop Only) */}
      <div className="hidden lg:block">
        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-600 border border-blue-100">
          {candidate.status}
        </span>
      </div>

      {/* 6. Action (Responsive Alignment) */}
      <div className="w-full lg:w-auto mt-4 lg:mt-0 flex justify-end">
        <button className="w-full lg:w-auto px-4 py-2 lg:p-0 bg-gray-100 lg:bg-transparent rounded-lg text-sm font-bold text-green-600 hover:text-green-700 hover:underline transition-colors">
          View Profile
        </button>
      </div>
    </div>
  );
}