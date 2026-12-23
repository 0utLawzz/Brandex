export const BRAND_IMAGES = {
  logo: '/images/brandex-logo.png',
  hero: '/src/assets/images/hero_brandex_office_1798057149632.jpg',
  about: '/src/assets/images/about_legal_advisors_1798057150541.jpg',
  trademark: '/src/assets/images/service_trademark_ip_1798057151101.jpg',
  corporate: '/src/assets/images/service_corporate_registration_1798057149440.jpg',
  culture: '/src/assets/images/culture_team_collaboration_1798057150348.jpg',
} as const;

export const CONTACT_INFO = {
  primaryPhone: '+92-336-0015004',
  secondaryPhone: '+92-336-0015009',
  primaryTel: 'tel:+923360015004',
  secondaryTel: 'tel:+923360015009',
  email: 'info@brandex.pk',
  ccEmail: 'net2outlawzz@gmail.com',
  secondaryEmail: 'brandex004@gmail.com',
  emailHref: 'mailto:info@brandex.pk?cc=net2outlawzz@gmail.com',
  secondaryEmailHref: 'mailto:brandex004@gmail.com',
  whatsappHref: 'https://wa.me/923360015004',
  established: 2004,
} as const;

export const JOURNAL_ENDPOINT = {
  url:
    import.meta.env.VITE_SUPABASE_JOURNAL_URL ||
    'https://ixqiysrcnthtzptibnjs.supabase.co/rest/v1/brandex_journal_lookup_demo',
  anonKey:
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    'sb_publishable_84uy8xWUJNDBgTNHnB8NJw_GoGP3_8i',
} as const;

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'core' | 'specialist';
  tagline: string;
  summary: string;
  description: string;
  image?: string;
  requirements: string[];
  typesOrScopes?: string[];
  procedure: ServiceStep[];
  timeline: string;
  authority: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'trademark-registration',
    slug: 'trademark-registration',
    number: '01',
    title: 'TradeMark Registration',
    shortTitle: 'Trademark',
    category: 'core',
    tagline: 'Brand & trademark registration number within 10 working days.',
    summary:
      'Trademark is a mark, logo or name that distinguishes one’s goods and services from that of another’s. Brandex.pk helps clients with logo selection, search, advising, negotiation and registration.',
    description:
      'Trademark is a mark, logo or name that distinguishes one’s goods and services from that of another’s. Brandex.pk helps its clients in providing trademark services such as choosing a good logo, trademark search services, advising and negotiation and registration of a trademark. Trademark is actually the identity of your goods or services — helping distinguish your brand over competitors. Under the Trademark Rules 2004, Brandex.pk helps clients obtain their brand & trademark registration acknowledgement number within 10 working days.',
    image: BRAND_IMAGES.trademark,
    requirements: [
      'Name of an eligible owner (individual, firm, or company)',
      'A copy of the trademark or logo',
      'Goods and services for which the trademark will be used',
      'Class in which the goods and services fall (Nice Classification 1–45)',
      'Address of the applicant',
    ],
    typesOrScopes: [
      'Wordmarks & Brand Names',
      'Logos & Visual Devices',
      'Service Marks (Classes 35–45)',
      'Multi-Class Brand Portfolios',
    ],
    procedure: [
      {
        title: 'Pre-Filing Search (Form TM-55)',
        description:
          'Before filing an application for trademark registration, Form TM-55 is filed for a pre-filing availability search. This checks for similar or identical existing marks so you can proceed with confidence or adjust before filing.',
      },
      {
        title: 'Application Filing & Indexing (Form TM-1)',
        description:
          'After filing Form TM-1 under the prescribed Trademark Rules 2004, the government issues an acknowledgement receipt (indexing) and allots a trademark application number confirming your filing is recorded with the Trademark Registry.',
      },
      {
        title: 'Examination & Show Cause Notice',
        description:
          'The Trademark Registry examines your application and may issue a Show Cause Notice raising objections. A formal legal reply must be submitted clearing the objection, followed by a hearing before the Registrar if required.',
      },
      {
        title: 'Journal Publication & Opposition Period',
        description:
          'After acceptance, the trademark is published in the official Trademark Journal. The public and opposing parties are given an opposition period (three months under the reference procedure) to oppose if the published mark conflicts with an existing right.',
      },
      {
        title: 'Demand Notice & Registration Certificate (Form TM-11)',
        description:
          'If no one opposes your trademark (or opposition is cleared), the Trademark Registry issues a Demand Notice to file Form TM-11 for the final certificate. A registered trademark is valid for 10 years and can be renewed thereafter.',
      },
    ],
    timeline: 'Filing receipt in ~10 working days',
    authority: 'IPO-Pakistan',
  },
  {
    id: 'company-registration',
    slug: 'company-registration',
    number: '02',
    title: 'Company Registration',
    shortTitle: 'Company',
    category: 'core',
    tagline: 'Complete SECP corporate formation across Pakistan.',
    summary:
      'Brandex.pk is helping its clients in registering companies all over Pakistan and guides founders through the complete procedure of their company registration.',
    description:
      'Brandex.pk helps clients register companies all over Pakistan and manages the complete SECP incorporation process — from name availability search and digital signatures to memorandum drafting, e-filing, and post-incorporation tax registration.',
    image: BRAND_IMAGES.corporate,
    requirements: [
      'Company name search options (checked for prohibited, identical, or deceptive terms)',
      'Nature of business and intended services',
      'Names, emails, and phone numbers of all directors',
      'Number of shareholders and declared authorized capital',
      'Identification of area of operation and address for correspondence',
    ],
    typesOrScopes: [
      'Private Limited Company',
      'Single Member Company (SMC-Pvt. Ltd.)',
      'A Foreign Company',
    ],
    procedure: [
      {
        title: 'Name Search & Particulars Collection',
        description:
          'Comprehensive check of proposed company names against prohibited terms, identical existing companies, or deceptive wording, plus gathering director details, shareholding, declared capital, and correspondence address.',
      },
      {
        title: 'Digital Signature (NIFT)',
        description:
          'Digital signatures granted by National Institutional Facilitation Technologies (NIFT) are obtained via SECP e-Services for authorized directors and subscribers.',
      },
      {
        title: 'Incorporation Filing & Fee Settlement',
        description:
          'Preparation and filing of Memorandum & Articles of Association with SECP. Fee structure varies based on company type and declared capital.',
      },
      {
        title: 'Income Tax & NTN Registration (FBR)',
        description:
          'Apply for the company National Tax Number (NTN) at the Regional Tax Office (RTO) of FBR with the NTN form, proof of company registration, Memorandum & Articles of Association, bank account number, director CNIC copies, and attested business address.',
      },
    ],
    timeline: 'Typically 5–10 working days',
    authority: 'SECP Pakistan',
  },
  {
    id: 'copyright-registration',
    slug: 'copyright-registration',
    number: '03',
    title: 'Copyright Registration',
    shortTitle: 'Copyright',
    category: 'core',
    tagline: 'Securing and protecting original creative & digital works internationally.',
    summary:
      'Solid and versatile practical experience securing copyright, related rights, computer programs, and database protection internationally.',
    description:
      'In Pakistan’s constitutional framework and the Copyright Ordinance, 1962 (as amended by the Copyright Amendment Ordinance, 2000), copyright is a legal right protecting original works and granting sole ownership against unauthorized copying. Copyright carries the © symbol and enables creators to license, sell, or enforce their works in federal courts and record rights with Pakistan Customs.',
    requirements: [
      'Copy or deposit of the original work (artistic, literary, software, or media)',
      'Applicant / real owner identity details (plus co-ownership agreement if jointly owned)',
      'Publication date and territory details (if published)',
      'Power of Attorney authorizing representation before the Copyright Office',
    ],
    typesOrScopes: [
      'Literary works (including computer programs; excluding speeches)',
      'Musical works, dramatic works, pantomimes & choreographic works',
      'Pictorial, graphic, sculptural & artistic works (logos, drawings, engravings, photographs)',
      'Motion pictures, audio-visual works, sound recordings & architectural plans',
    ],
    procedure: [
      {
        title: 'Eligibility & Ownership Verification',
        description:
          'Under Section 10 of the Copyright Ordinance, 1962, the real owner of the original work (or co-owners under agreement) applies for registration. Note that mere physical possession of a manuscript or painting does not transfer copyright ownership.',
      },
      {
        title: 'Application Filing & Public Record',
        description:
          'Establishes an official public record of the copyright holder’s ownership covering artistic, literary, software, database, or media works.',
      },
      {
        title: 'Enforcement & Customs Recordation',
        description:
          'Registration enables copyright holders to sue infringers in federal courts, recover profits/damages as restitution, and record copyright with Pakistan Customs to block importation of infringing copies.',
      },
    ],
    timeline: 'Filing confirmation in 1–2 weeks',
    authority: 'Copyright Office (IPO-Pakistan)',
  },
  {
    id: 'drug-registration',
    slug: 'drug-registration',
    number: '04',
    title: 'Drug Registration',
    shortTitle: 'Drug Regulatory',
    category: 'core',
    tagline: 'DSL, DRAP product registration, CTD/eCTD dossiers & cGMP compliance.',
    summary:
      'Holding strong ground in drug registration with the Drug Regulatory Authority of Pakistan (DRAP) for importers, manufacturers, and traders.',
    description:
      'Brandex.pk is one of the fastest-growing firms in Pakistan, expanding across industries with dedicated expertise in Drug Sale Licenses (DSL), DRAP product registration, WHO prequalification, Quality Management Systems (QMS), and cGMP compliance for importers, manufacturers, and traders.',
    requirements: [
      'Manufacturing license or importer authorization / Drug Sale License (DSL)',
      'Product formulation, analytical methods, stability data, and API DMF records',
      'Current Facility Layout, Site Master File, and QMS documentation',
      'Target regulatory pathway (local DRAP submission, export ACTD/CTD/eCTD, or WHO PQ)',
    ],
    typesOrScopes: [
      'Local & Export CTD / eCTD / ACTD Dossiers',
      'WHO Prequalification & QC Lab (LIF) Compliance',
      'QMS, cGMP Gap Assessment & CAPA Closure',
      'ERP, Electronic QMS & LIMS Validation',
    ],
    procedure: [
      {
        title: 'Step 01 — CTD / eCTD & Bioequivalence Compilation',
        description:
          'Preparation of CTD / eCTD dossiers for local registration, ACTD/CTD/eCTD for export countries and WHO prequalification, BE/BA protocols and studies, biowaiver justifications, and WHO PQ correspondence.',
      },
      {
        title: 'Step 02 — WHO QC Lab, SMF & Inspections',
        description:
          'LIF preparation for WHO prequalification of Quality Control Laboratories, Site Master File and Quality Manual drafting, QMS deployment, WHO/PIC/S plant and lab inspection support, CAPA preparation and timely closure.',
      },
      {
        title: 'Step 03 — Process Optimization, Analytical & cGMP Compliance',
        description:
          'Process optimization, Lean/Six Sigma/VSM trainings, QbD and tech transfer workshops, API manufacturer qualification, DMF review, analytical and microbiological validation, COAs, ERP/LIMS deployment and data migration, and cGMP facility layout gap assessments.',
      },
    ],
    timeline: 'Scoped per dossier complexity',
    authority: 'DRAP Pakistan',
  },
  {
    id: 'fbr-taxation-solution',
    slug: 'fbr-taxation-solution',
    number: '05',
    title: 'FBR Taxation Solution',
    shortTitle: 'FBR Tax',
    category: 'core',
    tagline: 'Integrated tax planning, NTN enrollment, and compliance nationwide.',
    summary:
      'The Firm’s tax department delivers integrated solutions that result in real savings for clients—tailored on a national level and beyond.',
    description:
      'Our tax department provides corporate and individual tax planning, compliance, and specialist advisory including international corporate tax, mergers and acquisitions, transfer pricing, and international executive services designed to produce sustainable long-term tax savings.',
    requirements: [
      'ID Card (Copy)',
      'Proof of Business Address (Rent deed or sale deed etc.)',
      'Latest paid electricity bill',
      'Valid Email ID, Mobile & Landline Numbers',
    ],
    typesOrScopes: [
      'Salaried Individual (Pay slip, CNIC, employer NTN & address, optional electricity bill, email)',
      'Business / Sole Proprietor (Letterhead, CNIC, address proof, electricity bill, email & phone)',
      'Pvt. Ltd. Company (Certificate of Incorporation, Forms 29 & 21, directors’ CNICs/NTNs & shareholding, representative details, letterhead, electricity bill, bank account opening letter)',
    ],
    procedure: [
      {
        title: 'Taxpayer Category & Document Review',
        description:
          'Confirming requirements for salaried individuals, sole proprietors, businesses, or Private Limited companies with certified SECP Forms 29 and 21.',
      },
      {
        title: 'FBR Enrollment & NTN Activation',
        description:
          'Filing complete taxpayer registration, representative particulars, business premises verification, and Active Taxpayer List (ATL) compliance.',
      },
      {
        title: 'Strategic Planning & Global Compliance',
        description:
          'Ongoing returns, corporate planning, transfer pricing, M&A tax structuring, and specialist executive advisory for lasting compliant savings.',
      },
    ],
    timeline: 'NTN setup in 1–3 working days',
    authority: 'FBR Pakistan',
  },
  {
    id: 'patent-registration',
    slug: 'patent-registration',
    number: '06',
    title: 'Patent Registration',
    shortTitle: 'Patent',
    category: 'core',
    tagline: 'Exclusive sovereign protection for new, useful, non-obvious inventions.',
    summary:
      'A legal right granted to an inventor for a set period in exchange for detailed public disclosure of electrical, mechanical, or chemical inventions.',
    description:
      'Derived from the Latin word “Patere” (meaning to lay open for public inspection), a patent grants legal ownership over something new, useful, and non-obvious—whether electrical, mechanical, or chemical in nature, a product, or a process. It protects ownership, supports investor fundraising, and deters rival businesses from copying.',
    requirements: [
      'Detailed written description explaining how the invention works, its functions, and how it is made',
      'Definition and scope of patent claims',
      'Applicant / inventor or assignee identity details (individual or company)',
      'Technical drawings or diagrams supporting disclosure',
    ],
    typesOrScopes: ['Utility patent', 'Design patent', 'Plant patent'],
    procedure: [
      {
        title: 'Purpose & Protection Strategy',
        description:
          'Encouraging development and disclosure of new inventions while securing legal ownership rights often required when seeking investment.',
      },
      {
        title: 'Filing the Patent Application (“Patent Pending”)',
        description:
          'A written application containing the invention description, functions, manufacturing method, and scope of claims is filed by the inventor or assignee. Once filed, “patent pending” status gives warning to potential infringers.',
      },
      {
        title: 'Examination, Objections & Third-Party Opposition',
        description:
          'The examiner verifies all requirements and issues objections if needed. Third parties may also oppose or challenge validity if the subject matter is not patentable, was not new when filed, or involves misrepresentation during prosecution.',
      },
    ],
    timeline: 'Filing receipt in 1–2 weeks',
    authority: 'Patent Office (IPO-Pakistan)',
  },
  // Specialist Dropdown Services
  {
    id: 'trademark-litigation',
    slug: 'trademark-litigation',
    number: '07',
    title: 'Trademark Litigation',
    shortTitle: 'Litigation',
    category: 'specialist',
    tagline: 'Vigorous defense against infringement, passing off, and opposition.',
    summary:
      'Dedicated legal representation in trademark oppositions, rectification proceedings, injunctions, and infringement suits across Pakistani courts.',
    description:
      'Our senior litigation counsel represents brand owners in Trademark Registry hearings, opposition proceedings, appeals, and civil or criminal infringement suits to defend brand equity and stop counterfeiters.',
    requirements: [
      'Copies of trademark application or registration certificates',
      'Evidence of prior use, invoices, and marketing materials',
      'Samples or evidence documenting the conflicting/infringing mark',
    ],
    procedure: [
      {
        title: 'Case Merit & Risk Audit',
        description: 'Assessing prior use rights, distinctiveness, similarity analysis, and statutory remedies.',
      },
      {
        title: 'Cease-and-Desist & Opposition',
        description: 'Issuing legal notices or filing formal notices of opposition and counter-statements before the Registrar.',
      },
      {
        title: 'Court Representation',
        description: 'Pursuing injunctive relief, damages, and delivery-up orders before competent IP Tribunals and High Courts.',
      },
    ],
    timeline: 'Urgent notices within 48 hours',
    authority: 'IP Tribunals & Courts',
  },
  {
    id: 'trademark-protection',
    slug: 'trademark-protection',
    number: '08',
    title: 'Trademark Protection',
    shortTitle: 'Protection',
    category: 'specialist',
    tagline: 'Proactive enforcement strategies for local and international brands.',
    summary:
      'Ongoing portfolio protection including cease-and-desist campaigns, customs recordation, renewals, and anti-counterfeit strategy.',
    description:
      'Registration is only the first step. Brandex.pk builds comprehensive protection frameworks covering renewals, licensing agreements, assignments, and anti-counterfeit enforcement across supply chains.',
    requirements: [
      'Existing trademark registration numbers and Nice classes',
      'Distribution channels and priority markets (Pakistan & export)',
      'Licensee or distributor authorization records',
    ],
    procedure: [
      {
        title: 'Portfolio Audit & Renewal Calendar',
        description: 'Mapping 10-year renewal deadlines, unfiled classes, and vulnerable brand variations.',
      },
      {
        title: 'Commercialization & Recordation',
        description: 'Drafting trademark assignment, franchising, and licensing agreements for clean legal ownership.',
      },
      {
        title: 'Rapid Infringement Response',
        description: 'Taking swift action against unauthorized lookalikes online and in physical retail markets.',
      },
    ],
    timeline: 'Continuous portfolio coverage',
    authority: 'IPO-Pakistan & Customs',
  },
  {
    id: 'trademark-monitoring',
    slug: 'trademark-monitoring',
    number: '09',
    title: 'Trademark Monitoring',
    shortTitle: 'Monitoring',
    category: 'specialist',
    tagline: 'Early-warning watch service over every Trademark Journal issue.',
    summary:
      'Systematic screening of newly published trademarks so conflicting filings are caught within the opposition window.',
    description:
      'We monitor newly published applications in the official IPO-Pakistan Trademark Journal for phonetic, visual, and conceptual conflicts with your registered marks — delivering timely alerts before conflicting marks reach registration.',
    requirements: [
      'Target wordmarks, logos, and relevant Nice classes to watch',
      'Contact recipient for monthly conflict alert reports',
    ],
    procedure: [
      {
        title: 'Watchlist Configuration',
        description: 'Setting exact, phonetic, and class-adjacent search parameters across your brand portfolio.',
      },
      {
        title: 'Journal Issue Review',
        description: 'Attorneys inspect every flagged publication to distinguish genuine risks from harmless filings.',
      },
      {
        title: 'Actionable Alert Briefing',
        description: 'Clear summary with deadline date so you can authorize opposition or negotiation in time.',
      },
    ],
    timeline: 'Monthly journal cycle',
    authority: 'IPO-Pakistan Journal',
  },
  {
    id: 'design-registration',
    slug: 'design-registration',
    number: '10',
    title: 'Design Registration',
    shortTitle: 'Design',
    category: 'specialist',
    tagline: 'Safeguarding industrial shapes, patterns, and packaging aesthetics.',
    summary:
      'Legal registration protecting the unique visual appearance, ornament, configuration, and shape of commercial products and packaging.',
    description:
      'Industrial design registration protects the novel visual features of a manufactured article — including shape, configuration, pattern, and surface ornamentation — preventing competitors from imitating your product’s signature look.',
    requirements: [
      'Multi-angle product views or CAD representations',
      'Statement of novelty specifying visual features claimed',
      'Applicant identity and address details',
    ],
    procedure: [
      {
        title: 'Visual Novelty Check',
        description: 'Ensuring the design has not been publicly disclosed and satisfies originality criteria.',
      },
      {
        title: 'Filing & Classification',
        description: 'Preparing Locarno classification drawings and formal submission with the Designs Office.',
      },
      {
        title: 'Examination & Grant',
        description: 'Handling formal office objections through to issuance of the Design Registration Certificate.',
      },
    ],
    timeline: 'Filing confirmation in 1–2 weeks',
    authority: 'IPO-Pakistan Designs Office',
  },
  {
    id: 'business-ntn-registration',
    slug: 'business-ntn-registration',
    number: '11',
    title: 'Business NTN Registration',
    shortTitle: 'Business NTN',
    category: 'specialist',
    tagline: 'Fast, error-free FBR National Tax Number enrollment.',
    summary:
      'Streamlined NTN issuance for salaried individuals, freelancers, sole proprietors, partnerships, and incorporated companies.',
    description:
      'Obtain your official FBR National Tax Number (NTN) and business verification swiftly to open corporate bank accounts, bid for tenders, register sales tax, and qualify for Active Taxpayer List (ATL) reduced withholding rates.',
    requirements: [
      'CNIC copy and valid mobile number registered in applicant’s name',
      'Business letterhead and tenancy/ownership proof',
      'Latest paid electricity bill for business premises',
    ],
    procedure: [
      {
        title: 'IRIS Account Creation',
        description: 'Setting up verified taxpayer credentials and registering core contact information.',
      },
      {
        title: 'Business Particulars Filing',
        description: 'Adding trade name, principal activity, and verified office address.',
      },
      {
        title: 'Certificate Delivery',
        description: 'Delivering official FBR registration confirmation and ATL compliance guidance.',
      },
    ],
    timeline: '1–3 working days',
    authority: 'FBR Pakistan',
  },
  {
    id: 'taxation-and-audits',
    slug: 'taxation-and-audits',
    number: '12',
    title: 'Taxation & Audits',
    shortTitle: 'Audits',
    category: 'specialist',
    tagline: 'Annual statutory audits, tax notices, and compliance defense.',
    summary:
      'Structured financial review, audit representation, FBR notice handling, and reconciliation for growing Pakistani businesses.',
    description:
      'Our accounting and tax professionals represent clients during FBR inquiries, desk audits, and statutory reviews — preparing accurate reconciliations, legal replies, and forward-looking governance controls.',
    requirements: [
      'Prior year tax returns, financial statements, and bank records',
      'Any FBR notices, orders, or assessment letters received',
      'Company incorporation and withholding tax documentation',
    ],
    procedure: [
      {
        title: 'Ledger & Compliance Review',
        description: 'Auditing returns against bank inflows, expenses, and withholding obligations.',
      },
      {
        title: 'Notice Replies & Representation',
        description: 'Drafting documented legal submissions and appearing before tax commissioners.',
      },
      {
        title: 'Closure & Preventive Controls',
        description: 'Resolving open assessments and establishing clean record-keeping for future tax years.',
      },
    ],
    timeline: 'Tailored to audit scope',
    authority: 'FBR / SECP Compliance',
  },
];

