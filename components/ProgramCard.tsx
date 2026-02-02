'use client'

import React from "react";
import { ChevronRight } from "lucide-react";
import type { Program } from "../types";
import { getProgramStatusClass } from "@/lib/programs";

interface ProgramCardProps {
  program: Program;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700/50 hover:border-brand-500/50 dark:hover:border-brand-500/50 transition-all cursor-pointer group flex flex-col h-full shadow-sm dark:shadow-none">
      <div className="flex justify-between items-start mb-4">
        <span
          className={`text-xs px-2 py-1 rounded-md border font-medium ${getProgramStatusClass(program.status)}`}
        >
          {program.status}
        </span>
        <span className="text-slate-500 dark:text-slate-500 text-xs">
          {program.startDate}
        </span>
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
        {program.title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 grow">
        {program.description}
      </p>

      <div className="space-y-4">
        <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
          <span>Batch</span>
          <span className="text-slate-900 dark:text-slate-200">
            {program.batch}
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-2">
            <span className="text-slate-600 dark:text-slate-400">Progress</span>
            <span className="text-brand-500 dark:text-brand-400 font-mono">
              {program.progress}%
            </span>
          </div>
          <div className="h-2 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-linear-to-r from-brand-600 to-brand-400 rounded-full"
              style={{ width: `${program.progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center pt-4 border-t border-slate-100 dark:border-slate-700/50 mt-4">
          <div className="flex -space-x-2 mr-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-xs text-white"
              >
                <img
                  src={`https://picsum.photos/id/${i + 50}/100/100`}
                  alt="User"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs text-slate-600 dark:text-white">
              +{program.participants}
            </div>
          </div>
          <button className="ml-auto text-sm text-brand-600 dark:text-brand-400 font-medium hover:text-brand-700 dark:hover:text-brand-300 flex items-center">
            Manage <ChevronRight size={16} className="ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProgramCard;
