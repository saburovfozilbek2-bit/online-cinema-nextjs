import { ChevronDown } from "lucide-react";
import React from "react";

function FilterSelect({label, placeholder}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label className="text-gray-400 text-sm min-w-[60px]">{label}</label>
      <div className="relative flex-1">
        <div className="bg-[#020d18] border border-blue-500/20 text-gray-500 text-xs py-2 px-4 rounded-full flex justify-between items-center cursor-pointer hover:border-blue-500/50 transition">
          {placeholder}
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

export default FilterSelect;
