import { useCallback, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  Copy,
  Database,
  FileSearch,
  Inbox,
  Layers,
  LayoutTemplate,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  googleProvider,
} from '../lib/firebase';
import {
  addAdminStaff,
  buildFourMilestones,
  buildShareableTrackUrl,
  checkCurrentUserIsAdmin,
  isBootstrapAdminEmail,
  listAdmins,
  listCmsServicesAdmin,
  listInquiriesAdmin,
  listJournalRecordsAdmin,
  listPageSectionsAdmin,
  listStatusRecordsAdmin,
  removeAdminStaff,
  removeJournalRecord,
  removeStatusRecord,
  seedSampleDatabaseRecords,
  STAGE_DEFS,
  TM_NUMBER_RE,
  TRACKING_ID_RE,
  upsertJournalRecord,
  upsertStatusRecord,
  type AdminUserDoc,
  type CmsServiceDoc,
  type InquiryMessageDoc,
  type JournalRecordDoc,
  type PageSectionDoc,
  type StatusRecordDoc,
} from '../lib/brandexDb';
import {
  AdminMessagesTab,
  AdminSectionsTab,
  AdminServicesTab,
} from '../components/AdminCmsTabs';

interface AdminPageProps {
  onNavigate: (path: string) => void;
  onContentChanged?: () => void;
}

type AdminTab = 'messages' | 'status' | 'journal' | 'services' | 'sections' | 'security';

