import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';

export const TM_NUMBER_RE = /^[0-9]{4,12}$/;
export const TRACKING_ID_RE = /^(TM|CP)-[0-9]{4}-[0-9]{4,8}$/;
export const IPO_URL_RE = /^https:\/\/([a-zA-Z0-9-]+\.)*ipo\.gov\.pk\/.*$/;
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CMS_PAGES = [
  { id: 'home', label: 'Home Page' },
  { id: 'about', label: 'About Page' },
  { id: 'services', label: 'Services Page' },
  { id: 'team', label: 'Team Page' },
  { id: 'careers', label: 'Careers Page' },
  { id: 'faq', label: 'FAQs Page' },
  { id: 'contact', label: 'Contact Page' },
] as const;

export type CmsPageId = (typeof CMS_PAGES)[number]['id'];
export type SectionTheme = 'light' | 'lavender' | 'dark' | 'accent';
export type InquiryStatus = 'new' | 'read' | 'replied' | 'archived';

export const STAGE_DEFS = [
  { stage: 1, num: '01', title: 'Application Filed', short: 'Received & receipt issued' },
  { stage: 2, num: '02', title: 'Examination & Review', short: 'Search & formalities check' },
  { stage: 3, num: '03', title: 'Publication / Compliance', short: 'Journal / statutory window' },
  { stage: 4, num: '04', title: 'Certificate Issued', short: 'Final registration granted' },
] as const;

export type MilestoneState = 'completed' | 'current' | 'upcoming';

export interface StatusMilestone {
  title: string;
  detail: string;
  date: string;
  status: MilestoneState;
}

export interface StatusRecordDoc {
  trackingId: string;
  recordType: 'TM' | 'CP';
  entityName: string;
  scopeLabel: string;
  office: string;
  currentStage: 1 | 2 | 3 | 4;
  stageLabel: string;
  nextEstimate?: string;
  linkedJournalAppNo?: string;
  milestones: StatusMilestone[];
  updatedBy: string;
  updatedAt?: Timestamp | string;
}

export interface JournalRecordDoc {
  applicationNumber: string;
  brandName: string;
  trademarkClass: string;
  journalNumber: string;
  journalDate: string;
  journalPage: string;
  pdfPage: string;
  logoUrl?: string;
  sourceUrl?: string;
  updatedBy: string;
  updatedAt?: Timestamp | string;
}

export interface CmsServiceDoc {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'core' | 'specialist';
  authority: string;
  timeline: string;
  tagline?: string;
  summary: string;
  description: string;
  requirements: string[];
  sortOrder: number;
  published: boolean;
  updatedBy: string;
  updatedAt?: Timestamp | string;
}

export interface PageSectionDoc {
  sectionId: string;
  page: CmsPageId;
  eyebrow?: string;
  title: string;
  body: string;
  bullets?: string[];
  ctaLabel?: string;
  ctaPath?: string;
  theme: SectionTheme;
  sortOrder: number;
  published: boolean;
  updatedBy: string;
  updatedAt?: Timestamp | string;
}

export interface InquiryMessageDoc {
  inquiryId: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  sourcePage: string;
  status: InquiryStatus;
  adminNote?: string;
  handledBy?: string;
  createdAt?: Timestamp | string;
  updatedAt?: Timestamp | string;
}

export interface AdminUserDoc {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin';
  createdAt?: Timestamp | string;
}