export const CORE_SERVICES = SERVICES.filter((s) => s.category === 'core');
export const SPECIALIST_SERVICES = SERVICES.filter((s) => s.category === 'specialist');

export const ABOUT_PILLARS = [
  'Expertise in Intellectual Property Success',
  'A Legacy of Legal Excellence',
  'Uncompromising Service for Your Brand',
  'Driven by Client-Centric Results',
];

export const OUR_HISTORY = {
  heading: 'Never fail, learn from the experts.',
  paragraphs: [
    'It is one of the fastest growing firms in Pakistan for intellectual property protection and prosecution. It has always strived to build client’s trust by offering timely and honest service that matches the clients’ real needs.',
    'It strives to make sure that all communication is clear so that all its clients and associates can have the understanding they require to make informed decisions in their business.',
  ],
};

export const HERO_HIGHLIGHTS = [
  {
    metric: 'Global',
    title: 'Global Presence',
    description:
      'Providing top-tier legal services across multiple countries with a robust international network.',
  },
  {
    metric: '2004',
    title: 'Established in 2004',
    description:
      'Over two decades of experience delivering trusted and expert legal solutions worldwide.',
  },
  {
    metric: '150+',
    title: '150+ Professionals',
    description:
      'A strong team of 150+ skilled lawyers and professionals dedicated to protecting your business interests.',
  },
];

