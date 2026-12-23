import { useState } from 'react';
import { Check, Clock, Search, Building2, ShieldCheck } from 'lucide-react';
import {
  MOCK_TRACKING_RECORDS,
  type TrackingRecord,
} from '../data/brandexData';

export function StatusTracker() {
  const [trackingInput, setTrackingInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeRecord, setActiveRecord] = useState<TrackingRecord | null>(
    MOCK_TRACKING_RECORDS[0]
  );
  const [statusNote, setStatusNote] = useState('');

  const runLookup = (rawId: string) => {
    const cleaned = rawId.trim().toUpperCase();
    if (!cleaned) {
      setStatusNote('Enter an application tracking ID (e.g. TM-2025-659022 or INC-2025-10482).');
      return;
    }

    setLoading(true);
    setStatusNote('');

    window.setTimeout(() => {
      const found = MOCK_TRACKING_RECORDS.find(
        (r) =>
          r.id.toUpperCase() === cleaned ||
          r.id.replace(/[^A-Z0-9]/gi, '').endsWith(cleaned.replace(/[^A-Z0-9]/gi, ''))
      );

      if (found) {
        setActiveRecord(found);
        setStatusNote(`Showing preview milestone timeline for ${found.id}.`);
      } else {
        setActiveRecord(null);
        setStatusNote(
          `No sample record matched "${cleaned}". Try one of the preview tracking IDs below.`
        );
      }
      setLoading(false);
    }, 320);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(trackingInput);
  };

  return (
    <section
      id="status-tracker"
      aria-labelledby="bx-tracker-title"
      className="bg-[#f5f3fa] border-y border-[#e4dfef] py-14 sm:py-18 scroll-mt-20"
    >
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-medium tracking-wide text-[#c4540c] mb-1.5">
              Preview Status Tracker · Sample Data Only
            </p>
            <h2
              id="bx-tracker-title"
              className="font-display text-2xl sm:text-[32px] text-[#231e5c] leading-tight"
            >
              Trademark & Incorporation Status Tracker
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5b5869] max-w-sm">
            Enter a tracking ID to preview live milestone progress across IPO-Pakistan and SECP filing stages.
          </p>
        </div>

        <div className="bg-white border border-[#e4dfef] rounded-[16px] p-5 sm:p-8 shadow-[0_8px_24px_rgba(35,30,92,0.05)]">
          {/* Search Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-2.5 items-stretch"
          >
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#5b5869] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                placeholder="Enter Tracking ID (e.g. TM-2025-659022 or INC-2025-10482)"
                aria-label="Application tracking ID"
                className="w-full h-12 pl-10 pr-4 bg-[#f5f3fa] focus:bg-white text-[#231e5c] border border-[#bcb5ce] rounded-[9px] text-sm sm:text-base placeholder:text-[#5b5869]/75 focus:outline-2 focus:outline-[#231e5c] tabular-nums transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-12 px-7 text-sm font-semibold text-white bg-[#231e5c] hover:bg-[#1a1647] disabled:opacity-70 rounded-[9px] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              {loading && (
                <span
                  aria-hidden="true"
                  className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin-slow"
                />
              )}
              <span>{loading ? 'Checking…' : 'Track Progress'}</span>
            </button>
          </form>

          {/* Quick Sample IDs */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-3 text-xs text-[#5b5869]">
            <span>Sample IDs:</span>
            {MOCK_TRACKING_RECORDS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => {
                  setTrackingInput(sample.id);
                  runLookup(sample.id);
                }}
                className={`font-medium underline underline-offset-2 transition-colors cursor-pointer tabular-nums ${
                  activeRecord?.id === sample.id
                    ? 'text-[#ed791f]'
                    : 'text-[#231e5c] hover:text-[#ed791f]'
                }`}
              >
                {sample.id}
              </button>
            ))}
          </div>

          {statusNote && (
            <p
              role="status"
              aria-live="polite"
              className="font-sans text-xs font-medium text-[#231e5c] mt-4"
            >
              {statusNote}
            </p>
          )}

          {/* Milestone Result */}
          {activeRecord && (
            <div
              key={activeRecord.id}
              className="mt-6 pt-6 border-t border-[#e4dfef] animate-journal-reveal"
            >
              {/* Summary Strip */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#564d70] mb-1">
                    {activeRecord.type === 'Trademark' ? (
                      <ShieldCheck className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                    ) : (
                      <Building2 className="w-4 h-4 text-[#231e5c]" aria-hidden="true" />
                    )}
                    <span className="font-medium text-[#231e5c]">
                      {activeRecord.type}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{activeRecord.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeRecord.office}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl text-[#231e5c]">
                    {activeRecord.entityName}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5b5869] mt-0.5">
                    {activeRecord.classOrStructure} · Updated {activeRecord.lastUpdated}
                  </p>
                </div>

                <div className="lg:text-right shrink-0">
                  <p className="text-xs text-[#564d70]">Current Stage</p>
                  <p className="font-sans text-sm font-semibold text-[#c4540c] mt-0.5">
                    {activeRecord.currentStage}
                  </p>
                  <p className="text-xs text-[#5b5869] mt-0.5">
                    {activeRecord.nextEstimate}
                  </p>
                </div>
              </div>

              {/* Smooth Progress Bar */}
              <div className="mb-7">
                <div className="flex items-center justify-between text-xs font-medium text-[#564d70] mb-2">
                  <span>Milestone Completion</span>
                  <span className="font-semibold text-[#231e5c] tabular-nums">
                    {activeRecord.progressPercent}%
                  </span>
                </div>
                <div
                  className="w-full h-2.5 bg-[#f5f3fa] border border-[#e4dfef] rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={activeRecord.progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-[#ed791f] transition-all duration-700 ease-out rounded-full"
                    style={{ width: `${activeRecord.progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Vertical / Responsive Milestone Steps */}
              <ol className="grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-4">
                {activeRecord.milestones.map((step, idx) => {
                  const isDone = step.status === 'completed';
                  const isCurrent = step.status === 'current';
                  return (
                    <li
                      key={step.title}
                      className="relative flex md:flex-col items-start gap-3 md:gap-2.5"
                    >
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border transition-colors ${
                            isDone
                              ? 'bg-[#231e5c] border-[#231e5c] text-white'
                              : isCurrent
                              ? 'bg-[#ed791f] border-[#ed791f] text-white'
                              : 'bg-white border-[#bcb5ce] text-[#564d70]'
                          }`}
                        >
                          {isDone ? (
                            <Check className="w-4 h-4" aria-hidden="true" />
                          ) : isCurrent ? (
                            <Clock className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <span className="tabular-nums">{idx + 1}</span>
                          )}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <p
                          className={`font-sans text-[11px] font-semibold uppercase tracking-wide ${
                            isDone
                              ? 'text-[#231e5c]'
                              : isCurrent
                              ? 'text-[#c4540c]'
                              : 'text-[#5b5869]'
                          }`}
                        >
                          {isDone ? 'Completed' : isCurrent ? 'In Progress' : 'Upcoming'}
                        </p>
                        <h4 className="font-sans text-sm font-semibold text-[#231e5c] mt-0.5 leading-snug">
                          {step.title}
                        </h4>
                        <p className="text-xs text-[#5b5869] mt-1 leading-relaxed">
                          {step.detail}
                        </p>
                        <p className="font-sans text-[11px] font-medium text-[#564d70] mt-1.5 tabular-nums">
                          {step.date}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          <p className="font-serif italic text-[12px] text-[#5b5869] mt-6 pt-3 border-t border-[#e4dfef]/80">
            * Demonstration status tracker using sample preview records only. For confidential live case status, contact our legal desk directly at +92-336-0015004 or info@brandex.pk.
          </p>
        </div>
      </div>
    </section>
  );
}