export function slugify(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export function sanitizeCtaPath(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^\/[a-zA-Z0-9/_\-#?=]*$/.test(trimmed)) return trimmed.slice(0, 240);
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') return parsed.href.slice(0, 240);
  } catch {
    return '';
  }
  return '';
}

export function buildFourMilestones(
  currentStage: 1 | 2 | 3 | 4,
  customDates?: [string, string, string, string],
  customDetails?: [string, string, string, string]
): StatusMilestone[] {
  const defaultDates = ['Day 1–10', 'Month 2–4', 'Month 5–8', 'Final Grant'];
  const defaultDetails = [
    'Application submitted with fee acknowledgement and official tracking number.',
    'Legal examination covering prior conflicts, formalities, and classification.',
    'Public journal notice or statutory compliance verification period.',
    'Official registration certificate prepared and dispatched to applicant.',
  ];

  return STAGE_DEFS.map((def, idx) => {
    const status: MilestoneState =
      def.stage < currentStage
        ? 'completed'
        : def.stage === currentStage
        ? 'current'
        : 'upcoming';
    return {
      title: def.title,
      detail: (customDetails?.[idx] || defaultDetails[idx]).slice(0, 220),
      date: (customDates?.[idx] || defaultDates[idx]).slice(0, 40),
      status,
    };
  });
}

export function isBootstrapAdminEmail(email?: string | null, verified?: boolean): boolean {
  return Boolean(
    verified &&
      email &&
      email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()
  );
}

export function sanitizeIpoUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol === 'https:' &&
      (host === 'ipo.gov.pk' || host.endsWith('.ipo.gov.pk')) &&
      IPO_URL_RE.test(trimmed)
    ) {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function sanitizeHttpsUrl(raw?: string | null): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch {
    return '';
  }
}

export function buildShareableTrackUrl(trackingId: string): string {
  if (typeof window === 'undefined') {
    return `https://brandex.pk/#/track/${encodeURIComponent(trackingId)}`;
  }
  return `${window.location.origin}${window.location.pathname}#/track/${encodeURIComponent(trackingId)}`;
}

// Built-in 4-stage sample fallback records (non-PII demonstration data)
export const SAMPLE_STATUS_RECORDS: Omit<StatusRecordDoc, 'updatedBy' | 'updatedAt'>[] = [
  {
    trackingId: 'TM-2025-648120',
    recordType: 'TM',
    entityName: 'Aurora Botanics®',
    scopeLabel: 'Class 03 · Cosmetics & Skincare',
    office: 'Islamabad Base Office',
    currentStage: 3,
    stageLabel: 'Publication / Compliance',
    nextEstimate: 'Certificate review in approx. 4–6 weeks',
    linkedJournalAppNo: '648120',
    milestones: buildFourMilestones(
      3,
      ['12 Jan 2025', '04 Mar 2025', '18 May 2025', 'Pending'],
      [
        'TM-1 filing acknowledged by IPO-Pakistan registry.',
        'Examination report cleared with no conflicting prior marks.',
        'Published in official trademark journal for statutory opposition window.',
        'Awaiting completion of opposition window for final certificate.',
      ]
    ),
  },
  {
    trackingId: 'TM-2025-657103',
    recordType: 'TM',
    entityName: 'Crescent Logistics PK',
    scopeLabel: 'Class 39 · Freight & Delivery',
    office: 'Islamabad Base Office',
    currentStage: 2,
    stageLabel: 'Examination & Review',
    nextEstimate: 'Journal publication expected in 6–10 weeks',
    linkedJournalAppNo: '657103',
    milestones: buildFourMilestones(
      2,
      ['02 Feb 2025', 'Active Review', 'Upcoming', 'Upcoming'],
      [
        'Application received and official filing receipt generated.',
        'Senior examiner reviewing Nice Class 39 goods & services wording.',
        'Scheduled for official journal advertisement upon acceptance.',
        'Final registration certificate issued after statutory period.',
      ]
    ),
  },
  {
    trackingId: 'CP-2025-10482',
    recordType: 'CP',
    entityName: 'Indus Heritage Packaging Design',
    scopeLabel: 'Copyright · Artistic & Packaging Work',
    office: 'Islamabad Base Office',
    currentStage: 4,
    stageLabel: 'Certificate Issued',
    nextEstimate: 'Completed · Digital copy archived',
    linkedJournalAppNo: '',
    milestones: buildFourMilestones(
      4,
      ['10 Jan 2025', '28 Jan 2025', '19 Feb 2025', '05 Mar 2025'],
      [
        'Copyright application dossier and artwork specimens filed.',
        'Formalities and originality declaration verified by examiner.',
        'Statutory publication notice completed with zero objections.',
        'Official Copyright Registration Certificate issued and dispatched.',
      ]
    ),
  },
  {
    trackingId: 'CP-2025-10891',
    recordType: 'CP',
    entityName: 'Margalla SaaS Platform (v2)',
    scopeLabel: 'Copyright · Literary & Software Work',
    office: 'Islamabad Base Office',
    currentStage: 1,
    stageLabel: 'Application Filed',
    nextEstimate: 'Examination queue in 2–4 weeks',
    linkedJournalAppNo: '',
    milestones: buildFourMilestones(
      1,
      ['20 Mar 2025', 'Upcoming', 'Upcoming', 'Upcoming'],
      [
        'Source extract deposit and filing acknowledgement recorded.',
        'Scheduled for formal completeness review by Copyright Office.',
        'Public notice period following examination clearance.',
        'Final certificate issuance upon statutory completion.',
      ]
    ),
  },
];

