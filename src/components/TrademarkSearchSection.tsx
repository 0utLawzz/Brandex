import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  ExternalLink,
  Search,
} from 'lucide-react';
import {
  JOURNAL_ENDPOINT,
  NICE_CLASSES,
  OFFICIAL_IPO_FEES,
} from '../data/brandexData';
import { fetchPublicJournalRecord } from '../lib/brandexDb';

interface JournalLookupRecord {
  application_id: string | number;
  journal_number: string | number | null;
  publication_date: string | null;
  mark_name: string | null;
  trademark_class: string | number | null;
  printed_page: string | number | null;
  pdf_page: string | number | null;
  source_url: string | null;
  logo_url?: string | null;
}

interface TrademarkSearchSectionProps {
  onRequestSearch: (prefillMessage: string) => void;
  linkedAppNumber?: string;
}

type ToolTab = 'journal' | 'class-finder' | 'fees';

function safeIpoUrl(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' && parsed.hostname === 'ipo.gov.pk') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function TrademarkSearchSection({
  onRequestSearch,
  linkedAppNumber,
}: TrademarkSearchSectionProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>('journal');

  // Live Journal Check lookup state
  const [appNumber, setAppNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [record, setRecord] = useState<JournalLookupRecord | null>(null);
  const [logoHidden, setLogoHidden] = useState(false);

  // Nice class filter state
  const [classQuery, setClassQuery] = useState('');

  // Fee estimator state
  const [classCount, setClassCount] = useState(1);
  const [includeSearch, setIncludeSearch] = useState(true);

  const classMatches = useMemo(() => {
    if (!classQuery.trim()) return NICE_CLASSES;
    const term = classQuery.trim().toLowerCase();
    return NICE_CLASSES.filter(
      (c) =>
        String(c.classNum) === term ||
        c.title.toLowerCase().includes(term) ||
        c.examples.toLowerCase().includes(term) ||
        c.keywords.some((k) => k.includes(term))
    );
  }, [classQuery]);

  const executeLookup = async (rawValue: string) => {
    const cleaned = rawValue.trim();
    if (!/^[0-9]{4,12}$/.test(cleaned)) {
      setRecord(null);
      setStatusMessage('Enter a valid numeric application number (4–12 digits).');
      return;
    }

    setLoading(true);
    setRecord(null);
    setLogoHidden(false);
    setStatusMessage('Searching for record…');

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);

    try {
      // 1. Check secure internal Firestore database first (exact-ID get only)
      const internal = await fetchPublicJournalRecord(cleaned);
      if (internal) {
        setRecord({
          application_id: internal.applicationNumber,
          journal_number: internal.journalNumber,
          publication_date: internal.journalDate,
          mark_name: internal.brandName,
          trademark_class: internal.trademarkClass,
          printed_page: internal.journalPage,
          pdf_page: internal.pdfPage,
          source_url: internal.sourceUrl || null,
          logo_url: internal.logoUrl || null,
        });
        setStatusMessage('Publication record found in Brandex database.');
        return;
      }

      // 2. Fallback to authorized public read-only Supabase REST endpoint (only when configured)
      if (!JOURNAL_ENDPOINT.anonKey) {
        setStatusMessage(
          `No publication record found for #${cleaned} in the Brandex database yet.`
        );
        return;
      }

      const url = new URL(JOURNAL_ENDPOINT.url);
      url.searchParams.set(
        'select',
        'application_id,journal_number,publication_date,mark_name,trademark_class,printed_page,pdf_page,source_url'
      );
      url.searchParams.set('application_id', `eq.${cleaned}`);
      url.searchParams.set('limit', '1');

      const response = await fetch(url.toString(), {
        headers: { apikey: JOURNAL_ENDPOINT.anonKey },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error('lookup unavailable');
      }

      const rows = (await response.json()) as unknown;
      if (!Array.isArray(rows) || rows.length === 0) {
        setStatusMessage(
          'No record found in the available publications. This does not mean the trademark is unpublished.'
        );
        return;
      }

      setRecord(rows[0] as JournalLookupRecord);
      setStatusMessage('Publication record found.');
    } catch {
      setStatusMessage('Search temporarily unavailable. Please try again.');
    } finally {
      window.clearTimeout(timer);
      setLoading(false);
    }
  };

  const handleJournalLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    await executeLookup(appNumber);
  };

  useEffect(() => {
    if (linkedAppNumber && /^[0-9]{4,12}$/.test(linkedAppNumber.trim())) {
      const cleaned = linkedAppNumber.trim();
      setActiveTab('journal');
      setAppNumber(cleaned);
      void executeLookup(cleaned);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [linkedAppNumber]);

  const ipoLink = record ? safeIpoUrl(record.source_url) : null;
  const perClassTotal = (includeSearch ? 1000 : 0) + 3000 + 9000;
  const grandTotal = perClassTotal * classCount;

  return (
    <section
      id="journal-check"
      aria-labelledby="bx-journal-title"
      className="bg-white py-12 sm:py-16 scroll-mt-20"
    >
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-[18px] border border-[#ded8ee] border-t-[5px] border-t-[#ed791f] p-6 sm:p-9 shadow-[0_12px_28px_rgba(35,30,92,0.08)]"
          style={{
            background: 'linear-gradient(135deg, #f4f1fb 0%, #ffffff 58%)',
          }}
        >
          {/* Header + Sober Tool Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-5">
            <div>
              <p className="font-sans text-xs font-medium tracking-wide text-[#c4540c] mb-1.5">
                IPO-Pakistan Trademark Journal · Public Read-Only Lookup
              </p>
              <h2
                id="bx-journal-title"
                className="font-display text-[26px] sm:text-[34px] text-[#231e5c] leading-[1.2] tracking-[-0.02em]"
              >
                Journal Check
              </h2>
            </div>

            <div
              className="inline-flex items-center p-1 bg-white border border-[#e4dfef] rounded-lg self-start md:self-auto"
              role="tablist"
              aria-label="Trademark tools"
            >
              {[
                { id: 'journal' as const, label: 'Journal Check' },
                { id: 'class-finder' as const, label: 'Nice Classes' },
                { id: 'fees' as const, label: 'IPO Fees' },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#231e5c] text-white'
                        : 'text-[#564d70] hover:text-[#231e5c]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeTab === 'journal' && (
            <div>
              <form
                onSubmit={handleJournalLookup}
                className="flex flex-col sm:flex-row gap-2.5 items-stretch my-5"
              >
                <input
                  id="bx-tm-number"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{4,12}"
                  maxLength={12}
                  value={appNumber}
                  onChange={(e) =>
                    setAppNumber(e.target.value.replace(/[^\d]/g, ''))
                  }
                  placeholder="Enter your trademark number"
                  aria-label="Trademark application number"
                  required
                  className="flex-1 min-w-[190px] px-4 py-3.5 bg-white text-[#231e5c] border border-[#bcb5ce] rounded-[9px] text-base placeholder:text-[#5b5869]/70 focus:outline-2 focus:outline-[#7468b3] focus:outline-offset-2 transition-colors tabular-nums"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#ed791f] hover:bg-[#d96712] disabled:opacity-70 disabled:cursor-wait text-white rounded-[9px] px-7 py-3.5 text-sm font-semibold min-w-[148px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {loading && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-4 h-4 border-2 border-white/45 border-t-white rounded-full animate-spin-slow"
                    />
                  )}
                  <span>{loading ? 'Searching…' : 'Search'}</span>
                </button>
              </form>

              {statusMessage && (
                <p
                  role="status"
                  aria-live="polite"
                  className="font-sans text-[13px] font-medium text-[#231e5c] my-3"
                >
                  {statusMessage}
                </p>
              )}

              {record && (
                <div className="bg-white border border-[#e4dfef] rounded-[12px] p-5 sm:p-6 mt-4 animate-journal-reveal">
                  <div
                    className={`grid gap-4 sm:gap-5 ${
                      ipoLink || (record.logo_url && !logoHidden)
                        ? 'grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(180px,250px)]'
                        : 'grid-cols-1'
                    }`}
                  >
                    <h3 className="md:col-span-full font-display text-[20px] text-[#231e5c] m-0">
                      Trademark Details
                    </h3>

                    {/* Left Column: Trademark Details */}
                    <dl className="grid grid-cols-1 gap-2.5 m-0">
                      <div className="bg-[#f5f3fa] rounded-[8px] px-4 py-3">
                        <dt className="text-[13px] font-medium text-[#564d70]">
                          Logo/Mark
                        </dt>
                        <dd className="font-serif text-[19px] font-semibold text-[#231e5c] mt-0.5 break-words">
                          {record.mark_name || 'Text name not verified'}
                        </dd>
                      </div>
                      <div className="bg-[#f5f3fa] rounded-[8px] px-4 py-3">
                        <dt className="text-[13px] font-medium text-[#564d70]">
                          Trademark Number
                        </dt>
                        <dd className="font-sans text-[18px] font-medium text-[#231e5c] mt-0.5 tabular-nums">
                          {String(record.application_id)}
                        </dd>
                      </div>
                      <div className="bg-[#f5f3fa] rounded-[8px] px-4 py-3">
                        <dt className="text-[13px] font-medium text-[#564d70]">
                          Class
                        </dt>
                        <dd className="font-sans text-[18px] font-medium text-[#231e5c] mt-0.5 tabular-nums">
                          {record.trademark_class || 'Not available'}
                        </dd>
                      </div>
                    </dl>

                    {/* Right Column: Reserved 250x250 logo area + View Now PDF button */}
                    {(ipoLink || (record.logo_url && !logoHidden)) && (
                      <div className="flex flex-col items-center md:items-stretch justify-end gap-3 min-w-0">
                        {record.logo_url && !logoHidden && (
                          <img
                            src={record.logo_url}
                            alt={`Trademark mark ${record.application_id}`}
                            onError={() => setLogoHidden(true)}
                            className="w-[250px] h-[250px] max-w-full object-contain self-center"
                            referrerPolicy="no-referrer"
                          />
                        )}
                        {ipoLink && (
                          <a
                            href={ipoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-[#ed791f] hover:bg-[#d96712] text-white font-semibold text-sm min-h-[44px] px-5 py-2.5 rounded-[8px] w-full transition-colors focus-visible:outline-2 focus-visible:outline-[#231e5c]"
                          >
                            <span>View Now</span>
                            <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}

                    {/* Full-Width Journal Publication Group */}
                    <h3 className="md:col-span-full font-display text-[20px] text-[#231e5c] pt-3.5 mt-1 border-t border-[#e4dfef]">
                      Journal Publication
                    </h3>
                    <dl className="md:col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 m-0">
                      <div className="bg-[#f5f3fa] rounded-[8px] px-4 py-3">
                        <dt className="text-[13px] font-medium text-[#564d70]">
                          Journal Number
                        </dt>
                        <dd className="font-sans text-[18px] font-medium text-[#231e5c] mt-0.5 tabular-nums">
                          {record.journal_number ?? 'Not available'}
                        </dd>
                      </div>
                      <div className="bg-[#f5f3fa] rounded-[8px] px-4 py-3">
                        <dt className="text-[13px] font-medium text-[#564d70]">
                          Journal Publication Date
                        </dt>
                        <dd className="font-sans text-[18px] font-medium text-[#231e5c] mt-0.5 tabular-nums">
                          {record.publication_date || 'Not available'}
                        </dd>
                      </div>
                      <div className="bg-[#f5f3fa] rounded-[8px] px-4 py-3">
                        <dt className="text-[13px] font-medium text-[#564d70]">
                          Journal Page
                        </dt>
                        <dd className="font-sans text-[18px] font-medium text-[#231e5c] mt-0.5 tabular-nums">
                          {record.printed_page || 'Not available'}
                        </dd>
                      </div>
                      <div className="bg-[#f5f3fa] rounded-[8px] px-4 py-3">
                        <dt className="text-[13px] font-medium text-[#564d70]">
                          PDF Page
                        </dt>
                        <dd className="font-sans text-[18px] font-medium text-[#231e5c] mt-0.5 tabular-nums">
                          {record.pdf_page || 'Not available'}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              )}

              {/* Exact Handover Disclaimer */}
              <div className="mt-4 pt-3 border-t border-[#e4dfef]/80 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="font-serif italic text-[12px] text-[#5b5869] leading-[1.55] space-y-0.5">
                  <span className="block">* Publication information only.</span>
                  <span className="block">
                    * Not a certificate of registration or a complete trademark status search.
                  </span>
                  <span className="block">* Verify against the original IPO journal.</span>
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onRequestSearch(
                      appNumber.trim()
                        ? `Please assist with an official TM-55 search / status check for trademark application #${appNumber.trim()}.`
                        : 'Please assist with an official TM-55 trademark availability search.'
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c4540c] hover:text-[#231e5c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Full TM-55 Search</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'class-finder' && (
            <div className="bg-white border border-[#e4dfef] rounded-[12px] p-5 sm:p-6 animate-journal-reveal">
              <div className="relative mb-5">
                <Search
                  className="w-4 h-4 text-[#5b5869] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={classQuery}
                  onChange={(e) => setClassQuery(e.target.value)}
                  placeholder="Search goods or services (e.g. rice, software, restaurant, clothing, juice)..."
                  aria-label="Search Nice classification"
                  className="w-full h-11 pl-10 pr-4 text-sm text-[#231e5c] bg-[#f5f3fa] border border-[#e4dfef] rounded-lg focus:bg-white focus:border-[#231e5c]"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8">
                {classMatches.map((entry) => (
                  <div
                    key={entry.classNum}
                    className="py-3.5 border-b border-[#e4dfef] flex flex-col justify-between gap-1.5"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#5b5869] mb-0.5">
                        <span className="font-semibold text-[#c4540c] tabular-nums">
                          Class {entry.classNum}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.type}</span>
                      </div>
                      <h3 className="font-sans text-sm font-semibold text-[#231e5c]">
                        {entry.title}
                      </h3>
                      <p className="text-xs text-[#5b5869] mt-0.5">
                        {entry.examples}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onRequestSearch(
                          `I need trademark registration guidance for Nice Class ${entry.classNum} (${entry.title}).`
                        )
                      }
                      className="text-xs font-medium text-[#231e5c] hover:text-[#c4540c] self-start mt-1 cursor-pointer"
                    >
                      Inquire for Class {entry.classNum} →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'fees' && (
            <div className="bg-white border border-[#e4dfef] rounded-[12px] p-5 sm:p-6 animate-journal-reveal">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-xl text-[#231e5c] mb-1">
                    Official IPO-Pakistan Fee Guide (Per Class)
                  </h3>
                  <p className="text-sm text-[#5b5869] mb-4">
                    Statutory government fees are charged per mark and per class. Professional legal fees are quoted separately.
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#e4dfef] text-xs font-semibold text-[#564d70]">
                          <th className="py-2.5 pr-4">Form</th>
                          <th className="py-2.5 px-4">Stage</th>
                          <th className="py-2.5 pl-4 text-right">Official Fee</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e4dfef]/80 text-sm">
                        {OFFICIAL_IPO_FEES.map((row) => (
                          <tr key={row.form}>
                            <td className="py-3 pr-4 font-medium text-[#231e5c] tabular-nums whitespace-nowrap">
                              {row.form}
                            </td>
                            <td className="py-3 px-4">
                              <p className="font-sans font-medium text-[#231e5c]">
                                {row.stage}
                              </p>
                              <p className="text-xs text-[#5b5869]">{row.note}</p>
                            </td>
                            <td className="py-3 pl-4 text-right font-semibold text-[#231e5c] tabular-nums whitespace-nowrap">
                              PKR {row.feePkr.toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#f5f3fa] border border-[#e4dfef] rounded-lg p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Calculator className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                    <h4 className="font-sans text-sm font-semibold text-[#231e5c]">
                      Fee Estimator
                    </h4>
                  </div>
                  <label
                    htmlFor="bx-class-count"
                    className="flex items-center justify-between text-xs font-medium text-[#564d70] mb-2"
                  >
                    <span>Number of Nice Classes</span>
                    <span className="font-semibold text-[#231e5c] tabular-nums">
                      {classCount}
                    </span>
                  </label>
                  <input
                    id="bx-class-count"
                    type="range"
                    min={1}
                    max={10}
                    value={classCount}
                    onChange={(e) => setClassCount(Number(e.target.value))}
                    className="w-full accent-[#ed791f] cursor-pointer"
                  />
                  <label className="flex items-center gap-2 text-xs text-[#231e5c] mt-4 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeSearch}
                      onChange={(e) => setIncludeSearch(e.target.checked)}
                      className="w-4 h-4 accent-[#ed791f] cursor-pointer"
                    />
                    <span>Include TM-55 pre-filing search (PKR 1,000 / class)</span>
                  </label>
                  <div className="mt-5 pt-4 border-t border-[#e4dfef] flex items-baseline justify-between">
                    <span className="text-xs text-[#564d70]">Est. official total</span>
                    <span className="font-sans text-2xl font-bold text-[#231e5c] tabular-nums">
                      PKR {grandTotal.toLocaleString()}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onRequestSearch(
                        `Please share a detailed quote for trademark registration across ${classCount} class${
                          classCount > 1 ? 'es' : ''
                        }${includeSearch ? ' including TM-55 search' : ''}.`
                      )
                    }
                    className="w-full mt-4 py-2.5 px-4 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-lg transition-colors cursor-pointer"
                  >
                    Request Detailed Quote
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
