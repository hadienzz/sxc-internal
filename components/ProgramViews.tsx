"use client";
import { useState } from "react";
import type { FC } from "react";
import { PROGRAMS } from "../constants";
import ProgramCard from "./ProgramCard";
import NewProgramModal from "./NewProgramModal";

const ProgramsView: FC = () => {
  const [isNewProgramModalOpen, setIsNewProgramModalOpen] = useState(false);

  return (
    <>
      <div className="space-y-8 animate-fade-in">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Programs & Batches
            </h2>
            <p className="text-slate-500 dark:text-slate-400">
              Manage ongoing batches, curriculum, and participants.
            </p>
          </div>
          <button
            onClick={() => setIsNewProgramModalOpen(true)}
            className="bg-brand-500 hover:bg-brand-600 text-white font-bold px-6 py-2.5 rounded-lg transition-colors shadow-lg shadow-brand-500/20"
          >
            + New Program
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>

      {/* New Program Modal */}
      <NewProgramModal
        isOpen={isNewProgramModalOpen}
        onClose={() => setIsNewProgramModalOpen(false)}
      />
    </>
  );
};

export default ProgramsView;