// Public exact-ID lookup helpers (NO list/enumeration allowed for public users)
export async function fetchPublicJournalRecord(
  rawAppNumber: string
): Promise<JournalRecordDoc | null> {
  const cleaned = rawAppNumber.trim();
  if (!TM_NUMBER_RE.test(cleaned)) return null;
  try {
    const snap = await getDoc(doc(db, 'journalRecords', cleaned));
    if (!snap.exists()) return null;
    return snap.data() as JournalRecordDoc;
  } catch (error) {
    console.warn('Internal journal lookup unavailable:', error);
    return null;
  }
}

export async function fetchPublicStatusRecord(
  rawTrackingId: string
): Promise<StatusRecordDoc | null> {
  const cleaned = rawTrackingId.trim().toUpperCase();
  if (!TRACKING_ID_RE.test(cleaned)) return null;
  try {
    const snap = await getDoc(doc(db, 'statusRecords', cleaned));
    if (!snap.exists()) return null;
    return snap.data() as StatusRecordDoc;
  } catch (error) {
    console.warn(`Internal status lookup unavailable for statusRecords/${cleaned}:`, error);
    return null;
  }
}

// Public CMS read helpers (published-only enforced by firestore.rules)
export async function fetchPublishedCmsServices(): Promise<CmsServiceDoc[]> {
  try {
    const q = query(
      collection(db, 'cmsServices'),
      where('published', '==', true),
      limit(40)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as CmsServiceDoc)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    console.warn('Published CMS services unavailable:', error);
    return [];
  }
}

export async function fetchPublishedPageSections(
  page?: CmsPageId
): Promise<PageSectionDoc[]> {
  try {
    const q = page
      ? query(
          collection(db, 'pageSections'),
          where('published', '==', true),
          where('page', '==', page),
          limit(20)
        )
      : query(
          collection(db, 'pageSections'),
          where('published', '==', true),
          limit(50)
        );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as PageSectionDoc)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    console.warn('Published page sections unavailable:', error);
    return [];
  }
}