export function AdminPage({ onNavigate, onContentChanged }: AdminPageProps) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('messages');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const [statusRecords, setStatusRecords] = useState<StatusRecordDoc[]>([]);
  const [journalRecords, setJournalRecords] = useState<JournalRecordDoc[]>([]);
  const [cmsServices, setCmsServices] = useState<CmsServiceDoc[]>([]);
  const [pageSections, setPageSections] = useState<PageSectionDoc[]>([]);
  const [messages, setMessages] = useState<InquiryMessageDoc[]>([]);
  const [admins, setAdmins] = useState<AdminUserDoc[]>([]);

  // Status Tracker form state
  const [editingStatus, setEditingStatus] = useState(false);
  const [stId, setStId] = useState('TM-2025-');
  const [stEntity, setStEntity] = useState('');
  const [stScope, setStScope] = useState('Class 35 · Services');
  const [stOffice, setStOffice] = useState('Islamabad Base Office');
  const [stStage, setStStage] = useState<1 | 2 | 3 | 4>(1);
  const [stEstimate, setStEstimate] = useState('');
  const [stLinkedJournal, setStLinkedJournal] = useState('');
  const [stDates, setStDates] = useState<[string, string, string, string]>(['', '', '', '']);

  // Journal Check form state
  const [editingJournal, setEditingJournal] = useState(false);
  const [jrAppNo, setJrAppNo] = useState('');
  const [jrBrand, setJrBrand] = useState('');
  const [jrClass, setJrClass] = useState('');
  const [jrNumber, setJrNumber] = useState('');
  const [jrDate, setJrDate] = useState('');
  const [jrPage, setJrPage] = useState('');
  const [jrPdfPage, setJrPdfPage] = useState('');
  const [jrLogo, setJrLogo] = useState('');
  const [jrSource, setJrSource] = useState('');

  // Bulk CSV import state (Journal Check)
  const [bulkCsv, setBulkCsv] = useState('');

  // Staff admin form state
  const [staffUid, setStaffUid] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffName, setStaffName] = useState('');

  const flash = (kind: 'ok' | 'err', text: string) => {
    setFeedback({ kind, text });
  };

  const refreshData = useCallback(async () => {
    setBusy(true);
    try {
      const [sRows, jRows, svcRows, secRows, msgRows, aRows] = await Promise.all([
        listStatusRecordsAdmin(),
        listJournalRecordsAdmin(),
        listCmsServicesAdmin(),
        listPageSectionsAdmin(),
        listInquiriesAdmin(),
        listAdmins().catch(() => [] as AdminUserDoc[]),
      ]);
      setStatusRecords(sRows);
      setJournalRecords(jRows);
      setCmsServices(svcRows);
      setPageSections(secRows);
      setMessages(msgRows);
      setAdmins(aRows);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Unable to load records.');
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }
      try {
        const ok = await checkCurrentUserIsAdmin();
        setIsAdmin(ok);
        if (ok) {
          void refreshData();
        }
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, [refreshData]);

  const handleSignIn = async () => {
    setFeedback(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Google sign-in cancelled.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setStatusRecords([]);
    setJournalRecords([]);
    setCmsServices([]);
    setPageSections([]);
    setMessages([]);
    setAdmins([]);
    setFeedback(null);
  };

  const resetStatusForm = () => {
    setEditingStatus(false);
    setStId('TM-2025-');
    setStEntity('');
    setStScope('Class 35 · Services');
    setStOffice('Islamabad Base Office');
    setStStage(1);
    setStEstimate('');
    setStLinkedJournal('');
    setStDates(['', '', '', '']);
  };

  const handleSaveStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedId = stId.trim().toUpperCase();
    if (!TRACKING_ID_RE.test(cleanedId)) {
      flash('err', 'Tracking ID must match TM-YYYY-XXXXXX or CP-YYYY-XXXXX.');
      return;
    }
    setBusy(true);
    try {
      await upsertStatusRecord(
        {
          trackingId: cleanedId,
          recordType: cleanedId.startsWith('CP-') ? 'CP' : 'TM',
          entityName: stEntity,
          scopeLabel: stScope,
          office: stOffice,
          currentStage: stStage,
          stageLabel: STAGE_DEFS[stStage - 1].title,
          nextEstimate: stEstimate,
          linkedJournalAppNo: stLinkedJournal.trim(),
          milestones: buildFourMilestones(stStage, stDates),
        },
        editingStatus
      );
      flash('ok', `Saved 4-stage record ${cleanedId}.`);
      resetStatusForm();
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save status record.');
    } finally {
      setBusy(false);
    }
  };

  const handleAdvanceStage = async (rec: StatusRecordDoc) => {
    const nextStage = (rec.currentStage < 4 ? rec.currentStage + 1 : 4) as 1 | 2 | 3 | 4;
    if (nextStage === rec.currentStage) return;
    setBusy(true);
    try {
      const dates = rec.milestones.map((m) => m.date) as [string, string, string, string];
      const details = rec.milestones.map((m) => m.detail) as [string, string, string, string];
      await upsertStatusRecord(
        {
          ...rec,
          currentStage: nextStage,
          stageLabel: STAGE_DEFS[nextStage - 1].title,
          milestones: buildFourMilestones(nextStage, dates, details),
        },
        true
      );
      flash('ok', `Advanced ${rec.trackingId} to Stage 0${nextStage}.`);
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Could not advance stage.');
    } finally {
      setBusy(false);
    }
  };

  const resetJournalForm = () => {
    setEditingJournal(false);
    setJrAppNo('');
    setJrBrand('');
    setJrClass('');
    setJrNumber('');
    setJrDate('');
    setJrPage('');
    setJrPdfPage('');
    setJrLogo('');
    setJrSource('');
  };

  const handleSaveJournal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!TM_NUMBER_RE.test(jrAppNo.trim())) {
      flash('err', 'Application number must be 4–12 numeric digits.');
      return;
    }
    setBusy(true);
    try {
      await upsertJournalRecord(
        {
          applicationNumber: jrAppNo.trim(),
          brandName: jrBrand,
          trademarkClass: jrClass,
          journalNumber: jrNumber,
          journalDate: jrDate,
          journalPage: jrPage,
          pdfPage: jrPdfPage,
          logoUrl: jrLogo,
          sourceUrl: jrSource,
        },
        editingJournal
      );
      flash('ok', `Saved journal entry #${jrAppNo.trim()}.`);
      resetJournalForm();
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to save journal record.');
    } finally {
      setBusy(false);
    }
  };

  const handleBulkCsvImport = async () => {
    const lines = bulkCsv
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) {
      flash('err', 'Paste at least one CSV line first.');
      return;
    }
    if (lines.length > 25) {
      flash('err', 'For safety, bulk import accepts up to 25 rows per batch.');
      return;
    }
    setBusy(true);
    let saved = 0;
    try {
      for (const line of lines) {
        const parts = line.split(',').map((p) => p.trim());
        const [appNo, brand, cls, issue, date, page, pdfPg, src = ''] = parts;
        if (!appNo || !TM_NUMBER_RE.test(appNo) || !brand) continue;
        await upsertJournalRecord(
          {
            applicationNumber: appNo,
            brandName: brand,
            trademarkClass: cls || '—',
            journalNumber: issue || 'Official Issue',
            journalDate: date || '—',
            journalPage: page || '—',
            pdfPage: pdfPg || '—',
            logoUrl: '',
            sourceUrl: src,
          },
          journalRecords.some((j) => j.applicationNumber === appNo)
        );
        saved += 1;
      }
      flash('ok', `Imported ${saved} validated journal record(s).`);
      setBulkCsv('');
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Bulk import stopped.');
    } finally {
      setBusy(false);
    }
  };

  const handleSeedSamples = async () => {
    setBusy(true);
    try {
      const res = await seedSampleDatabaseRecords();
      flash('ok', `Seeded ${res.seeded} non-PII sample records (TM/CP tracker + journal demos).`);
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Could not seed sample records.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await addAdminStaff(staffUid, staffEmail, staffName);
      flash('ok', `Granted admin access to ${staffEmail}.`);
      setStaffUid('');
      setStaffEmail('');
      setStaffName('');
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Failed to add admin.');
    } finally {
      setBusy(false);
    }
  };

  const isOwner = isBootstrapAdminEmail(user?.email, user?.emailVerified);

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#f5f3fa]">
        <p className="font-sans text-sm text-[#5b5869]">Verifying secure session…</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <section className="min-h-[70vh] bg-[#f5f3fa] py-16 sm:py-24 px-4">
        <div className="max-w-lg mx-auto bg-white border border-[#e4dfef] rounded-2xl p-8 sm:p-10 shadow-[0_18px_46px_-20px_rgba(35,30,92,0.16)] text-center">
          <div className="w-12 h-12 rounded-full bg-[#231e5c] text-[#ed791f] flex items-center justify-center mx-auto mb-5">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-2">
            Internal Backend Portal
          </p>
          <h1 className="font-display text-3xl text-[#231e5c] mb-3">
            Brandex Staff Access
          </h1>
          <p className="text-sm text-[#5b5869] leading-relaxed mb-6">
            Authorized staff only. Sign in with your verified Google account to manage the Journal Check database and 4-stage Brandex Status Tracker records.
          </p>

          {user && !isAdmin && (
            <div className="mb-5 p-4 rounded-xl bg-[#fff4ed] border border-[#f5c7a3] text-xs text-[#9c3e08] text-left">
              Signed in as <strong>{user.email}</strong>, which does not currently hold administrator access. Ask the primary owner ({BOOTSTRAP_ADMIN_EMAIL}) to add your UID: <code className="font-mono break-all">{user.uid}</code>
            </div>
          )}

          {feedback && (
            <p className="mb-4 text-xs font-medium text-[#c4540c]">{feedback.text}</p>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {!user ? (
              <button
                type="button"
                onClick={() => void handleSignIn()}
                className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#231e5c] hover:bg-[#ed791f] rounded-lg transition-colors cursor-pointer bx-hover-glow"
              >
                Sign in with Google
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-[#231e5c] border border-[#bcb5ce] hover:border-[#231e5c] rounded-lg transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="w-full sm:w-auto px-5 py-3 text-sm font-medium text-[#5b5869] hover:text-[#231e5c] cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-[#f5f3fa] min-h-screen">
      {/* Admin Top Header */}
      <section className="bg-[#1a1647] text-white py-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#ed791f] mb-1">
              Secure Internal Backend · Verified Admin
            </p>
            <h1 className="font-display text-3xl text-white">
              Brandex Database Console
            </h1>
            <p className="text-xs text-white/70 mt-1">
              Signed in as {user.email} · {messages.filter((m) => m.status === 'new').length} new messages · {cmsServices.length} custom services · {pageSections.length} sections · {statusRecords.length} tracker IDs
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={() => void refreshData()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${busy ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleSeedSamples()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-lg cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Seed Sample IDs</span>
            </button>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white/85 border border-white/20 hover:bg-white/10 rounded-lg cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {feedback && (
          <div
            role="status"
            className={`mb-6 px-4 py-3 rounded-xl border text-sm font-medium ${
              feedback.kind === 'ok'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-[#fff4ed] border-[#f5c7a3] text-[#9c3e08]'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            {
              id: 'messages' as const,
              label: `Messages (${messages.filter((m) => m.status === 'new').length} new)`,
              icon: Inbox,
            },
            { id: 'status' as const, label: 'Status Tracker', icon: ShieldCheck },
            { id: 'journal' as const, label: 'Journal Check DB', icon: FileSearch },
            { id: 'services' as const, label: 'Services CMS', icon: Layers },
            { id: 'sections' as const, label: 'Pages & Sections', icon: LayoutTemplate },
            { id: 'security' as const, label: 'Access & Security', icon: Users },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#231e5c] text-white'
                    : 'bg-white text-[#231e5c] border border-[#e4dfef] hover:border-[#231e5c]/40'
                }`}
              >
                <Icon className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'messages' && (
          <AdminMessagesTab
            messages={messages}
            busy={busy}
            setBusy={setBusy}
            flash={flash}
            refreshData={refreshData}
          />
        )}

        {activeTab === 'services' && (
          <AdminServicesTab
            services={cmsServices}
            busy={busy}
            setBusy={setBusy}
            flash={flash}
            refreshData={refreshData}
            onContentChanged={onContentChanged}
          />
        )}

        {activeTab === 'sections' && (
          <AdminSectionsTab
            sections={pageSections}
            busy={busy}
            setBusy={setBusy}
            flash={flash}
            refreshData={refreshData}
          />
        )}

        {/* Tab 1: 4-Stage Status Tracker Manager */}
        {activeTab === 'status' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={(e) => void handleSaveStatus(e)}
              className="lg:col-span-5 bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl text-[#231e5c]">
                  {editingStatus ? 'Edit Tracking Record' : 'Add Status Record'}
                </h2>
                {editingStatus && (
                  <button
                    type="button"
                    onClick={resetStatusForm}
                    className="text-xs font-semibold text-[#c4540c] cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Tracking ID *</label>
                  <input
                    required
                    disabled={editingStatus}
                    value={stId}
                    onChange={(e) => setStId(e.target.value.toUpperCase())}
                    placeholder="TM-2025-648120"
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums disabled:opacity-60"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Stage (1–4) *</label>
                  <select
                    value={stStage}
                    onChange={(e) => setStStage(Number(e.target.value) as 1 | 2 | 3 | 4)}
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  >
                    {STAGE_DEFS.map((s) => (
                      <option key={s.stage} value={s.stage}>
                        0{s.stage} · {s.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#231e5c] mb-1">Brand / Entity Name *</label>
                <input
                  required
                  value={stEntity}
                  onChange={(e) => setStEntity(e.target.value)}
                  placeholder="Do not store private emails/CNIC here"
                  className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Class / Scope *</label>
                  <input
                    required
                    value={stScope}
                    onChange={(e) => setStScope(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Office *</label>
                  <input
                    required
                    value={stOffice}
                    onChange={(e) => setStOffice(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Next Milestone Estimate</label>
                  <input
                    value={stEstimate}
                    onChange={(e) => setStEstimate(e.target.value)}
                    placeholder="e.g. Publication expected in 4–6 weeks"
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Linked Journal App # (optional)</label>
                  <input
                    value={stLinkedJournal}
                    onChange={(e) => setStLinkedJournal(e.target.value.replace(/[^\d]/g, '').slice(0, 12))}
                    placeholder="e.g. 648120"
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {STAGE_DEFS.map((s, idx) => (
                  <div key={s.stage}>
                    <label className="block text-[11px] font-medium text-[#5b5869] mb-1">
                      Stage 0{s.stage} Date
                    </label>
                    <input
                      value={stDates[idx]}
                      onChange={(e) => {
                        const next = [...stDates] as [string, string, string, string];
                        next[idx] = e.target.value;
                        setStDates(next);
                      }}
                      placeholder={s.stage <= stStage ? '12 Jan 2025' : 'Pending'}
                      className="w-full h-9 px-2.5 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
                    />
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-lg cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>{editingStatus ? 'Update Record' : 'Save Status Record'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-[#e4dfef] rounded-2xl p-6">
              <h2 className="font-display text-xl text-[#231e5c] mb-4">
                Stored Tracking IDs ({statusRecords.length})
              </h2>
              {statusRecords.length === 0 ? (
                <p className="text-sm text-[#5b5869]">
                  No records stored yet. Click <strong>Seed Sample IDs</strong> above or add your first TM- / CP- record.
                </p>
              ) : (
                <div className="divide-y divide-[#e4dfef]">
                  {statusRecords.map((rec) => (
                    <div
                      key={rec.trackingId}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-sans text-xs font-semibold text-[#ed791f] tabular-nums">
                          {rec.trackingId} · Stage 0{rec.currentStage}/04 ({rec.stageLabel})
                        </p>
                        <p className="font-display text-lg text-[#231e5c] truncate">
                          {rec.entityName}
                        </p>
                        <p className="text-xs text-[#5b5869]">
                          {rec.scopeLabel} · {rec.office}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {rec.currentStage < 4 && (
                          <button
                            type="button"
                            onClick={() => void handleAdvanceStage(rec)}
                            className="px-3 py-1.5 text-xs font-semibold text-white bg-[#231e5c] hover:bg-[#ed791f] rounded-md cursor-pointer"
                          >
                            Next Stage →
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            const url = buildShareableTrackUrl(rec.trackingId);
                            void navigator.clipboard
                              ?.writeText(url)
                              .then(() => flash('ok', `Copied direct link for ${rec.trackingId}: ${url}`))
                              .catch(() => flash('ok', `Share link: ${url}`));
                          }}
                          title="Copy direct client status link"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#231e5c] bg-[#f5f3fa] border border-[#e4dfef] hover:border-[#231e5c] rounded-md cursor-pointer"
                        >
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Link</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingStatus(true);
                            setStId(rec.trackingId);
                            setStEntity(rec.entityName);
                            setStScope(rec.scopeLabel);
                            setStOffice(rec.office);
                            setStStage(rec.currentStage);
                            setStEstimate(rec.nextEstimate || '');
                            setStLinkedJournal(rec.linkedJournalAppNo || '');
                            setStDates([
                              rec.milestones[0]?.date || '',
                              rec.milestones[1]?.date || '',
                              rec.milestones[2]?.date || '',
                              rec.milestones[3]?.date || '',
                            ]);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-[#231e5c] border border-[#e4dfef] hover:border-[#231e5c] rounded-md cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${rec.trackingId}`}
                          onClick={() => void removeStatusRecord(rec.trackingId).then(refreshData)}
                          className="p-1.5 text-[#c4540c] hover:bg-[#fff4ed] rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Journal Check Database Manager */}
        {activeTab === 'journal' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-6">
              <form
                onSubmit={(e) => void handleSaveJournal(e)}
                className="bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl text-[#231e5c]">
                    {editingJournal ? 'Edit Journal Entry' : 'Add Journal Entry'}
                  </h2>
                  {editingJournal && (
                    <button
                      type="button"
                      onClick={resetJournalForm}
                      className="text-xs font-semibold text-[#c4540c] cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#231e5c] mb-1">TM App # *</label>
                    <input
                      required
                      disabled={editingJournal}
                      value={jrAppNo}
                      onChange={(e) => setJrAppNo(e.target.value.replace(/[^\d]/g, ''))}
                      placeholder="648120"
                      className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#231e5c] mb-1">Class *</label>
                    <input
                      required
                      value={jrClass}
                      onChange={(e) => setJrClass(e.target.value)}
                      placeholder="03"
                      className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Brand / Mark Name *</label>
                  <input
                    required
                    value={jrBrand}
                    onChange={(e) => setJrBrand(e.target.value)}
                    placeholder="Wordmark or title"
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#231e5c] mb-1">Journal Issue *</label>
                    <input
                      required
                      value={jrNumber}
                      onChange={(e) => setJrNumber(e.target.value)}
                      placeholder="Issue reference"
                      className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#231e5c] mb-1">Publication Date *</label>
                    <input
                      required
                      value={jrDate}
                      onChange={(e) => setJrDate(e.target.value)}
                      placeholder="18 May 2025"
                      className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#231e5c] mb-1">Printed Page *</label>
                    <input
                      required
                      value={jrPage}
                      onChange={(e) => setJrPage(e.target.value)}
                      placeholder="142"
                      className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#231e5c] mb-1">PDF Page *</label>
                    <input
                      required
                      value={jrPdfPage}
                      onChange={(e) => setJrPdfPage(e.target.value)}
                      placeholder="148"
                      className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Official IPO PDF URL (https://ipo.gov.pk only)</label>
                  <input
                    value={jrSource}
                    onChange={(e) => setJrSource(e.target.value)}
                    placeholder="https://ipo.gov.pk/..."
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#231e5c] mb-1">Optional Mark Logo HTTPS URL</label>
                  <input
                    value={jrLogo}
                    onChange={(e) => setJrLogo(e.target.value)}
                    placeholder="https://..."
                    className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{editingJournal ? 'Update Journal Entry' : 'Save Journal Entry'}</span>
                </button>
              </form>

              <div className="bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-3">
                <h3 className="font-display text-lg text-[#231e5c] flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
                  <span>Bulk CSV Import (max 25 rows)</span>
                </h3>
                <p className="text-xs text-[#5b5869]">
                  Format per line: <code>appNo,brand,class,issue,date,printedPage,pdfPage,ipoPdfUrl</code>
                </p>
                <textarea
                  rows={4}
                  value={bulkCsv}
                  onChange={(e) => setBulkCsv(e.target.value)}
                  placeholder="648120,Aurora Botanics,03,Issue Ref,18 May 2025,142,148,"
                  className="w-full p-3 text-xs font-mono bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleBulkCsvImport()}
                  className="w-full py-2 text-xs font-semibold text-white bg-[#231e5c] hover:bg-[#ed791f] rounded-lg cursor-pointer"
                >
                  Validate &amp; Import Rows
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#e4dfef] rounded-2xl p-6">
              <h2 className="font-display text-xl text-[#231e5c] mb-4">
                Journal Database Records ({journalRecords.length})
              </h2>
              {journalRecords.length === 0 ? (
                <p className="text-sm text-[#5b5869]">
                  No internal entries yet. Public Journal Check falls back to the authorized read-only endpoint until records are added here.
                </p>
              ) : (
                <div className="divide-y divide-[#e4dfef]">
                  {journalRecords.map((rec) => (
                    <div
                      key={rec.applicationNumber}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="font-sans text-xs font-semibold text-[#ed791f] tabular-nums">
                          #{rec.applicationNumber} · Class {rec.trademarkClass} · {rec.journalDate}
                        </p>
                        <p className="font-display text-lg text-[#231e5c] truncate">
                          {rec.brandName}
                        </p>
                        <p className="text-xs text-[#5b5869] tabular-nums">
                          Issue: {rec.journalNumber} · Page {rec.journalPage} · PDF {rec.pdfPage}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingJournal(true);
                            setJrAppNo(rec.applicationNumber);
                            setJrBrand(rec.brandName);
                            setJrClass(rec.trademarkClass);
                            setJrNumber(rec.journalNumber);
                            setJrDate(rec.journalDate);
                            setJrPage(rec.journalPage);
                            setJrPdfPage(rec.pdfPage);
                            setJrLogo(rec.logoUrl || '');
                            setJrSource(rec.sourceUrl || '');
                          }}
                          className="px-3 py-1.5 text-xs font-semibold text-[#231e5c] border border-[#e4dfef] hover:border-[#231e5c] rounded-md cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${rec.applicationNumber}`}
                          onClick={() => void removeJournalRecord(rec.applicationNumber).then(refreshData)}
                          className="p-1.5 text-[#c4540c] hover:bg-[#fff4ed] rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Admin Roles & Security Precautions */}
        {activeTab === 'security' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-xl text-[#231e5c]">
                Active Security Safeguards
              </h2>
              <ul className="space-y-3 text-sm text-[#49445a]">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#ed791f] shrink-0 mt-1" aria-hidden="true" />
                  <span><strong>Anti-Scraping Enforcement:</strong> Public visitors can only fetch a single exact ID; bulk listing and database enumeration are denied in Firestore rules.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#ed791f] shrink-0 mt-1" aria-hidden="true" />
                  <span><strong>Zero PII Exposure:</strong> Schema validation strictly blocks extra keys, preventing client emails, phone numbers, or CNICs from entering public lookup records.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#ed791f] shrink-0 mt-1" aria-hidden="true" />
                  <span><strong>Verified Admin RBAC:</strong> Writes require verified Google Sign-In (<code>email_verified == true</code>) plus membership in the owner or <code>/admins</code> directory.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#ed791f] shrink-0 mt-1" aria-hidden="true" />
                  <span><strong>Strict Link Origin:</strong> Journal Check PDF URLs are restricted strictly to <code>https://ipo.gov.pk</code> both in the UI and Firestore security rules.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-xl text-[#231e5c]">
                Authorized Administrators
              </h2>
              <p className="text-xs text-[#5b5869]">
                Primary owner: <strong>{BOOTSTRAP_ADMIN_EMAIL}</strong> (always authorized when verified).
              </p>

              {isOwner && (
                <form onSubmit={(e) => void handleAddAdmin(e)} className="space-y-2.5 pt-2 border-t border-[#e4dfef]">
                  <input
                    required
                    value={staffUid}
                    onChange={(e) => setStaffUid(e.target.value)}
                    placeholder="Firebase User UID"
                    className="w-full h-9 px-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      required
                      type="email"
                      value={staffEmail}
                      onChange={(e) => setStaffEmail(e.target.value)}
                      placeholder="staff@brandex.pk"
                      className="w-full h-9 px-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                    />
                    <input
                      required
                      value={staffName}
                      onChange={(e) => setStaffName(e.target.value)}
                      placeholder="Staff Name"
                      className="w-full h-9 px-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#231e5c] hover:bg-[#ed791f] rounded-lg cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Grant Admin Role</span>
                  </button>
                </form>
              )}

              <div className="divide-y divide-[#e4dfef] pt-2">
                {admins.map((a) => (
                  <div key={a.uid} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-[#231e5c]">{a.displayName}</p>
                      <p className="text-[#5b5869]">{a.email}</p>
                    </div>
                    {isOwner && a.uid !== user.uid && (
                      <button
                        type="button"
                        onClick={() => void removeAdminStaff(a.uid).then(refreshData)}
                        className="text-[#c4540c] font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