export const MOTTO_VISION_MISSION = [
  {
    label: 'MOTTO',
    text: 'Our motto is to empower global and local brands by protecting their trademarks and logos, helping businesses establish and thrive in Pakistan.',
  },
  {
    label: 'VISION',
    text: 'Our vision is to be the leading intellectual property partner in Pakistan, empowering global brands by providing robust trademark protection and fostering innovation.',
  },
  {
    label: 'MISSION',
    text: 'To simplify the registration process, safeguarding your brand, innovations, and creative works with expertise and efficiency.',
  },
];

export const CULTURE_VALUES = [
  {
    title: 'Our Culture',
    description:
      'Our culture is rooted in integrity and collaboration. We cultivate a supportive environment that values teamwork and ensures our clients receive exceptional outcomes.',
  },
  {
    title: 'Our Approach',
    description:
      'We take a personalized approach, crafting strategic solutions tailored to each client’s needs. By blending innovation with proven methods, we help clients achieve their goals effectively.',
  },
  {
    title: 'Our Attitude',
    description:
      'With a client-first mindset, we approach every task with passion, professionalism, and a commitment to excellence. Our attitude reflects a relentless drive to solve complex challenges.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'EXPERTISE AND EXPERIENCE',
    description:
      'Our team consists of highly qualified lawyers and professionals with extensive experience in various legal fields. Each member brings specialized knowledge, ensuring you receive informed guidance and effective solutions tailored to your specific circumstances.',
  },
  {
    number: '02',
    title: 'CLIENT-CENTRIC APPROACH',
    description:
      'We prioritize your needs and goals above all else. By working closely with you, we gain a deep understanding of your unique challenges and aspirations, enabling us to provide customized solutions that align with your objectives and drive your success.',
  },
  {
    number: '03',
    title: 'COMPREHENSIVE SERVICES',
    description:
      'From trademark and company registration to copyright and patent protection, we offer a wide range of legal services under one roof. Our all-encompassing approach makes us your go-to partner for all compliance needs, saving you time and resources while ensuring thorough legal protection.',
  },
  {
    number: '04',
    title: 'GLOBAL REACH',
    description:
      'With a presence in multiple countries, we are well-equipped to handle international legal matters. Our global network and expertise give you the confidence to expand your business without borders, ensuring compliance with local laws and regulations wherever you operate.',
  },
  {
    number: '05',
    title: 'PROVEN TRACK RECORD',
    description:
      'Our success stories speak for themselves. We have a history of achieving favorable outcomes for our clients, building trust and long-lasting relationships along the way. With a commitment to transparency and communication, we keep you informed throughout the process, ensuring your confidence in our services.',
  },
];