// Public write-only message submission (visitors cannot read back inquiries)
export async function submitPublicInquiry(input: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  sourcePage: string;
}): Promise<{ inquiryId: string }> {
  const name = input.name.trim().slice(0, 120);
  const email = input.email.trim().toLowerCase().slice(0, 160);
  const phone = input.phone.trim().slice(0, 40);
  const service = input.service.trim().slice(0, 120) || 'General Legal Inquiry';
  const message = input.message.trim().slice(0, 3000);
  const sourcePage = (input.sourcePage || '/contact').trim().slice(0, 120);

  if (name.length < 2) throw new Error('Please enter your full name.');
  if (!EMAIL_RE.test(email)) throw new Error('Please enter a valid email address.');
  if (phone.length < 7) throw new Error('Please enter a valid phone or WhatsApp number.');
  if (message.length < 10) throw new Error('Please include at least 10 characters in your message.');

  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()
      : Math.random().toString(36).slice(2, 14).toUpperCase();
  const inquiryId = `MSG-${Date.now().toString(36).toUpperCase()}-${rand}`;
  const path = `inquiries/${inquiryId}`;

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), {
      inquiryId,
      name,
      email,
      phone,
      service,
      message,
      sourcePage,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return { inquiryId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Admin-only verification
export async function checkCurrentUserIsAdmin(): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  if (isBootstrapAdminEmail(user.email, user.emailVerified)) return true;
  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// Admin list operations (bounded with limit)
export async function listJournalRecordsAdmin(): Promise<JournalRecordDoc[]> {
  const path = 'journalRecords';
  try {
    const q = query(
      collection(db, path),
      orderBy('applicationNumber', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as JournalRecordDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listStatusRecordsAdmin(): Promise<StatusRecordDoc[]> {
  const path = 'statusRecords';
  try {
    const q = query(
      collection(db, path),
      orderBy('trackingId', 'asc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as StatusRecordDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listCmsServicesAdmin(): Promise<CmsServiceDoc[]> {
  const path = 'cmsServices';
  try {
    const q = query(collection(db, path), orderBy('sortOrder', 'asc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as CmsServiceDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listPageSectionsAdmin(): Promise<PageSectionDoc[]> {
  const path = 'pageSections';
  try {
    const q = query(collection(db, path), orderBy('sortOrder', 'asc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as PageSectionDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listInquiriesAdmin(): Promise<InquiryMessageDoc[]> {
  const path = 'inquiries';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as InquiryMessageDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listAdmins(): Promise<AdminUserDoc[]> {
  const path = 'admins';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as AdminUserDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// Admin mutations (validated against blueprint constraints)
export async function upsertJournalRecord(
  input: Omit<JournalRecordDoc, 'updatedBy' | 'updatedAt'>,
  isUpdate: boolean
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const appNo = input.applicationNumber.trim();
  if (!TM_NUMBER_RE.test(appNo)) {
    throw new Error('Application number must be 4–12 numeric digits.');
  }
  const safeSource = sanitizeIpoUrl(input.sourceUrl);
  if (input.sourceUrl?.trim() && !safeSource) {
    throw new Error('PDF link must be an HTTPS URL on ipo.gov.pk.');
  }
  const safeLogo = sanitizeHttpsUrl(input.logoUrl);

  const payload = {
    applicationNumber: appNo,
    brandName: input.brandName.trim().slice(0, 180),
    trademarkClass: input.trademarkClass.trim().slice(0, 32),
    journalNumber: input.journalNumber.trim().slice(0, 32),
    journalDate: input.journalDate.trim().slice(0, 40),
    journalPage: input.journalPage.trim().slice(0, 24),
    pdfPage: input.pdfPage.trim().slice(0, 24),
    logoUrl: safeLogo.slice(0, 500),
    sourceUrl: (safeSource || '').slice(0, 500),
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };

  const ref = doc(db, 'journalRecords', appNo);
  const path = `journalRecords/${appNo}`;
  try {
    if (isUpdate) {
      const { applicationNumber: _ignored, ...updateFields } = payload;
      await updateDoc(ref, updateFields);
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdate ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeJournalRecord(applicationNumber: string): Promise<void> {
  const path = `journalRecords/${applicationNumber}`;
  try {
    await deleteDoc(doc(db, 'journalRecords', applicationNumber));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function upsertStatusRecord(
  input: Omit<StatusRecordDoc, 'updatedBy' | 'updatedAt'>,
  isUpdate: boolean
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const trackingId = input.trackingId.trim().toUpperCase();
  if (!TRACKING_ID_RE.test(trackingId)) {
    throw new Error('Tracking ID must match TM-YYYY-XXXXXX or CP-YYYY-XXXXX.');
  }
  const linked = (input.linkedJournalAppNo || '').trim();
  if (linked && !TM_NUMBER_RE.test(linked)) {
    throw new Error('Linked Journal App # must be 4–12 numeric digits (or leave blank).');
  }
  const stageNum = Math.min(4, Math.max(1, Math.round(input.currentStage))) as 1 | 2 | 3 | 4;
  const stageLabel = STAGE_DEFS[stageNum - 1].title;

  const payload = {
    trackingId,
    recordType: trackingId.startsWith('CP-') ? ('CP' as const) : ('TM' as const),
    entityName: input.entityName.trim().slice(0, 160),
    scopeLabel: input.scopeLabel.trim().slice(0, 120),
    office: input.office.trim().slice(0, 80) || 'Islamabad Base Office',
    currentStage: stageNum,
    stageLabel,
    nextEstimate: (input.nextEstimate || '').trim().slice(0, 120),
    linkedJournalAppNo: linked,
    milestones: input.milestones.slice(0, 4),
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };

  const ref = doc(db, 'statusRecords', trackingId);
  const path = `statusRecords/${trackingId}`;
  try {
    if (isUpdate) {
      const { trackingId: _id, recordType: _rt, ...updateFields } = payload;
      await updateDoc(ref, updateFields);
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdate ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeStatusRecord(trackingId: string): Promise<void> {
  const path = `statusRecords/${trackingId}`;
  try {
    await deleteDoc(doc(db, 'statusRecords', trackingId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function upsertCmsService(
  input: Omit<CmsServiceDoc, 'updatedBy' | 'updatedAt'>,
  isUpdate: boolean
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const slug = slugify(input.slug || input.title);
  if (!SLUG_RE.test(slug)) {
    throw new Error('Slug must use lowercase letters, numbers, and hyphens only.');
  }
  const reqs = input.requirements
    .map((r) => r.trim().slice(0, 220))
    .filter(Boolean)
    .slice(0, 15);
  const payload = {
    slug,
    number: (input.number || '13').trim().slice(0, 6),
    title: input.title.trim().slice(0, 120),
    shortTitle: (input.shortTitle || input.title).trim().slice(0, 60),
    category: input.category === 'core' ? ('core' as const) : ('specialist' as const),
    authority: (input.authority || 'Brandex Counsel').trim().slice(0, 100),
    timeline: (input.timeline || 'Contact for timeline').trim().slice(0, 80),
    tagline: (input.tagline || '').trim().slice(0, 220),
    summary: input.summary.trim().slice(0, 400),
    description: input.description.trim().slice(0, 4000),
    requirements: reqs,
    sortOrder: Math.min(999, Math.max(0, Math.round(input.sortOrder || 50))),
    published: Boolean(input.published),
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };

  if (payload.summary.length < 5) throw new Error('Summary must be at least 5 characters.');
  if (payload.description.length < 10) throw new Error('Description must be at least 10 characters.');

  const ref = doc(db, 'cmsServices', slug);
  const path = `cmsServices/${slug}`;
  try {
    if (isUpdate) {
      const { slug: _ignored, ...updateFields } = payload;
      await updateDoc(ref, updateFields);
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdate ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removeCmsService(slug: string): Promise<void> {
  const path = `cmsServices/${slug}`;
  try {
    await deleteDoc(doc(db, 'cmsServices', slug));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function upsertPageSection(
  input: Omit<PageSectionDoc, 'updatedBy' | 'updatedAt'>,
  isUpdate: boolean
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const sectionId = slugify(input.sectionId || input.title);
  if (!SLUG_RE.test(sectionId)) {
    throw new Error('Section ID must use lowercase letters, numbers, and hyphens only.');
  }
  const safePath = sanitizeCtaPath(input.ctaPath);
  if (input.ctaPath?.trim() && !safePath) {
    throw new Error('CTA link must start with "/" (internal route) or "https://".');
  }
  const bullets = (input.bullets || [])
    .map((b) => b.trim().slice(0, 220))
    .filter(Boolean)
    .slice(0, 10);

  const payload = {
    sectionId,
    page: input.page,
    eyebrow: (input.eyebrow || '').trim().slice(0, 80),
    title: input.title.trim().slice(0, 160),
    body: input.body.trim().slice(0, 4000),
    bullets,
    ctaLabel: (input.ctaLabel || '').trim().slice(0, 60),
    ctaPath: safePath,
    theme: input.theme,
    sortOrder: Math.min(999, Math.max(0, Math.round(input.sortOrder || 10))),
    published: Boolean(input.published),
    updatedBy: uid,
    updatedAt: serverTimestamp(),
  };

  if (payload.body.length < 5) throw new Error('Body copy must be at least 5 characters.');

  const ref = doc(db, 'pageSections', sectionId);
  const path = `pageSections/${sectionId}`;
  try {
    if (isUpdate) {
      const { sectionId: _ignored, ...updateFields } = payload;
      await updateDoc(ref, updateFields);
    } else {
      await setDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdate ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function removePageSection(sectionId: string): Promise<void> {
  const path = `pageSections/${sectionId}`;
  try {
    await deleteDoc(doc(db, 'pageSections', sectionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateInquiryAdmin(
  inquiryId: string,
  status: InquiryStatus,
  adminNote: string
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      adminNote: adminNote.trim().slice(0, 1000),
      handledBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function removeInquiryAdmin(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Explicit admin-triggered sample seeding (<= 6 docs, never automatic on mount)
export async function seedSampleDatabaseRecords(): Promise<{ seeded: number }> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  try {
    const batch = writeBatch(db);
    let seeded = 0;

    for (const rec of SAMPLE_STATUS_RECORDS) {
      const ref = doc(db, 'statusRecords', rec.trackingId);
      batch.set(ref, {
        ...rec,
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });
      seeded += 1;
    }

    const sampleJournals: Omit<JournalRecordDoc, 'updatedBy' | 'updatedAt'>[] = [
      {
        applicationNumber: '648120',
        brandName: 'Aurora Botanics',
        trademarkClass: '03',
        journalNumber: 'Sample Issue',
        journalDate: '18 May 2025',
        journalPage: '142',
        pdfPage: '148',
        logoUrl: '',
        sourceUrl: '',
      },
      {
        applicationNumber: '657103',
        brandName: 'Crescent Logistics PK',
        trademarkClass: '39',
        journalNumber: 'Sample Issue',
        journalDate: 'Pending',
        journalPage: '—',
        pdfPage: '—',
        logoUrl: '',
        sourceUrl: '',
      },
    ];

    for (const j of sampleJournals) {
      const ref = doc(db, 'journalRecords', j.applicationNumber);
      batch.set(ref, {
        ...j,
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });
      seeded += 1;
    }

    await batch.commit();
    return { seeded };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}

export async function addAdminStaff(
  uidInput: string,
  emailInput: string,
  displayNameInput: string
): Promise<void> {
  const targetUid = uidInput.trim();
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(targetUid)) {
    throw new Error('UID must contain only letters, numbers, underscores, or hyphens.');
  }
  const path = `admins/${targetUid}`;
  try {
    await setDoc(doc(db, 'admins', targetUid), {
      uid: targetUid,
      email: emailInput.trim().toLowerCase().slice(0, 160),
      displayName: displayNameInput.trim().slice(0, 120),
      role: 'admin',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminStaff(uidInput: string): Promise<void> {
  const path = `admins/${uidInput}`;
  try {
    await deleteDoc(doc(db, 'admins', uidInput));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
