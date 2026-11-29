import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Building2,
  Clock,
  Search,
  UserCheck,
  ChevronRight,
  SlidersHorizontal,
  Check,
  ChevronUp,
  ChevronDown,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import { OnboardingProfile, ApplicationRecord } from '../types';
import { WisprShowcase } from './WisprShowcase';
import { iitFacultyList } from '../data';

interface StartHereProps {
  profile: OnboardingProfile;
  onUpdateProfile: (updated: OnboardingProfile) => void;
  applications: ApplicationRecord[];
  savedFacultyCount: number;
  savedDrdoCount: number;
  completedTasksCount: number;
  season: string;
  onNavigate: (tab: string) => void;
}

const TODAY_ISO = new Date().toISOString().split('T')[0];

export const StartHere: React.FC<StartHereProps> = ({
  profile,
  onUpdateProfile,
  applications,
  savedFacultyCount,
  savedDrdoCount,
  completedTasksCount,
  season,
  onNavigate,
}) => {
  // Never show as a blocking popup modal at start
  const [isPlanBuilderOpen, setIsPlanBuilderOpen] = useState(false);
  const [formData, setFormData] = useState<OnboardingProfile>(profile);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);

  // Live Mini Faculty Matcher state
  const [miniQuery, setMiniQuery] = useState('Deep Learning');
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  const pendingFollowups = applications.filter(
    (a) =>
      ['Applied', 'Follow-up sent'].includes(a.status) &&
      a.nextActionDate &&
      a.nextActionDate <= TODAY_ISO
  ).length;

  const totalSaved = savedFacultyCount + savedDrdoCount;

  const handleSaveOnboarding = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = { ...formData, completedOnboarding: true };
    onUpdateProfile(updated);
    setSaveSuccessMessage('Your winter research plan and preferences have been updated!');
    setTimeout(() => {
      setSaveSuccessMessage(null);
      setIsPlanBuilderOpen(false);
    }, 1800);
  };

  const domainOptions = [
    'AI & Machine Learning',
    'Computer Vision & NLP',
    'Systems & Networking',
    'Robotics & Control',
    'VLSI & Embedded Electronics',
    'Chemical Sciences & Energetic Materials',
    'Materials & Metallurgical Eng.',
    'Aerospace & Fluid Mechanics',
    'Life Sciences & Biotechnology',
    'Theoretical Physics & Mathematics',
  ];

  const toggleInterest = (interest: string) => {
    const current = formData.broadInterests || [];
    if (current.includes(interest)) {
      setFormData({ ...formData, broadInterests: current.filter((i) => i !== interest) });
    } else {
      setFormData({ ...formData, broadInterests: [...current, interest] });
    }
  };

  const handleOpenPlanBuilder = () => {
    setIsPlanBuilderOpen(true);
    setTimeout(() => {
      document.getElementById('plan-builder-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  // Mini live faculty search preview
  const livePreviewFaculty = useMemo(() => {
    const q = miniQuery.toLowerCase().trim();
    if (!q) return iitFacultyList.slice(0, 3);
    return iitFacultyList
      .filter((f) => f.researchInterests.toLowerCase().includes(q) || f.department.toLowerCase().includes(q) || f.name.toLowerCase().includes(q))
      .slice(0, 3);
  }, [miniQuery]);

  // 6-stage roadmap workflow stages
  const workflowSteps = [
    {
      num: 1,
      title: 'Prepare',
      desc: 'Audit your foundational math & coding tools. Understand the 4–6 week winter constraints.',
      action: () => onNavigate('roadmap'),
    },
    {
      num: 2,
      title: 'Explore',
      desc: 'Search 1,600+ faculty across IITs, IISc, NITs, IIITs & BITS plus 50 DRDO labs by genuine domain overlap.',
      action: () => onNavigate('faculty'),
    },
    {
      num: 3,
      title: 'Read',
      desc: 'Read 3 recent papers using the 3-pass method. Note one limitation or question.',
      action: () => onNavigate('resources'),
    },
    {
      num: 4,
      title: 'Reach out',
      desc: 'Write a 150-word targeted email connecting your project to their recent publication.',
      action: () => onNavigate('email'),
    },
    {
      num: 5,
      title: 'Follow up',
      desc: 'Schedule a respectful 7–10 day reminder in your tracker. Never mass-spam.',
      action: () => onNavigate('tracker'),
    },
    {
      num: 6,
      title: 'Interview',
      desc: 'Prepare a 2-minute project pitch, a debugging failure, and clarify logistical requirements.',
      action: () => onNavigate('resources'),
    },
  ];

  const faqs = [
    {
      q: 'Do first and second-year undergraduate students stand a chance for winter internships?',
      a: 'Yes, but the strategy is fundamentally different. Professors don\'t expect first or second-year students to have published papers. They look for strong programming hygiene, mastery of foundational math or lab fundamentals, and the ability to reproduce a known baseline without constant hand-holding. Use Template B in Email Studio specifically calibrated for early-stage students.',
    },
    {
      q: 'Should I email the DRDO Laboratory Director directly for internships?',
      a: 'The 50 DRDO contacts represent director and executive offices. While they are included for institutional identification, most DRDO laboratories have formal student training cells or apprentice notifications published on drdo.gov.in. Use Template C ("DRDO Process Inquiry") to ask for the correct official training desk or check the official noticeboard before writing.',
    },
    {
      q: 'My CGPA is not 9.0+. Will IIT faculty automatically ignore my email?',
      a: 'In formal summer fellowships (like SURP), strict CGPA cutoffs often apply. In individualized winter outreach, however, faculty care far more about whether you have written code that works. If you include a verified GitHub repository reproducing a paper baseline or solving a concrete problem, it carries far more weight than a high GPA without tangible projects.',
    },
    {
      q: 'When and how many times should I follow up if I don’t receive a reply?',
      a: 'Follow up exactly once, 7 to 10 days after your initial email (Template D). If you receive no reply 7 to 10 days after the first follow-up, send a final polite closure note (Template E) and move on. Never email a professor daily or ping them on WhatsApp or LinkedIn without invitation.',
    },
    {
      q: 'Does clicking "Open in Email Client" attach my CV automatically?',
      a: 'No. The "mailto:" web standard is prohibited by browser security from accessing your local filesystem or attaching files automatically. You must manually attach your PDF CV (named FirstName_LastName_CV.pdf) before clicking send in your email client.',
    },
    {
      q: 'Is an official college NOC (No Objection Certificate) required?',
      a: 'Most formal academic training programs and all defence (DRDO) facilities require a college sponsorship letter or NOC from your HOD or Dean. Check with your university\'s academic section before finalizing travel plans.',
    },
  ];

  return (
    <div className="space-y-12 max-w-5xl mx-auto py-2">
      {/* Hero Section (Wispr Flow style: Grand serif headline, pill badge, warm ivory tones) */}
      <div className="relative rounded-3xl bg-white border border-stone-line p-6 sm:p-12 shadow-subtle overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-50/50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-canvas-ivory/60 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-canvas-subtle text-ink-primary border border-stone-line shadow-xs">
            <span className="pulse-dot bg-teal-600" />
            <span className="font-mono text-xs font-bold text-teal-800">WINTER {season}</span>
            <span className="text-ink-muted">•</span>
            <span className="font-medium">1,610+ Faculty across IITs, IISc, NITs, IIITs & BITS • 50 DRDO Labs</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif-title font-normal text-ink-primary tracking-tight leading-[1.08]">
            Your winter research internship starts{' '}
            <span className="font-serif-title font-semibold text-transparent bg-clip-text bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-600">
              before
            </span>{' '}
            the first email.
          </h2>

          <p className="text-base sm:text-xl text-ink-secondary leading-relaxed font-sans max-w-2xl">
            Choose a research direction, find relevant labs, write a clear introduction, and keep track of every application.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <button
              onClick={handleOpenPlanBuilder}
              className="px-6 py-3 rounded-full bg-teal-700 hover:bg-teal-800 text-white text-sm sm:text-base font-semibold shadow-subtle hover:shadow-card transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Build my plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('faculty')}
              className="px-6 py-3 rounded-full bg-white hover:bg-stone-hover border border-stone-line text-ink-primary text-sm sm:text-base font-medium shadow-xs hover:shadow-subtle transition-all flex items-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4 text-ink-muted" />
              <span>Explore faculty & labs</span>
            </button>

            <button
              onClick={() => onNavigate('drdo')}
              className="px-5 py-3 rounded-full bg-canvas-subtle hover:bg-stone-line/70 border border-stone-line text-ink-secondary text-sm font-medium transition-all flex items-center gap-2 cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-teal-700" />
              <span>DRDO (50 Labs)</span>
            </button>

            <button
              onClick={() => onNavigate('trending')}
              className="px-5 py-3 rounded-full bg-amber-50/90 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-medium shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4 text-amber-600 fill-amber-500" />
              <span>Trending Fellowships</span>
            </button>
          </div>
        </div>

        {/* Personalized Student Profile Snippet */}
        <div className="mt-10 pt-6 border-t border-stone-line flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-sm">
              {profile.name ? profile.name[0] : 'S'}
            </div>
            <div>
              <span className="font-semibold text-ink-primary block text-sm sm:text-base">
                {profile.name || 'Anonymous Student'} ({profile.degree}, {profile.year})
              </span>
              <span className="text-ink-muted text-xs sm:text-sm">
                Target: {profile.startDate} to {profile.endDate} • {profile.weeklyHours}h/week prep • {profile.discipline}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsPlanBuilderOpen(!isPlanBuilderOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-stone-line bg-white hover:bg-stone-hover text-xs sm:text-sm font-semibold text-teal-700 cursor-pointer shadow-xs transition-all"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{isPlanBuilderOpen ? 'Hide Preferences Form' : 'Customize Profile & Dates'}</span>
            {isPlanBuilderOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Inline Plan Builder Section (Integrated directly in page flow, NO popup!) */}
      {isPlanBuilderOpen && (
        <div id="plan-builder-section" className="rounded-2xl border border-teal-200 bg-white p-6 sm:p-8 shadow-subtle space-y-5 animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-stone-line">
            <div>
              <span className="wispr-pill bg-teal-50 text-teal-800 border-teal-200 text-[11px] mb-1">
                <UserCheck className="w-3 h-3" />
                Personal Plan Builder
              </span>
              <h3 className="text-xl font-serif-title font-semibold text-ink-primary">
                Set Your Winter Research Preferences
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Saved locally in this browser. Used to tailor your outreach dates and suggested starting steps.
              </p>
            </div>

            <button
              onClick={() => setIsPlanBuilderOpen(false)}
              className="text-xs text-ink-muted hover:text-ink-primary px-2.5 py-1 rounded-full border border-stone-line hover:bg-stone-hover cursor-pointer"
            >
              Close
            </button>
          </div>

          {saveSuccessMessage && (
            <div className="p-3 bg-teal-50 border border-teal-200 text-teal-900 rounded-lg text-xs flex items-center gap-2">
              <Check className="w-4 h-4 text-teal-700" />
              <span>{saveSuccessMessage}</span>
            </div>
          )}

          <form onSubmit={handleSaveOnboarding} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Your Name (or preferred initials)
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Your Institution / College
                </label>
                <input
                  type="text"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder="e.g. NIT Trichy / DTU / BITS Pilani"
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Degree
                </label>
                <select
                  value={formData.degree}
                  onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                >
                  <option value="B.Tech">B.Tech / B.E.</option>
                  <option value="Dual Degree (B.Tech + M.Tech)">Dual Degree (B.Tech + M.Tech)</option>
                  <option value="B.S.">B.S. (Four-Year Science)</option>
                  <option value="B.Sc">B.Sc (Three-Year)</option>
                  <option value="Integrated M.Sc">Integrated M.Sc</option>
                  <option value="M.Sc / M.Tech">M.Sc / M.Tech</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Year of Study
                </label>
                <select
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                >
                  <option value="1st Year">1st Year (Foundational)</option>
                  <option value="2nd Year">2nd Year (Pre-Junior)</option>
                  <option value="3rd Year">3rd Year (Primary Winter Candidate)</option>
                  <option value="4th Year">4th Year (Senior / Thesis)</option>
                  <option value="Masters (1st/2nd Year)">Masters Student</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                Discipline / Department
              </label>
              <input
                type="text"
                value={formData.discipline}
                onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                placeholder="e.g. Computer Science and Engineering"
                className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
              />
            </div>

            {/* Research Interests Multi-select */}
            <div>
              <label className="block text-[11px] font-semibold text-ink-secondary mb-1.5">
                Broad Research Areas of Interest
              </label>
              <div className="flex flex-wrap gap-1.5">
                {domainOptions.map((domain) => {
                  const isSelected = (formData.broadInterests || []).includes(domain);
                  return (
                    <button
                      type="button"
                      key={domain}
                      onClick={() => toggleInterest(domain)}
                      className={`px-3 py-1 rounded-full text-xs transition-all border cursor-pointer ${
                        isSelected
                          ? 'bg-teal-700 text-white border-teal-700 font-medium'
                          : 'bg-white hover:bg-stone-hover border-stone-line text-ink-secondary'
                      }`}
                    >
                      {domain}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Key Technical Skills (Tools, languages)
                </label>
                <input
                  type="text"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="e.g. Python, PyTorch, C++, Git, Linux"
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Weekly Preparation Time
                </label>
                <select
                  value={formData.weeklyHours}
                  onChange={(e) => setFormData({ ...formData, weeklyHours: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                >
                  <option value={5}>5–8 hours/week (Light prep)</option>
                  <option value={15}>12–15 hours/week (Recommended standard)</option>
                  <option value={25}>20–25 hours/week (Intensive preparation)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                One Substantive Project or Baseline you have built
              </label>
              <textarea
                rows={2}
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                placeholder="e.g. Implemented a lightweight Graph Neural Network baseline for node classification on Cora with PyTorch Geometric."
                className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Internship Start Date
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-ink-secondary mb-1">
                  Internship End Date
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-stone-line bg-[#FAF8F5] focus:bg-white focus:border-teal-600 outline-none text-xs"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-stone-line flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsPlanBuilderOpen(false)}
                className="px-4 py-2 rounded-full border border-stone-line text-ink-secondary hover:bg-stone-hover text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-teal-700 hover:bg-teal-800 text-white text-xs font-medium shadow-sm transition-all cursor-pointer"
              >
                Save Preferences & Update Plan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Actual Personal Progress Metrics (Wispr Flow style cards) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-sm uppercase font-mono tracking-wider text-ink-muted font-bold">
            Your Personal Progress ({season})
          </h3>
          <span className="text-xs text-ink-muted">
            Stored locally in browser
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Card 1: Saved Contacts */}
          <div
            onClick={() => onNavigate('faculty')}
            className="wispr-card p-5 sm:p-6 cursor-pointer hover:border-teal-500 group"
          >
            <div className="flex items-center justify-between text-ink-muted mb-2.5">
              <span className="text-sm font-medium text-ink-secondary">Saved Contacts</span>
              <GraduationCap className="w-4.5 h-4.5 group-hover:text-teal-600 transition-colors" />
            </div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold text-ink-primary font-mono tracking-tight">
              {totalSaved}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-ink-muted">
              {totalSaved === 0 ? 'No contacts saved yet' : `${savedFacultyCount} faculty, ${savedDrdoCount} DRDO labs`}
            </p>
          </div>

          {/* Card 2: Applications Recorded */}
          <div
            onClick={() => onNavigate('tracker')}
            className="wispr-card p-5 sm:p-6 cursor-pointer hover:border-teal-500 group"
          >
            <div className="flex items-center justify-between text-ink-muted mb-2.5">
              <span className="text-sm font-medium text-ink-secondary">Applications Recorded</span>
              <BookOpen className="w-4.5 h-4.5 group-hover:text-teal-600 transition-colors" />
            </div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold text-ink-primary font-mono tracking-tight">
              {applications.length}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-ink-muted">
              {applications.length === 0 ? 'Start shortlisting target labs' : `${applications.filter((a) => a.status === 'Applied').length} active outreach sent`}
            </p>
          </div>

          {/* Card 3: Follow-ups Due */}
          <div
            onClick={() => onNavigate('tracker')}
            className={`wispr-card p-5 sm:p-6 cursor-pointer group ${
              pendingFollowups > 0 ? 'border-amber-300 bg-amber-50/50' : 'hover:border-teal-500'
            }`}
          >
            <div className="flex items-center justify-between text-ink-muted mb-2.5">
              <span className="text-sm font-medium text-ink-secondary">Follow-ups Due</span>
              <Clock className={`w-4.5 h-4.5 ${pendingFollowups > 0 ? 'text-amber-600' : 'group-hover:text-teal-600'}`} />
            </div>
            <div className={`text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold font-mono tracking-tight ${pendingFollowups > 0 ? 'text-amber-800' : 'text-ink-primary'}`}>
              {pendingFollowups}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-ink-muted">
              {pendingFollowups === 0 ? 'No reminders pending' : 'Requires follow-up attention'}
            </p>
          </div>

          {/* Card 4: Roadmap Tasks Completed */}
          <div
            onClick={() => onNavigate('roadmap')}
            className="wispr-card p-5 sm:p-6 cursor-pointer hover:border-teal-500 group"
          >
            <div className="flex items-center justify-between text-ink-muted mb-2.5">
              <span className="text-sm font-medium text-ink-secondary">Roadmap Progress</span>
              <CheckCircle2 className="w-4.5 h-4.5 group-hover:text-teal-600 transition-colors" />
            </div>
            <div className="text-3xl sm:text-4xl lg:text-5xl font-serif-title font-bold text-ink-primary font-mono tracking-tight">
              {completedTasksCount} <span className="text-xs sm:text-sm text-ink-muted font-normal font-sans">/ 22</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm text-ink-muted">
              {completedTasksCount === 0 ? 'Week 1 foundations ready' : `${Math.round((completedTasksCount / 22) * 100)}% completed`}
            </p>
          </div>
        </div>
      </section>

      {/* FEATURE SHOWCASE: Wispr Flow Interactive Annotation Comparison */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs uppercase font-mono tracking-wider text-ink-muted font-semibold">
            Live Analysis & Annotations
          </h3>
          <span className="text-xs text-teal-800 font-semibold font-mono">
            Based on feedback from 30+ faculty reviewers
          </span>
        </div>
        <WisprShowcase onLoadTemplateInStudio={() => onNavigate('email')} />
      </section>

      {/* WISPR FLOW BENTO GRID: Directory Discovery & Instant Matcher */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs sm:text-sm uppercase font-mono tracking-wider text-ink-muted font-bold">
            Directory & Workflow Bento
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Bento Card 1: Interactive Mini Faculty Matcher (7 Cols) */}
          <div className="md:col-span-7 wispr-card p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="wispr-pill bg-teal-50 text-teal-800 border-teal-200 text-xs font-medium px-3.5 py-1.5">
                  <GraduationCap className="w-4 h-4" />
                  Instant Matcher
                </span>
                <span className="text-xs font-mono text-ink-muted font-semibold">1,610+ Faculty</span>
              </div>
              <h4 className="text-2xl font-serif-title font-semibold text-ink-primary">
                Find Research Groups by Topic Overlap
              </h4>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Test matching your project interests against the active database:
              </p>

              {/* Mini keyword pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['Deep Learning', 'Robotics', 'Quantum', 'Catalysis', 'VLSI', 'Fluid Dynamics'].map((k) => (
                  <button
                    key={k}
                    onClick={() => setMiniQuery(k)}
                    className={`px-3 py-1 rounded-full text-xs sm:text-sm transition-all cursor-pointer border ${
                      miniQuery === k
                        ? 'bg-teal-700 text-white border-teal-700 font-semibold shadow-xs'
                        : 'bg-white hover:bg-stone-hover border-stone-line text-ink-secondary font-medium'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Preview */}
            <div className="space-y-2.5 pt-2 border-t border-stone-line/70">
              {livePreviewFaculty.map((f) => (
                <div
                  key={f.id}
                  onClick={() => onNavigate('faculty')}
                  className="p-3.5 bg-[#FDFCFB] hover:bg-stone-hover/70 rounded-xl border border-stone-line transition-all cursor-pointer flex items-center justify-between text-sm group"
                >
                  <div>
                    <span className="font-semibold text-ink-primary block group-hover:text-teal-800 transition-colors">{f.name}</span>
                    <span className="text-ink-muted text-xs sm:text-sm">
                      {f.institution} • {f.department}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-ink-muted group-hover:text-ink-primary group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('faculty')}
              className="text-sm font-semibold text-teal-700 hover:text-teal-900 flex items-center gap-2 pt-1 cursor-pointer"
            >
              <span>Explore all 1,600+ professors in Faculty Directory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bento Card 2: DRDO 50 Facilities & Route Checklist (5 Cols) */}
          <div className="md:col-span-5 wispr-card p-6 sm:p-8 space-y-5 flex flex-col justify-between bg-canvas-subtle/30">
            <div className="space-y-3">
              <span className="wispr-pill bg-amber-50 text-amber-800 border-amber-200 text-xs font-medium px-3.5 py-1.5">
                <Building2 className="w-4 h-4" />
                50 Defence Labs
              </span>
              <h4 className="text-2xl font-serif-title font-semibold text-ink-primary">
                DRDO Application Route
              </h4>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Defence labs operate under formal circulars. Never write cold emails assuming the Director is a student coordinator.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-stone-line bg-white space-y-2.5 text-xs sm:text-sm shadow-xs">
              <span className="font-mono text-xs uppercase font-bold text-ink-muted tracking-wider block">
                Standard Protocol
              </span>
              <div className="space-y-2 text-xs sm:text-sm text-ink-secondary">
                <p>1. Check official circulars at <code className="font-mono text-teal-800 font-semibold">drdo.gov.in</code></p>
                <p>2. Verify college bonafide certificate & NOC requirements</p>
                <p>3. If unlisted, send procedural inquiry via Template C</p>
              </div>
            </div>

            <button
              onClick={() => onNavigate('drdo')}
              className="w-full py-3 px-5 rounded-xl border border-stone-line bg-white hover:bg-stone-hover text-ink-primary text-sm font-semibold shadow-xs hover:shadow-subtle transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Browse 50 DRDO Labs</span>
              <ArrowRight className="w-4 h-4 text-teal-700" />
            </button>
          </div>
        </div>
      </section>

      {/* The 6-Stage Process (Prepare -> Explore -> Read -> Reach out -> Follow up -> Interview) */}
      <section className="rounded-3xl bg-white border border-stone-line p-6 sm:p-10 shadow-subtle space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-line pb-4">
          <div>
            <h3 className="text-2xl font-serif-title font-semibold text-ink-primary">
              The 6-Stage Application Process
            </h3>
            <p className="text-sm text-ink-muted mt-0.5">
              Prepare → Explore → Read → Reach out → Follow up → Interview
            </p>
          </div>
          <button
            onClick={() => onNavigate('roadmap')}
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <span>View Full 6-Week Roadmap</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {workflowSteps.map((step) => (
            <div
              key={step.num}
              onClick={step.action}
              className="p-5 rounded-2xl border border-stone-line hover:border-teal-500/50 bg-[#FDFCFB] hover:bg-stone-hover/50 hover:shadow-subtle transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-7 h-7 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs sm:text-sm font-mono font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                  <span className="text-xs text-ink-muted uppercase tracking-wider font-mono font-semibold">
                    Phase {step.num}
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-semibold text-ink-primary group-hover:text-teal-700 transition-colors">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-stone-line/60 flex items-center justify-between text-xs sm:text-sm text-teal-700 font-semibold">
                <span>Open module</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WISPR FLOW STYLE FAQ ACCORDION */}
      <section className="space-y-4">
        <div className="border-b border-stone-line pb-3">
          <h3 className="text-2xl font-serif-title font-semibold text-ink-primary">
            Frequently Asked Questions
          </h3>
          <p className="text-sm text-ink-muted mt-0.5">
            Objective guidance on cold emails, eligibility, and academic expectations.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaqIndex === idx;
            return (
              <div
                key={idx}
                className="wispr-card overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-canvas-subtle/30"
                >
                  <span className="font-semibold text-sm sm:text-base text-ink-primary font-serif-title">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-ink-muted shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-ink-muted shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-sm sm:text-base text-ink-secondary leading-relaxed border-t border-stone-line/60 mt-1 animate-fade-in">
                    <p className="pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

