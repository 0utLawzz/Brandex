import { useEffect, useState } from 'react';
import { Building2, Check, Clock, Copy, FileSearch, Lock, Search, ShieldCheck } from 'lucide-react';
import {
  buildShareableTrackUrl,
  fetchPublicStatusRecord,
  SAMPLE_STATUS_RECORDS,
  STAGE_DEFS,
  TRACKING_ID_RE,
  type StatusRecordDoc,
} from '../lib/brandexDb';

type StatusViewRecord = Omit<StatusRecordDoc, 'updatedBy' | 'updatedAt'> & {
  source: 'database' | 'sample';
};

const INITIAL_RECORD: StatusViewRecord = {
  ...SAMPLE_STATUS_RECORDS[0],
  source: 'sample',
};

interface StatusTrackerProps {
  initialTrackingId?: string;
  onOpenJournal?: (appNumber: string) => void;
}

export function StatusTracker({
  initialTrackingId,
  onOpenJournal,
}: StatusTrackerProps = {}) {
  const [trackingInput, setTrackingInput] = useState(initialTrackingId || '');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [activeRecord, setActiveRecord] = useState<StatusViewRecord | null>(
    INITIAL_RECORD
  );
  const [statusNote, setStatusNote] = useState('');

  const runLookup = async (rawId: string) => {
    const cleaned = rawId.trim().toUpperCase();
    if (!cleaned) {
      setStatusNote(
        'Enter a tracking ID (e.g. TM-2025-648120, TM-2025-657103, or CP-2025-10482).'
      );
      return;
    }

    if (!TRACKING_ID_RE.test(cleaned)) {
      setActiveRecord(null);
      setStatusNote(
        'Use the format TM-YYYY-XXXXXX or CP-YYYY-XXXXX (for example: TM-2025-648120 or CP-2025-10482).'
      );
      return;
    }

    setLoading(true);
    setStatusNote('');

    try {
      // 1. Check secure internal Firestore database first (exact-ID get only)
      const remote = await fetchPublicStatusRecord(cleaned);
      if (remote) {
        setActiveRecord({ ...remote, source: 'database' });
        setStatusNote(`Live milestone status loaded for ${remote.trackingId}.`);
        return;
      }

      // 2. Fall back to built-in sample IDs before admin seeds the database
      const sample = SAMPLE_STATUS_RECORDS.find(
        (r) => r.trackingId.toUpperCase() === cleaned
      );
      if (sample) {
        setActiveRecord({ ...sample, source: 'sample' });
        setStatusNote(`Showing sample 4-stage record for ${sample.trackingId}.`);
        return;
      }

      setActiveRecord(null);
      setStatusNote(
        `No record matched "${cleaned}". Verify your ID or try one of the sample TM / CP IDs below.`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialTrackingId && TRACKING_ID_RE.test(initialTrackingId.trim().toUpperCase())) {
      const cleaned = initialTrackingId.trim().toUpperCase();
      setTrackingInput(cleaned);
      void runLookup(cleaned);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTrackingId]);

  const handleCopyShareLink = async (trackingId: string) => {
    const shareUrl = buildShareableTrackUrl(trackingId);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(true);
      setStatusNote(`Direct link copied for ${trackingId}.`);
      window.setTimeout(() => setCopiedId(false), 2600);
    } catch {
      setStatusNote(`Share link: ${shareUrl}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runLookup(trackingInput);
  };

  const progressPercent = activeRecord
    ? Math.round((activeRecord.currentStage / 4) * 100)
    : 0;

  return (
    <section
      id="status-tracker"
      aria-labelledby="bx-tracker-title"
      className="bg-[#f5f3fa] border-y border-[#e4dfef] py-16 sm:py-22 scroll-mt-20"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-2 flex items-center gap-2">
              <span aria-hidden="true" className="inline-block w-6 h-[1.5px] bg-[#ed791f]" />
              <span>4-Stage Case Progress</span>
            </p>
            <h2
              id="bx-tracker-title"
              className="font-display text-3xl sm:text-[38px] text-[#231e5c] leading-tight"
            >
              Brandex Status Tracker
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5b5869] max-w-sm leading-relaxed">
            Enter your exact <strong className="text-[#231e5c] font-semibold">TM-</strong> or{' '}
            <strong className="text-[#231e5c] font-semibold">CP-</strong> tracking ID to inspect your 4-stage milestone status.
          </p>
        </div>

        <div className="bg-white border border-[#e4dfef] rounded-2xl p-5 sm:p-8 shadow-[0_14px_38px_-16px_rgba(35,30,92,0.12)]">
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
                onChange={(e) => setTrackingInput(e.target.value.toUpperCase())}
                placeholder="Enter ID (e.g. TM-2025-648120 or CP-2025-10482)"
                aria-label="Brandex Status Tracker ID"
                maxLength={24}
                className="w-full h-12 pl-10 pr-4 bg-[#f5f3fa] focus:bg-white text-[#231e5c] border border-[#bcb5ce] rounded-lg text-sm sm:text-base placeholder:text-[#5b5869]/75 focus:outline-2 focus:outline-[#231e5c] tabular-nums transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-12 px-7 text-sm font-semibold text-white bg-[#231e5c] hover:bg-[#1a1647] disabled:opacity-70 rounded-lg transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer bx-hover-glow"
            >
              {loading && (
                <span
                  aria-hidden="true"
                  className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin-slow"
                />
              )}
              <span>{loading ? 'Checking…' : 'Track Status'}</span>
            </button>
          </form>

          {/* Quick Sample IDs (TM + CP formats) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-3.5 text-xs text-[#5b5869]">
            <span className="font-medium text-[#231e5c]">Sample IDs:</span>
            {SAMPLE_STATUS_RECORDS.map((sample) => (
              <button
                key={sample.trackingId}
                type="button"
                onClick={() => {
                  setTrackingInput(sample.trackingId);
                  void runLookup(sample.trackingId);
                }}
                className={`font-semibold underline underline-offset-2 transition-colors cursor-pointer tabular-nums ${
                  activeRecord?.trackingId === sample.trackingId
                    ? 'text-[#ed791f]'
                    : 'text-[#231e5c] hover:text-[#ed791f]'
                }`}
              >
                {sample.trackingId}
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

          {/* Sleek Dark Navy / Orange 4-Stage Status Card */}
          {activeRecord && (
            <div
              key={`${activeRecord.trackingId}-${activeRecord.currentStage}`}
              className="mt-6 rounded-2xl bg-[#1a1647] text-white border border-[#3c347a] p-6 sm:p-8 shadow-[10px_10px_0_rgba(237,121,31,0.22)] animate-journal-reveal"
            >
              {/* Top Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/12">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-sans text-white/75">
                  {activeRecord.recordType === 'TM' ? (
                    <ShieldCheck className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                  ) : (
                    <Building2 className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                  )}
                  <span className="font-semibold uppercase tracking-[0.1em] text-white">
                    {activeRecord.recordType === 'TM' ? 'Trademark (TM)' : 'Copyright / Corporate (CP)'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#ffb776] font-semibold">
                    {activeRecord.trackingId}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyShareLink(activeRecord.trackingId)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white font-sans text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    {copiedId ? (
                      <Check className="w-3 h-3 text-[#ffb776]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3 h-3 text-[#ffb776]" aria-hidden="true" />
                    )}
                    <span>{copiedId ? 'Link Copied' : 'Copy Status Link'}</span>
                  </button>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#ed791f]/50 bg-[#ed791f]/15 text-[#ffb776] font-sans text-[11px] font-semibold uppercase tracking-[0.08em]">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    <span>{activeRecord.source === 'database' ? 'Verified Internal Record' : 'Sample Preview'}</span>
                  </span>
                </div>
              </div>

              {activeRecord.linkedJournalAppNo && onOpenJournal && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/8 border border-white/14 px-4 py-3 text-xs">
                  <span className="text-white/80">
                    Linked Journal Check Application #: <strong className="text-white tabular-nums">{activeRecord.linkedJournalAppNo}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenJournal(activeRecord.linkedJournalAppNo!)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#ffb776] hover:text-white cursor-pointer"
                  >
                    <FileSearch className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Linked Journal Record →</span>
                  </button>
                </div>
              )}

              {/* Entity & Current Stage Summary */}
              <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">
                    {activeRecord.entityName}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/72 mt-1">
                    {activeRecord.scopeLabel} · {activeRecord.office}
                  </p>
                </div>

                <div className="lg:text-right shrink-0">
                  <p className="text-[11px] uppercase tracking-[0.1em] text-white/60">
                    Stage 0{activeRecord.currentStage} of 04
                  </p>
                  <p className="font-sans text-sm font-semibold text-[#ffb776] mt-0.5">
                    {activeRecord.stageLabel}
                  </p>
                  {activeRecord.nextEstimate && (
                    <p className="text-xs text-white/65 mt-0.5">
                      {activeRecord.nextEstimate}
                    </p>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="my-6">
                <div className="flex items-center justify-between text-xs font-medium text-white/70 mb-2">
                  <span>4-Stage Completion</span>
                  <span className="font-semibold text-white tabular-nums">
                    {progressPercent}%
                  </span>
                </div>
                <div
                  className="w-full h-2 bg-white/12 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full bg-[#ed791f] transition-all duration-700 ease-out rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* 4-Stage Milestone Stack (inspired by clean dark slate step design) */}
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {activeRecord.milestones.slice(0, 4).map((step, idx) => {
                  const isDone = step.status === 'completed';
                  const isCurrent = step.status === 'current';
                  return (
                    <li
                      key={step.title}
                      className={`rounded-xl p-4 border transition-colors ${
                        isCurrent
                          ? 'bg-[#2a2468] border-[#ed791f]/80 shadow-[0_0_0_3px_rgba(237,121,31,0.16)]'
                          : isDone
                          ? 'bg-white/8 border-white/18'
                          : 'bg-white/[0.03] border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-sans text-[11px] font-bold tracking-[0.12em] text-[#ffb776] tabular-nums">
                          {STAGE_DEFS[idx]?.num || `0${idx + 1}`}
                        </span>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                            isDone
                              ? 'bg-[#ed791f] border-[#ed791f] text-[#1a1647]'
                              : isCurrent
                              ? 'border-[#ed791f] text-[#ffb776]'
                              : 'border-white/25 text-white/40'
                          }`}
                        >
                          {isDone ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : isCurrent ? (
                            <Clock className="w-3 h-3" aria-hidden="true" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          )}
                        </span>
                      </div>

                      <h4 className="font-sans text-sm font-semibold text-white leading-snug">
                        {step.title}
                      </h4>
                      <p className="text-xs text-white/68 mt-1.5 leading-relaxed">
                        {step.detail}
                      </p>
                      <p className="font-sans text-[11px] font-medium text-[#ffb776]/90 mt-3 tabular-nums">
                        {step.date}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          <p className="text-[12px] text-[#5b5869] mt-6 pt-3.5 border-t border-[#e4dfef]/80 leading-relaxed">
            * Security notice: Public lookup accepts exact tracking IDs only and displays non-confidential milestone status without exposing private client contact details. For full case documentation, contact <strong className="text-[#231e5c]">+92-336-0015009</strong> or <strong className="text-[#231e5c]">info@brandex.pk</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
