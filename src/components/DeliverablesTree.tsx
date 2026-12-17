"use client";

import React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

// Types
export type DeliverableFormat = string;
export type DeliverableNode = {
  name: string;
  type: "folder" | "file";
  formats?: DeliverableFormat[];
  children?: DeliverableNode[];
};
export type DeliverableTreeData = {
  rootName: string;
  topLevelFolders: DeliverableNode[];
};

const FolderIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
  </svg>
);

const FileIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

// Recursive Vertical Sub-Tree (same folder branch aesthetic with accessible button triggers)
const VerticalTree = ({ nodes }: { nodes: DeliverableNode[] }) => {
  const [openNodeIdx, setOpenNodeIdx] = React.useState<number | null>(null);

  return (
    <ul className="relative text-sm text-foreground/85 ml-2">
      {nodes.map((node, idx) => {
        const hasChildren = Boolean(node.children && node.children.length > 0);
        const hasFormats = Boolean(node.formats && node.formats.length > 0);
        const isExpandable = hasChildren || hasFormats;
        const isOpen = openNodeIdx === idx;

        return (
          <li
            key={node.name}
            className="relative pt-4 pl-6 before:content-[''] before:absolute before:top-[30px] before:left-0 before:w-5 before:h-[1px] before:bg-border after:content-[''] after:absolute after:top-0 after:left-0 after:w-[1px] after:h-full after:bg-border last:after:h-[30px]"
          >
            {isExpandable ? (
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenNodeIdx(isOpen ? null : idx);
                }}
                className="flex items-center gap-2 group relative z-10 cursor-pointer text-left py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                data-cursor="hover"
                data-cursor-label="Open"
              >
                <span className={`transition-colors ${isOpen ? "text-accent" : "text-foreground/60 group-hover:text-accent"}`}>
                  {node.type === "folder" ? <FolderIcon /> : <FileIcon />}
                </span>
                <span className={`font-mono text-xs md:text-sm whitespace-nowrap transition-colors ${isOpen ? "text-foreground font-bold" : "text-foreground/90"}`}>
                  {node.name}
                </span>
                <span className="text-muted-foreground group-hover:text-accent transition-colors" aria-hidden="true">
                  {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-2 relative z-10 cursor-default py-1">
                <span className="text-foreground/60">
                  {node.type === "folder" ? <FolderIcon /> : <FileIcon />}
                </span>
                <span className="font-mono text-xs md:text-sm whitespace-nowrap text-foreground/90">
                  {node.name}
                </span>
              </div>
            )}

            {isOpen && (
              <div className="animate-in slide-in-from-top-2 fade-in duration-200">
                {hasFormats && !hasChildren && (
                  <div className="flex flex-wrap items-center gap-2 ml-4 mt-3 pl-6 relative before:content-[''] before:absolute before:top-[12px] before:left-0 before:w-5 before:h-[1px] before:bg-border after:content-[''] after:absolute after:top-[-10px] after:left-0 after:w-[1px] after:h-[22px] after:bg-border">
                    {node.formats!.map((fmt) => (
                      <div key={fmt} className="flex items-center gap-1 bg-card px-2.5 py-1 rounded border border-border shadow-sm">
                        <span className="text-accent scale-75">
                          <FileIcon />
                        </span>
                        <span className="font-mono text-[10px] md:text-xs text-foreground font-bold">{fmt}</span>
                      </div>
                    ))}
                  </div>
                )}

                {hasChildren && <VerticalTree nodes={node.children!} />}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default function DeliverablesTree({ data }: { data: DeliverableTreeData }) {
  const [openTopFolderIdx, setOpenTopFolderIdx] = React.useState<number | null>(0);

  if (!data || !data.topLevelFolders) return null;

  return (
    <div className="w-full bg-card/30 border-2 border-border/60 p-6 md:p-14 lg:p-16 rounded-[2rem] overflow-hidden shadow-xs">
      {/* --- MOBILE LAYOUT (Vertical Tree) --- */}
      <div className="block md:hidden w-full">
        <div className="flex items-center justify-between gap-3 mb-6 pb-5 border-b border-border/60">
          <div className="flex items-center gap-3">
            <div className="text-accent scale-110">
              <FolderIcon />
            </div>
            <h3 className="font-mono text-sm tracking-widest uppercase font-bold text-foreground">
              {data.rootName}
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Tap to expand
          </span>
        </div>
        <div className="-ml-2">
          <VerticalTree nodes={data.topLevelFolders} />
        </div>
      </div>

      {/* --- DESKTOP LAYOUT (Horizontal Folder Spread matching original design) --- */}
      <div className="hidden md:block w-full overflow-x-auto custom-scrollbar pb-2">
        <div className="min-w-[800px] flex flex-col items-center">
          {/* Root Node */}
          <div className="flex flex-col items-center gap-2 mb-8 relative">
            <div className="text-accent scale-[1.25]">
              <FolderIcon />
            </div>
            <h3 className="font-mono text-base tracking-widest uppercase font-bold text-foreground mt-2">
              {data.rootName}
            </h3>

            {/* Trunk line down from root */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[1px] h-8 bg-border" />
          </div>

          {/* Top Level Spread */}
          <div className="relative w-full flex justify-between items-start">
            {/* The main horizontal connector line */}
            <div className="absolute top-0 left-[60px] right-[60px] h-[1px] bg-border" />

            {data.topLevelFolders.map((folder, idx) => {
              const isOpen = openTopFolderIdx === idx;
              return (
                <div key={folder.name} className="relative flex flex-col items-start">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenTopFolderIdx(isOpen ? null : idx)}
                    className="flex flex-col items-center w-[124px] group cursor-pointer rounded-xl pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    data-cursor="hover"
                    data-cursor-label="Open"
                  >
                    {/* Short vertical line dropping from horizontal connector */}
                    <div className="w-[1px] h-6 bg-border mb-3" />

                    <div
                      className={`transition-colors mb-2 scale-110 ${
                        isOpen ? "text-accent" : "text-foreground/60 group-hover:text-accent"
                      }`}
                    >
                      <FolderIcon />
                    </div>
                    <span
                      className={`font-mono text-sm text-center leading-snug transition-colors inline-flex items-center gap-1 ${
                        isOpen ? "font-bold text-foreground" : "text-foreground/85 group-hover:text-foreground"
                      }`}
                    >
                      <span>{folder.name}</span>
                    </span>
                  </button>

                  {isOpen && folder.children && folder.children.length > 0 && (
                    <div className="w-full mt-1 ml-[60px] relative animate-in slide-in-from-top-4 fade-in duration-300">
                      {/* Stem connecting folder to the tree */}
                      <div className="absolute top-[-4px] left-[0px] w-[1px] h-4 bg-border" />
                      <VerticalTree nodes={folder.children} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Accessible footer cue replacing low-contrast text-foreground/30 */}
          <div className="mt-16 pt-6 w-full border-t border-border/80 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
            <span>Deliverable Asset Structure</span>
            <span>Click any folder to inspect file formats</span>
          </div>
        </div>
      </div>
    </div>
  );
}
