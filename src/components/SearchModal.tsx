import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, GraduationCap, Building2, BookOpen, X, ArrowRight } from 'lucide-react';
import { FacultyMember, DrdoLab } from '../types';
import { PRACTICAL_GUIDES } from '../data/resourcesData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  facultyList: FacultyMember[];
  drdoLabs: DrdoLab[];
  onSelectFaculty: (faculty: FacultyMember) => void;
  onSelectDrdoLab: (lab: DrdoLab) => void;
  onSelectGuide: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  facultyList,
  drdoLabs,
  onSelectFaculty,
  onSelectDrdoLab,
  onSelectGuide,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery('');
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) handleClose();
      }
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingFaculty = q
    ? facultyList
        .filter(
          (f) =>
            f.name.toLowerCase().includes(q) ||
            f.researchInterests.toLowerCase().includes(q) ||
            f.institution.toLowerCase().includes(q) ||
            f.department.toLowerCase().includes(q)
        )
        .slice(0, 5)
    : [];

  const matchingDrdo = q
    ? drdoLabs
        .filter(
          (l) =>
            l.labName.toLowerCase().includes(q) ||
            l.acronym.toLowerCase().includes(q) ||
            l.location.toLowerCase().includes(q) ||
            l.researchAreasRaw.toLowerCase().includes(q)
        )
        .slice(0, 4)
    : [];

  const matchingGuides = q
    ? PRACTICAL_GUIDES.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const hasResults = matchingFaculty.length > 0 || matchingDrdo.length > 0 || matchingGuides.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-ink-primary/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-stone-line max-w-2xl w-full shadow-float overflow-hidden flex flex-col max-h-[80vh] animate-fade-in">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-stone-line flex items-center gap-3.5 bg-[#FAF8F5]">
          <Search className="w-5 h-5 text-teal-700 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search researchers, DRDO labs, keywords (e.g. 'Robotics', 'GNN', 'Materials')..."
            className="flex-1 bg-transparent text-sm sm:text-base text-ink-primary outline-none font-medium placeholder:text-ink-muted"
          />
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-mono text-ink-muted bg-stone-hover rounded-md border border-stone-line font-semibold">
              ESC
            </span>
            <button
              onClick={handleClose}
              className="p-1.5 text-ink-muted hover:text-ink-primary hover:bg-stone-hover rounded-lg transition-colors cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Results Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-5 text-sm">
          {!q ? (
            <div className="py-10 text-center space-y-2 text-ink-muted">
              <Search className="w-10 h-10 text-ink-faint mx-auto stroke-1" />
              <p className="font-semibold text-sm sm:text-base text-ink-secondary">Search across the entire workspace</p>
              <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">Type keywords to search 1,600+ faculty across IITs, IISc, NITs, IIITs & BITS, 50 DRDO labs, and guides.</p>
            </div>
          ) : !hasResults ? (
            <div className="py-10 text-center space-y-1.5 text-ink-muted">
              <p className="font-semibold text-sm sm:text-base text-ink-primary">No results found for "{query}"</p>
              <p className="text-xs sm:text-sm">Try checking your spelling or searching for broad terms like "AI", "Physics", or "Systems".</p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Matching Faculty */}
              {matchingFaculty.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-muted px-2">
                    Premier Faculty ({matchingFaculty.length})
                  </span>
                  <div className="space-y-1.5">
                    {matchingFaculty.map((f) => (
                      <div
                        key={f.id}
                        onClick={() => {
                          onSelectFaculty(f);
                          handleClose();
                        }}
                        className="p-3 rounded-xl hover:bg-stone-hover/80 transition-colors cursor-pointer flex items-center justify-between border border-transparent hover:border-stone-line group"
                      >
                        <div className="flex items-center gap-3">
                          <GraduationCap className="w-5 h-5 text-teal-700 shrink-0" />
                          <div>
                            <span className="font-semibold text-sm sm:text-base text-ink-primary group-hover:text-teal-800 transition-colors">{f.name}</span>
                            <span className="text-ink-muted block text-xs sm:text-sm">
                              {f.institution} • {f.department}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-teal-700 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching DRDO Labs */}
              {matchingDrdo.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-stone-line/60">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-muted px-2">
                    DRDO Laboratories ({matchingDrdo.length})
                  </span>
                  <div className="space-y-1.5">
                    {matchingDrdo.map((l) => (
                      <div
                        key={l.id}
                        onClick={() => {
                          onSelectDrdoLab(l);
                          handleClose();
                        }}
                        className="p-3 rounded-xl hover:bg-stone-hover/80 transition-colors cursor-pointer flex items-center justify-between border border-transparent hover:border-stone-line group"
                      >
                        <div className="flex items-center gap-3">
                          <Building2 className="w-5 h-5 text-amber-600 shrink-0" />
                          <div>
                            <span className="font-semibold text-sm sm:text-base text-ink-primary group-hover:text-teal-800 transition-colors">{l.labName}</span>
                            <span className="text-ink-muted block text-xs sm:text-sm">
                              {l.location} • {l.acronym}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-teal-700 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Guides */}
              {matchingGuides.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-stone-line/60">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-ink-muted px-2">
                    Guides & Advice ({matchingGuides.length})
                  </span>
                  <div className="space-y-1.5">
                    {matchingGuides.map((g) => (
                      <div
                        key={g.id}
                        onClick={() => {
                          onSelectGuide();
                          handleClose();
                        }}
                        className="p-3 rounded-xl hover:bg-stone-hover/80 transition-colors cursor-pointer flex items-center justify-between border border-transparent hover:border-stone-line group"
                      >
                        <div className="flex items-center gap-3">
                          <BookOpen className="w-5 h-5 text-teal-700 shrink-0" />
                          <div>
                            <span className="font-semibold text-sm sm:text-base text-ink-primary group-hover:text-teal-800 transition-colors">{g.title}</span>
                            <span className="text-ink-muted block text-xs sm:text-sm">
                              {g.category} • {g.readTime}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-teal-700 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