export interface OfficeLocation {
  city: string;
  country: string;
  address: string;
  phone?: string;
  email?: string;
  wechat?: string;
  mapUrl: string;
  isHeadOffice?: boolean;
}

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Islamabad',
    country: 'Pakistan',
    address: '1st Floor, Abdullah Plaza, Ghauri Garden Islamabad.',
    phone: '+92-336-0015009',
    email: 'info@brandex.pk',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Abdullah+Plaza+Ghauri+Garden+Islamabad+Pakistan',
    isHeadOffice: true,
  },
  {
    city: 'Karachi',
    country: 'Pakistan',
    address: 'Johar Moor, Near Lasania hotel, Opp Green Tech, Karachi.',
    email: 'info@brandex.pk',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Johar+Moor+Karachi+Pakistan',
  },
  {
    city: 'Lahore',
    country: 'Pakistan',
    address: '286, N Block, SabzaZar, Lahore.',
    email: 'info@brandex.pk',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=286+N+Block+Sabzazar+Lahore+Pakistan',
  },
  {
    city: 'Xian',
    country: 'China',
    address:
      'Unit 1702, No. 7, Xinfengheyuan South District, Chang’an District, Xi’an City, Shaanxi Province.',
    wechat: '15609275637',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Changan+District+Xian+Shaanxi+China',
  },
  {
    city: 'Multan',
    country: 'Pakistan',
    address: '34 New Jinnah Block Near District Courts Multan.',
    phone: '+92-336-0015009',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=District+Courts+Multan+Pakistan',
  },
  {
    city: 'Rawalpindi',
    country: 'Pakistan',
    address: 'Property No. 67, Malikabad, Murree Road Rawalpindi.',
    phone: '+92-336-0015004',
    email: 'info@brandex.pk',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Malikabad+Murree+Road+Rawalpindi+Pakistan',
  },
];

