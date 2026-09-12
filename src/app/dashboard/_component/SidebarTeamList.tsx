'use client';

import { CheckCircle2, ChevronsUpDown, Plus } from "lucide-react";
import { useState } from "react";

export default function SidebarTeamList() {
    const [isTeamMenuOpen, setIsTeamMenuOpen] = useState(true);
    const [activeTeam, setActiveTeam] = useState("Marketing");

    return (
        <div className="px-2.5 pb-5 pt-1">
            <div className="ring-sidebar-border bg-sidebar-surface overflow-hidden rounded-[11px] shadow-lg ring-1">
                <button
                    type="button"
                    onClick={() => setIsTeamMenuOpen((open) => !open)}
                    aria-expanded={isTeamMenuOpen}
                    className="bg-primary text-primary-foreground flex h-12 w-full items-center gap-2.5 px-3 text-left transition-opacity hover:opacity-90"
                >
                    <span className="min-w-0 flex-1">
                        <span className="text-primary-foreground/60 block text-[10px] font-medium leading-3">Team</span>
                        <span className="text-primary-foreground block truncate text-[13px] font-bold">
                            {activeTeam}
                        </span>
                    </span>
                    <ChevronsUpDown className="text-primary-foreground/65 h-3.5 w-3.5" strokeWidth={2} />
                </button>

                {isTeamMenuOpen && (
                    <div className="border-sidebar-border bg-sidebar-surface border-t p-1.5">
                        {["Marketing", "Personal"].map((team) => (
                            <button
                                key={team}
                                type="button"
                                onClick={() => setActiveTeam(team)}
                                className="text-sidebar-text hover:bg-primary/5 flex h-9 w-full items-center gap-2.5 rounded-[7px] px-2 text-left text-[12px] font-semibold transition-colors"
                            >
                                <span className="flex-1">{team}</span>
                                {activeTeam === team && (
                                    <CheckCircle2 className="fill-primary text-primary-foreground h-3.5 w-3.5" />
                                )}
                            </button>
                        ))}

                        <button
                            type="button"
                            className="border-sidebar-border text-sidebar-muted hover:text-primary mt-1 flex h-9 w-full items-center gap-2.5 border-t px-1.5 pt-1 text-left text-[12px] font-medium transition-colors"
                        >
                            <span className="border-sidebar-subtle grid h-6 w-6 place-items-center rounded-[6px] border border-dashed">
                                <Plus className="h-3.5 w-3.5" />
                            </span>
                            Add new team
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}   
