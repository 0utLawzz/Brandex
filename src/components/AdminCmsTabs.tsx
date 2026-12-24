import { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Mail,
  MessageCircle,
  Plus,
  Trash2,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/brandexData';
import {
  CMS_PAGES,
  removeCmsService,
  removeInquiryAdmin,
  removePageSection,
  slugify,
  updateInquiryAdmin,
  upsertCmsService,
  upsertPageSection,
  type CmsPageId,
  type CmsServiceDoc,
  type InquiryMessageDoc,
  type InquiryStatus,
  type PageSectionDoc,
  type SectionTheme,
} from '../lib/brandexDb';

interface SharedTabProps {
  busy: boolean;
  setBusy: (b: boolean) => void;
  flash: (kind: 'ok' | 'err', text: string) => void;
  refreshData: () => Promise<void>;
  onContentChanged?: () => void;
}

/* ==================== 1. Services CMS Tab ==================== */
export function AdminServicesTab({
  services,
  busy,
  setBusy,
  flash,
  refreshData,
  onContentChanged,
}: SharedTabProps & { services: CmsServiceDoc[] }) {
  const [editing, setEditing] = useState(false);
  const [slug, setSlug] = useState('');
  const [number, setNumber] = useState('13');
  const [title, setTitle] = useState('');
  const [shortTitle, setShortTitle] = useState('');
  const [category, setCategory] = useState<'core' | 'specialist'>('specialist');
  const [authority, setAuthority] = useState('IPO-Pakistan');
  const [timeline, setTimeline] = useState('2–4 Weeks');
  const [tagline, setTagline] = useState('');
  const [summary, setSummary] = useState('');
  const [description, setDescription] = useState('');
  const [reqsText, setReqsText] = useState('');
  const [sortOrder, setSortOrder] = useState(50);
  const [published, setPublished] = useState(true);

  const reset = () => {
    setEditing(false);
    setSlug('');
    setNumber('13');
    setTitle('');
    setShortTitle('');
    setCategory('specialist');
    setAuthority('IPO-Pakistan');
    setTimeline('2–4 Weeks');
    setTagline('');
    setSummary('');
    setDescription('');
    setReqsText('');
    setSortOrder(50);
    setPublished(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedSlug = slugify(slug || title);
    if (!resolvedSlug) {
      flash('err', 'Please provide a valid service title or URL slug.');
      return;
    }
    setBusy(true);
    try {
      await upsertCmsService(
        {
          slug: resolvedSlug,
          number,
          title,
          shortTitle: shortTitle || title.slice(0, 60),
          category,
          authority,
          timeline,
          tagline,
          summary,
          description,
          requirements: reqsText
            .split(/\r?\n/)
            .map((r) => r.trim())
            .filter(Boolean),
          sortOrder: Number(sortOrder) || 50,
          published,
        },
        editing
      );
      flash('ok', `${editing ? 'Updated' : 'Published'} service "${title}".`);
      reset();
      await refreshData();
      onContentChanged?.();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Unable to save service.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="lg:col-span-5 bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-3.5 h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-[#231e5c]">
            {editing ? 'Edit Service' : 'Add New Service'}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={reset}
              className="text-xs font-semibold text-[#c4540c] cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Title *</label>
            <input
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!editing) setSlug(slugify(e.target.value));
              }}
              placeholder="International Madrid Filing"
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-medium text-[#231e5c] mb-1">URL Slug *</label>
            <input
              required
              disabled={editing}
              value={slug}
              onChange={(e) => setSlug(slugify(e.target.value))}
              placeholder="madrid-filing"
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg disabled:opacity-60"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Index #</label>
            <input
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Placement</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as 'core' | 'specialist')}
              className="w-full h-10 px-2.5 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            >
              <option value="core">Core Card</option>
              <option value="specialist">Specialist Row</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Sort</label>
            <input
              type="number"
              min={0}
              max={999}
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Authority *</label>
            <input
              required
              value={authority}
              onChange={(e) => setAuthority(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Timeline *</label>
            <input
              required
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#231e5c] mb-1">Short Summary (cards) *</label>
          <textarea
            required
            rows={2}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Concise overview shown on service cards..."
            className="w-full p-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#231e5c] mb-1">Full Description (detail page) *</label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Complete legal overview shown when a visitor opens this service..."
            className="w-full p-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#231e5c] mb-1">Key Requirements (one per line, max 15)</label>
          <textarea
            rows={3}
            value={reqsText}
            onChange={(e) => setReqsText(e.target.value)}
            placeholder={'CNIC / Passport copy\nBrand logo artwork\nSigned authorization form'}
            className="w-full p-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
          />
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-[#231e5c] cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#d94d00]"
          />
          <span>Published (visible on website)</span>
        </label>

        <button
          type="submit"
          disabled={busy}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-[#d94d00] hover:bg-[#bc4200] rounded-lg cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{editing ? 'Update Service' : 'Save Service'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-[#e4dfef] rounded-2xl p-6">
        <h2 className="font-display text-xl text-[#231e5c] mb-1">
          Custom CMS Services ({services.length})
        </h2>
        <p className="text-xs text-[#5b5869] mb-4">
          Published services automatically appear on the Home page, Services directory, Service detail route (<code>#/services/slug</code>), and Inquiry form dropdown alongside built-in services.
        </p>

        {services.length === 0 ? (
          <p className="text-sm text-[#5b5869]">No custom services added yet.</p>
        ) : (
          <div className="divide-y divide-[#e4dfef]">
            {services.map((svc) => (
              <div key={svc.slug} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#d94d00] uppercase tracking-wide">
                    {svc.category} · #{svc.number} · {svc.published ? 'Published' : 'Draft'}
                  </p>
                  <p className="font-display text-lg text-[#231e5c] truncate">{svc.title}</p>
                  <p className="text-xs text-[#5b5869] truncate">
                    /services/{svc.slug} · {svc.authority} · {svc.timeline}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={svc.published ? 'Unpublish' : 'Publish'}
                    onClick={() =>
                      void upsertCmsService({ ...svc, published: !svc.published }, true)
                        .then(refreshData)
                        .then(() => onContentChanged?.())
                    }
                    className="p-2 border border-[#e4dfef] rounded-md text-[#231e5c] hover:border-[#231e5c] cursor-pointer"
                  >
                    {svc.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(true);
                      setSlug(svc.slug);
                      setNumber(svc.number);
                      setTitle(svc.title);
                      setShortTitle(svc.shortTitle);
                      setCategory(svc.category);
                      setAuthority(svc.authority);
                      setTimeline(svc.timeline);
                      setTagline(svc.tagline || '');
                      setSummary(svc.summary);
                      setDescription(svc.description);
                      setReqsText((svc.requirements || []).join('\n'));
                      setSortOrder(svc.sortOrder);
                      setPublished(svc.published);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-[#231e5c] border border-[#e4dfef] hover:border-[#231e5c] rounded-md cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${svc.title}`}
                    onClick={() =>
                      void removeCmsService(svc.slug)
                        .then(refreshData)
                        .then(() => onContentChanged?.())
                    }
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
  );
}

/* ==================== 2. Page Sections CMS Tab ==================== */
export function AdminSectionsTab({
  sections,
  busy,
  setBusy,
  flash,
  refreshData,
}: SharedTabProps & { sections: PageSectionDoc[] }) {
  const [editing, setEditing] = useState(false);
  const [sectionId, setSectionId] = useState('');
  const [page, setPage] = useState<CmsPageId>('home');
  const [eyebrow, setEyebrow] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [bulletsText, setBulletsText] = useState('');
  const [ctaLabel, setCtaLabel] = useState('');
  const [ctaPath, setCtaPath] = useState('/contact');
  const [theme, setTheme] = useState<SectionTheme>('lavender');
  const [sortOrder, setSortOrder] = useState(10);
  const [published, setPublished] = useState(true);

  const reset = () => {
    setEditing(false);
    setSectionId('');
    setPage('home');
    setEyebrow('');
    setTitle('');
    setBody('');
    setBulletsText('');
    setCtaLabel('');
    setCtaPath('/contact');
    setTheme('lavender');
    setSortOrder(10);
    setPublished(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedId = slugify(sectionId || `${page}-${title}`);
    if (!resolvedId) {
      flash('err', 'Please provide a section title or ID.');
      return;
    }
    setBusy(true);
    try {
      await upsertPageSection(
        {
          sectionId: resolvedId,
          page,
          eyebrow,
          title,
          body,
          bullets: bulletsText
            .split(/\r?\n/)
            .map((b) => b.trim())
            .filter(Boolean),
          ctaLabel,
          ctaPath,
          theme,
          sortOrder: Number(sortOrder) || 10,
          published,
        },
        editing
      );
      flash('ok', `Saved section "${title}" on ${page} page.`);
      reset();
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Unable to save page section.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="lg:col-span-5 bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-3.5 h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl text-[#231e5c]">
            {editing ? 'Edit Page Section' : 'Add Page Section'}
          </h2>
          {editing && (
            <button
              type="button"
              onClick={reset}
              className="text-xs font-semibold text-[#c4540c] cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Target Page *</label>
            <select
              value={page}
              onChange={(e) => setPage(e.target.value as CmsPageId)}
              className="w-full h-10 px-2.5 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            >
              {CMS_PAGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Style Theme</label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as SectionTheme)}
              className="w-full h-10 px-2.5 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            >
              <option value="light">White Light</option>
              <option value="lavender">Soft Lavender</option>
              <option value="dark">Deep Purple</option>
              <option value="accent">Brand Orange</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="col-span-2">
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Headline *</label>
            <input
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!editing) setSectionId(slugify(`${page}-${e.target.value}`));
              }}
              placeholder="New Announcement or Practice Highlight"
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Order</label>
            <input
              type="number"
              min={0}
              max={999}
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg tabular-nums"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Section ID *</label>
            <input
              required
              disabled={editing}
              value={sectionId}
              onChange={(e) => setSectionId(slugify(e.target.value))}
              placeholder="home-announcement"
              className="w-full h-10 px-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg disabled:opacity-60"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">Eyebrow Label</label>
            <input
              value={eyebrow}
              onChange={(e) => setEyebrow(e.target.value)}
              placeholder="Client Update"
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#231e5c] mb-1">Body Copy (plain text) *</label>
          <textarea
            required
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write the section paragraph text here..."
            className="w-full p-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#231e5c] mb-1">Optional Bullets (one per line, max 10)</label>
          <textarea
            rows={2}
            value={bulletsText}
            onChange={(e) => setBulletsText(e.target.value)}
            placeholder={'Fast filing support\nDirect Islamabad HQ oversight'}
            className="w-full p-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">CTA Label</label>
            <input
              value={ctaLabel}
              onChange={(e) => setCtaLabel(e.target.value)}
              placeholder="Contact Desk"
              className="w-full h-10 px-3 text-sm bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#231e5c] mb-1">CTA Route / HTTPS URL</label>
            <input
              value={ctaPath}
              onChange={(e) => setCtaPath(e.target.value)}
              placeholder="/contact or /#status-tracker"
              className="w-full h-10 px-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-[#231e5c] cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#d94d00]"
          />
          <span>Published (live on target page)</span>
        </label>

        <button
          type="submit"
          disabled={busy}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-[#d94d00] hover:bg-[#bc4200] rounded-lg cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{editing ? 'Update Section' : 'Save Page Section'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-[#e4dfef] rounded-2xl p-6">
        <h2 className="font-display text-xl text-[#231e5c] mb-1">
          Custom Page Sections ({sections.length})
        </h2>
        <p className="text-xs text-[#5b5869] mb-4">
          Publish updates, announcements, promo blocks, or compliance notices onto any site page safely with zero HTML injection risk.
        </p>

        {sections.length === 0 ? (
          <p className="text-sm text-[#5b5869]">No custom page sections yet.</p>
        ) : (
          <div className="divide-y divide-[#e4dfef]">
            {sections.map((sec) => (
              <div key={sec.sectionId} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#d94d00] uppercase tracking-wide">
                    {sec.page} page · {sec.theme} · #{sec.sortOrder} · {sec.published ? 'Published' : 'Draft'}
                  </p>
                  <p className="font-display text-lg text-[#231e5c] truncate">{sec.title}</p>
                  <p className="text-xs text-[#5b5869] line-clamp-1">{sec.body}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={sec.published ? 'Hide section' : 'Publish section'}
                    onClick={() =>
                      void upsertPageSection({ ...sec, published: !sec.published }, true).then(refreshData)
                    }
                    className="p-2 border border-[#e4dfef] rounded-md text-[#231e5c] hover:border-[#231e5c] cursor-pointer"
                  >
                    {sec.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(true);
                      setSectionId(sec.sectionId);
                      setPage(sec.page);
                      setEyebrow(sec.eyebrow || '');
                      setTitle(sec.title);
                      setBody(sec.body);
                      setBulletsText((sec.bullets || []).join('\n'));
                      setCtaLabel(sec.ctaLabel || '');
                      setCtaPath(sec.ctaPath || '');
                      setTheme(sec.theme);
                      setSortOrder(sec.sortOrder);
                      setPublished(sec.published);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-[#231e5c] border border-[#e4dfef] hover:border-[#231e5c] rounded-md cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${sec.title}`}
                    onClick={() => void removePageSection(sec.sectionId).then(refreshData)}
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
  );
}

/* ==================== 3. Client Messages Inbox Tab ==================== */
export function AdminMessagesTab({
  messages,
  busy,
  setBusy,
  flash,
  refreshData,
}: SharedTabProps & { messages: InquiryMessageDoc[] }) {
  const [filter, setFilter] = useState<'all' | InquiryStatus>('all');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const visible =
    filter === 'all' ? messages : messages.filter((m) => m.status === filter);

  const handleStatusUpdate = async (msg: InquiryMessageDoc, nextStatus: InquiryStatus) => {
    setBusy(true);
    try {
      const note = noteDrafts[msg.inquiryId] ?? msg.adminNote ?? '';
      await updateInquiryAdmin(msg.inquiryId, nextStatus, note);
      flash('ok', `Marked ${msg.inquiryId} as ${nextStatus}.`);
      await refreshData();
    } catch (err) {
      flash('err', err instanceof Error ? err.message : 'Unable to update message.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-white border border-[#e4dfef] rounded-2xl p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-[#231e5c]">
            Client Messages Inbox ({messages.length})
          </h2>
          <p className="text-xs text-[#5b5869] mt-0.5">
            Messages are write-only from public forms and readable strictly by verified administrators.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'new', 'read', 'replied', 'archived'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md capitalize cursor-pointer ${
                filter === status
                  ? 'bg-[#231e5c] text-white'
                  : 'bg-[#f5f3fa] text-[#231e5c] hover:bg-[#e4dfef]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-[#5b5869] py-6">
          No messages in this view yet. Submissions from the Contact, Service Detail, and Careers forms appear here automatically.
        </p>
      ) : (
        <div className="space-y-4">
          {visible.map((msg) => {
            const cleanDigits = msg.phone.replace(/[^\d]/g, '');
            const replyMailto = `mailto:${encodeURIComponent(msg.email)}?cc=${encodeURIComponent(CONTACT_INFO.ccEmail)}&subject=${encodeURIComponent(`Re: Brandex.pk Inquiry (${msg.service})`)}`;
            return (
              <div
                key={msg.inquiryId}
                className={`border rounded-xl p-5 space-y-3 ${
                  msg.status === 'new'
                    ? 'border-[#d94d00]/60 bg-[#fffaf6]'
                    : 'border-[#e4dfef] bg-white'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide text-[10px] ${
                          msg.status === 'new'
                            ? 'bg-[#d94d00] text-white'
                            : msg.status === 'replied'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#e4dfef] text-[#231e5c]'
                        }`}
                      >
                        {msg.status}
                      </span>
                      <span className="font-semibold text-[#231e5c] tabular-nums">
                        {msg.inquiryId}
                      </span>
                      <span className="text-[#5b5869]">· {msg.service}</span>
                      <span className="text-[#5b5869]">· from {msg.sourcePage}</span>
                    </div>
                    <h3 className="font-display text-xl text-[#231e5c] mt-1">
                      {msg.name}
                    </h3>
                    <p className="text-xs text-[#49445a] tabular-nums">
                      {msg.email} · {msg.phone}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={replyMailto}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-[#231e5c] hover:bg-[#601fe4] rounded-md"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reply</span>
                    </a>
                    {cleanDigits.length >= 7 && (
                      <a
                        href={`https://wa.me/${cleanDigits}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#231e5c] border border-[#e4dfef] hover:border-[#231e5c] rounded-md"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#d94d00]" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    )}
                    <button
                      type="button"
                      aria-label={`Delete ${msg.inquiryId}`}
                      onClick={() => void removeInquiryAdmin(msg.inquiryId).then(refreshData)}
                      className="p-1.5 text-[#c4540c] hover:bg-[#fff4ed] rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#231e5c] bg-white border border-[#e4dfef] rounded-lg p-3.5 leading-relaxed whitespace-pre-line">
                  {msg.message}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-1">
                  <input
                    value={noteDrafts[msg.inquiryId] ?? msg.adminNote ?? ''}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({ ...prev, [msg.inquiryId]: e.target.value }))
                    }
                    placeholder="Internal staff note (never visible to public)..."
                    className="flex-1 h-9 px-3 text-xs bg-[#f5f3fa] border border-[#e4dfef] rounded-lg"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {(['read', 'replied', 'archived'] as const).map((next) => (
                      <button
                        key={next}
                        type="button"
                        disabled={busy}
                        onClick={() => void handleStatusUpdate(msg, next)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold border border-[#e4dfef] hover:bg-[#231e5c] hover:text-white rounded-md capitalize cursor-pointer transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        <span>{next}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