export interface TeamMember {
  name: string;
  city: string;
  region: 'Islamabad / Rawalpindi' | 'Lahore' | 'Karachi' | 'Multan & Punjab' | 'China' | 'Other Regions';
  note?: string;
  initials: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const RAW_TEAM: Omit<TeamMember, 'initials'>[] = [
  { name: 'Ehtasham ud din Siddiqui', city: 'Operates Online', region: 'Islamabad / Rawalpindi', note: 'Leadership & IP Counsel' },
  { name: 'Shoaib Ahmed', city: 'Islamabad', region: 'Islamabad / Rawalpindi' },
  { name: 'Aziz Ur Rehman', city: 'Rawalpindi', region: 'Islamabad / Rawalpindi' },
  { name: 'M Ijaz', city: 'Rawalpindi', region: 'Islamabad / Rawalpindi' },
  { name: 'Mumtaz Ali Ghauri', city: 'Multan', region: 'Multan & Punjab' },
  { name: 'Ali Warainch', city: 'Karachi', region: 'Karachi' },
  { name: 'Lilian', city: 'China', region: 'China', note: '+8613714316492' },
  { name: 'Omer Ehsan', city: 'Guangdong, China', region: 'China' },
  { name: 'Irfan Ali Shaikh', city: 'Lahore', region: 'Lahore' },
  { name: 'Malik Abdul Subor', city: 'Lahore', region: 'Lahore' },
  { name: 'Umair Shaikh', city: 'Lahore Office', region: 'Lahore' },
  { name: 'Nasir Mahmood', city: 'Quetta', region: 'Other Regions' },
  { name: 'Ehtasham Ali Cheema', city: 'Gujranwala', region: 'Multan & Punjab' },
  { name: 'Salah Ud Din Siddiqui', city: 'Faisalabad', region: 'Multan & Punjab' },
  { name: 'Adnan Bin Yousaf', city: 'Pakistan', region: 'Other Regions' },
  { name: 'Syed Zeeshan', city: 'Pakistan', region: 'Other Regions' },
  { name: 'Usman Siddiqui', city: 'Pakistan', region: 'Other Regions' },
];

export const TEAM_MEMBERS: TeamMember[] = RAW_TEAM.map((m) => ({
  ...m,
  initials: getInitials(m.name),
}));

export const CLIENT_BRANDS: string[] = [
  'RapidEx',
  'Chief Deluxe',
  'Zoom X',
  'Wiana',
  'Nagina Traders',
  'Pardesea',
  'Gold Crest',
  'Giga Earth',
  'Spark',
  'Riziq Rice',
  'Attraction',
  'Maam',
  'Guddi',
  'Sunnah',
  'Faisal Movers Group',
  'Wang Wang Chinese Restaurant',
  'Giga Group',
  'Sunsoft',
  'SipLay',
  'Amritsar Seed Corporation',
  'Shazada',
  'Mr Green',
  'Chilis',
  'Daily Max',
  'Safeena Rice',
  'Albina',
  'Faisal Movers',
  'Pure Pulpy',
  'Party Juices',
];

export const PARTNER_FIRMS: { name: string; role: string }[] = [
  { name: 'Brandex JV Shanxi Shafiqe Co.', role: 'Cross-Border China Joint Venture' },
  { name: 'Diamond Door (Pvt.) Ltd.', role: 'Corporate Partner' },
  { name: 'Shaikh Law Firm', role: 'Legal Litigation Alliance' },
  { name: 'WIPO IP Consultant', role: 'International IP Advisory' },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FaqItem[] = [
  {
    category: 'International',
    question: 'Can you handle international registrations?',
    answer:
      'Yes, our team has expertise in international registrations and compliance, allowing us to assist with global trademarks, patents, and company registrations.',
  },
  {
    category: 'Costs & Fees',
    question: 'What is the cost involved in each registration process?',
    answer:
      'Costs vary based on the type of registration and jurisdiction. Contact us for a detailed estimate tailored to your needs.',
  },
  {
    category: 'Support',
    question: 'Do you provide post-registration support?',
    answer:
      'Yes, we offer ongoing support to maintain your registrations, including renewals, updates, and compliance checks.',
  },
  {
    category: 'Trademark',
    question: 'What is the process for trademark registration?',
    answer:
      'The process starts with a pre-filing search (Form TM-55), followed by application filing (Form TM-1) and acknowledgement indexing, registry examination (and Show Cause reply if needed), publication in the Trademark Journal for opposition, and finally Form TM-11 for the 10-year registration certificate.',
  },
  {
    category: 'Company',
    question: 'How long does company registration take?',
    answer:
      'Once name availability and director documents (CNICs, NIFT digital signatures, declared capital, and address) are ready, SECP incorporation typically completes within 5 to 10 working days depending on regulatory review.',
  },
  {
    category: 'Copyright',
    question: 'What documents are required for copyright registration?',
    answer:
      'You generally need a copy/deposit of the original work (artistic, literary, software, or media), owner and author identity details, co-ownership agreements if applicable, first publication details, and a Power of Attorney.',
  },
  {
    category: 'FBR Tax',
    question: 'What is the benefit of obtaining an NTN?',
    answer:
      'An NTN enables Active Taxpayer List (ATL) status with lower withholding tax rates, corporate bank account opening, tender eligibility, formal business recognition, and full compliance with FBR regulations.',
  },
];

export const CAREERS_TRACKS = [
  {
    title: 'Attorneys',
    description:
      'We are consistently seeking attorneys with solid legal qualifications, as well as emerging attorneys who wish to focus on patent, trademark, copyright, and other areas of intellectual property law as the core of their legal careers.',
  },
  {
    title: 'Business Support',
    description:
      'We take pride not only in delivering premium legal services to our clients but also in the high-quality support offered by our business service units, including Finance, Marketing & Business Development, HR, and IT.',
  },
  {
    title: 'Internships',
    description:
      'Talented, intelligent, and passionate individuals have shaped us into the firm we are today. If you’re eager to work alongside and learn from the best in the industry, there’s no better place to begin your career.',
  },
];

export const OFFICIAL_IPO_FEES = [
  { form: 'TM-55', stage: 'Pre-Filing Search Report', feePkr: 1000, note: 'Optional, recommended per class' },
  { form: 'TM-1 / TM-2', stage: 'Trademark Application Filing', feePkr: 3000, note: 'Paid at initial submission per class' },
  { form: 'TM-11', stage: 'Final Registration Certificate', feePkr: 9000, note: 'Paid after journal opposition period clears' },
];

export interface NiceClassEntry {
  classNum: number;
  type: 'Goods' | 'Services';
  title: string;
  keywords: string[];
  examples: string;
}

export const NICE_CLASSES: NiceClassEntry[] = [
  { classNum: 1, type: 'Goods', title: 'Chemicals & Agricultural Substances', keywords: ['chemical', 'seed', 'fertilizer', 'agriculture', 'resin'], examples: 'Industrial chemicals, fertilizers, adhesives' },
  { classNum: 3, type: 'Goods', title: 'Cosmetics, Soaps & Cleaning', keywords: ['cosmetic', 'perfume', 'soap', 'skincare', 'shampoo', 'beauty', 'lotion'], examples: 'Perfumes, cosmetics, detergents, essential oils' },
  { classNum: 5, type: 'Goods', title: 'Pharmaceuticals & Supplements', keywords: ['pharma', 'drug', 'medicine', 'medical', 'supplement', 'herbal', 'tablet', 'syrup'], examples: 'Medicines, dietary supplements, disinfectants' },
  { classNum: 9, type: 'Goods', title: 'Software, Electronics & Digital', keywords: ['software', 'app', 'tech', 'electronic', 'mobile', 'computer', 'ai', 'digital'], examples: 'Downloadable apps, computers, optical devices' },
  { classNum: 12, type: 'Goods', title: 'Vehicles & Automotive Parts', keywords: ['vehicle', 'car', 'bus', 'motor', 'transport', 'tyre', 'bike'], examples: 'Automobiles, buses, electric scooters, parts' },
  { classNum: 25, type: 'Goods', title: 'Clothing, Footwear & Apparel', keywords: ['clothing', 'fashion', 'apparel', 'shirt', 'shoes', 'wear', 'textile', 'garment', 'boutique'], examples: 'Garments, footwear, activewear, headgear' },
  { classNum: 29, type: 'Goods', title: 'Meat, Dairy & Processed Foods', keywords: ['meat', 'dairy', 'milk', 'oil', 'ghee', 'snack', 'frozen', 'food', 'chips'], examples: 'Dairy products, edible oils, preserved meats' },
  { classNum: 30, type: 'Goods', title: 'Rice, Spices, Coffee & Bakery', keywords: ['rice', 'spice', 'masala', 'tea', 'coffee', 'bakery', 'flour', 'sweet', 'biscuit', 'food'], examples: 'Basmati rice, spices, coffee, tea, confectionery' },
  { classNum: 32, type: 'Goods', title: 'Juices, Water & Beverages', keywords: ['juice', 'drink', 'beverage', 'water', 'soda', 'cola', 'energy'], examples: 'Fruit juices, mineral water, soft drinks' },
  { classNum: 35, type: 'Services', title: 'Retail, E-Commerce & Marketing', keywords: ['shop', 'store', 'retail', 'ecommerce', 'online', 'marketing', 'trading', 'agency', 'brand', 'ad'], examples: 'Online marketplaces, retail outlets, advertising' },
  { classNum: 36, type: 'Services', title: 'Real Estate & Financial Services', keywords: ['real estate', 'property', 'finance', 'bank', 'invest', 'tower', 'housing', 'group'], examples: 'Property development, insurance, brokerage' },
  { classNum: 39, type: 'Services', title: 'Transport, Logistics & Courier', keywords: ['transport', 'logistics', 'courier', 'cargo', 'delivery', 'mover', 'travel', 'shipping'], examples: 'Passenger buses, freight, express courier' },
  { classNum: 41, type: 'Services', title: 'Education, Training & Media', keywords: ['school', 'education', 'academy', 'training', 'course', 'event', 'media', 'studio'], examples: 'Universities, online courses, publishing' },
  { classNum: 42, type: 'Services', title: 'IT, SaaS & Engineering Services', keywords: ['it', 'saas', 'cloud', 'web', 'design', 'development', 'hosting', 'engineering'], examples: 'Software development, SaaS platforms, R&D' },
  { classNum: 43, type: 'Services', title: 'Restaurants, Cafés & Hospitality', keywords: ['restaurant', 'cafe', 'hotel', 'food', 'catering', 'grill', 'pizza', 'burger', 'dine'], examples: 'Restaurants, hotels, coffee shops, catering' },
  { classNum: 45, type: 'Services', title: 'Legal & Security Services', keywords: ['legal', 'law', 'attorney', 'ip', 'trademark', 'security', 'compliance'], examples: 'IP law firms, licensing, compliance services' },
];

export interface MilestoneStep {
  title: string;
  date: string;
  status: 'completed' | 'current' | 'upcoming';
  detail: string;
}

export interface TrackingRecord {
  id: string;
  type: 'Trademark' | 'Company Incorporation';
  entityName: string;
  reference: string;
  classOrStructure: string;
  office: string;
  currentStage: string;
  lastUpdated: string;
  nextEstimate: string;
  progressPercent: number;
  milestones: MilestoneStep[];
}

// Clearly labeled mock/preview tracking records for demonstrating the interactive tracker widget
export const MOCK_TRACKING_RECORDS: TrackingRecord[] = [
  {
    id: 'TM-2025-659022',
    type: 'Trademark',
    entityName: 'Apex Heritage Roasters (Sample)',
    reference: 'App #659022 · Nice Class 30',
    classOrStructure: 'Class 30 — Coffee & Bakery',
    office: 'Rawalpindi HQ',
    currentStage: 'Published in Journal — Opposition Window',
    lastUpdated: '18 Dec 2026',
    nextEstimate: 'Demand Notice (TM-11) est. Feb 2027',
    progressPercent: 76,
    milestones: [
      { title: 'Pre-Filing Search (TM-55)', date: '02 Sep 2026', status: 'completed', detail: 'Availability clearance completed with zero identical conflicts.' },
      { title: 'Application Filed & Indexed (TM-1)', date: '14 Sep 2026', status: 'completed', detail: 'Official acknowledgement receipt and tracking number issued.' },
      { title: 'Registry Examination', date: '03 Nov 2026', status: 'completed', detail: 'Absolute and relative grounds cleared by Examiner.' },
      { title: 'Published in Trademark Journal', date: '15 Dec 2026', status: 'current', detail: 'Published for statutory public opposition review period.' },
      { title: 'Certificate Issuance (TM-11)', date: 'Pending', status: 'upcoming', detail: '10-year registration certificate upon opposition clearance.' },
    ],
  },
  {
    id: 'TM-2025-648120',
    type: 'Trademark',
    entityName: 'Indus Express Mobility (Sample)',
    reference: 'App #648120 · Nice Class 39',
    classOrStructure: 'Class 39 — Transport & Logistics',
    office: 'Islamabad Office',
    currentStage: 'Registered — Certificate Issued',
    lastUpdated: '05 Dec 2026',
    nextEstimate: 'Renewal due Dec 2036',
    progressPercent: 100,
    milestones: [
      { title: 'Pre-Filing Search (TM-55)', date: '10 Feb 2026', status: 'completed', detail: 'Search report cleared across transport & courier subclasses.' },
      { title: 'Application Filed & Indexed (TM-1)', date: '21 Feb 2026', status: 'completed', detail: 'TM-1 lodged under Trademark Rules 2004.' },
      { title: 'Registry Examination', date: '19 May 2026', status: 'completed', detail: 'Show Cause Notice reply accepted without hearing.' },
      { title: 'Published in Trademark Journal', date: '01 Aug 2026', status: 'completed', detail: 'Opposition period elapsed with zero claims.' },
      { title: 'Certificate Issuance (TM-11)', date: '05 Dec 2026', status: 'completed', detail: 'Official 10-year Trademark Registration Certificate issued.' },
    ],
  },
  {
    id: 'TM-2025-657103',
    type: 'Trademark',
    entityName: 'Margalla Botanicals (Sample)',
    reference: 'App #657103 · Nice Class 03',
    classOrStructure: 'Class 03 — Cosmetics & Skincare',
    office: 'Lahore Office',
    currentStage: 'Registry Examination in Progress',
    lastUpdated: '20 Dec 2026',
    nextEstimate: 'Examination report est. Jan 2027',
    progressPercent: 48,
    milestones: [
      { title: 'Pre-Filing Search (TM-55)', date: '08 Oct 2026', status: 'completed', detail: 'Clearance verified for wordmark and device mark.' },
      { title: 'Application Filed & Indexed (TM-1)', date: '22 Oct 2026', status: 'completed', detail: 'Indexing receipt issued within 10 working days.' },
      { title: 'Registry Examination', date: 'In Review', status: 'current', detail: 'Pending Examiner substantive report at Trademark Registry.' },
      { title: 'Published in Trademark Journal', date: 'Pending', status: 'upcoming', detail: 'Scheduled after acceptance.' },
      { title: 'Certificate Issuance (TM-11)', date: 'Pending', status: 'upcoming', detail: 'Issued after opposition period closes.' },
    ],
  },
  {
    id: 'INC-2025-10482',
    type: 'Company Incorporation',
    entityName: 'Crescent Tech Solutions (Sample Pvt. Ltd.)',
    reference: 'SECP #10482 · Incorporation',
    classOrStructure: 'Private Limited Company',
    office: 'Islamabad Office',
    currentStage: 'SECP e-Filing & Verification',
    lastUpdated: '21 Dec 2026',
    nextEstimate: 'Certificate est. 3 working days',
    progressPercent: 68,
    milestones: [
      { title: 'Company Name Search & Reservation', date: '11 Dec 2026', status: 'completed', detail: 'Approved against prohibited and identical entity names.' },
      { title: 'NIFT Digital Signatures', date: '15 Dec 2026', status: 'completed', detail: 'Digital credentials issued for all subscribers & directors.' },
      { title: 'SECP e-Filing & Fee Payment', date: '21 Dec 2026', status: 'current', detail: 'MoA, AoA, and challan under final registrar verification.' },
      { title: 'Incorporation Certificate', date: 'Pending', status: 'upcoming', detail: 'Digital Certificate of Incorporation issuance.' },
      { title: 'FBR Company NTN Setup', date: 'Pending', status: 'upcoming', detail: 'RTO tax registration & Active Taxpayer enrollment.' },
    ],
  },
  {
    id: 'INC-2025-10891',
    type: 'Company Incorporation',
    entityName: 'SilkRoute Trading Co. (Sample Foreign Branch)',
    reference: 'SECP #10891 · Foreign Entity',
    classOrStructure: 'Foreign Company Registration',
    office: 'Xian (China) & Rawalpindi Desk',
    currentStage: 'Incorporated & FBR NTN Complete',
    lastUpdated: '12 Dec 2026',
    nextEstimate: 'Annual statutory return due next FY',
    progressPercent: 100,
    milestones: [
      { title: 'Name Search & Cross-Border Documents', date: '14 Nov 2026', status: 'completed', detail: 'Parent charter and notarized director docs verified.' },
      { title: 'NIFT Digital Signatures', date: '20 Nov 2026', status: 'completed', detail: 'Authorized representative e-Services tokens activated.' },
      { title: 'SECP e-Filing & Verification', date: '28 Nov 2026', status: 'completed', detail: 'Foreign company branch documentation approved.' },
      { title: 'Incorporation Certificate', date: '04 Dec 2026', status: 'completed', detail: 'SECP Registration Certificate issued.' },
      { title: 'FBR Company NTN Setup', date: '12 Dec 2026', status: 'completed', detail: 'Company NTN issued and registered with RTO Islamabad.' },
    ],
  },
];
