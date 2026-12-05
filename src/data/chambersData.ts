export const FIRM_INFO = {
  name: 'KEN ADVOCATES',
  descriptor: 'Partnership Firm of Advocates | Chennai',
  locationLabel: 'CHENNAI · TAMIL NADU',
  address: '2nd Floor, No. 148, Moore Street, Parry’s Corner, George Town, Chennai, Tamil Nadu – 600001.',
  shortAddress: '2nd Floor, No. 148, Moore Street, Parry’s Corner, George Town, Chennai – 600001',
  email: 'admin@kenadvocates.com',
  telephonePlaceholder: '[+91-44-XXXX-XXXX / +91-XXXXX-XXXXX]',
  officeHours: 'Monday to Saturday, 10:00 AM – 6:30 PM IST (Excluding Court Holidays)',
  heroSupportingText:
    'A legal practice based in Chennai, Tamil Nadu, appearing before judicial, quasi-judicial, and arbitral forums in civil, commercial, corporate, insolvency, and related matters.',
  aboutSummaryText:
    'KEN Advocates is a partnership firm of advocates practising out of Chennai, Tamil Nadu. Established to provide representation in dispute resolution, commercial litigation, insolvency proceedings, and corporate advisory matters, the firm appears before judicial, quasi-judicial, and arbitral forums across Tamil Nadu and India.',
  careersSummaryText:
    'KEN Advocates considers applications from law students and enrolled advocates for internships and associate positions at its Chennai chambers on a rolling basis.',
  careersNoteText:
    'Submission of an application does not guarantee an interview or placement. Please do not attach confidential client materials or third-party privileged documents.',
  insightsEditorialNote:
    'The notes published in this section are intended solely for academic and informational reference regarding statutory and judicial developments. They do not constitute legal advice or solicitation.',
  contactWarningText:
    'Please do not send any confidential, privileged, or case-sensitive documents through this form. Submitting an inquiry does not create an advocate–client relationship. Information transmitted before a formal conflict-of-interest check and written engagement will not be treated as privileged.',
};

export const DISCLAIMER_CONTENT = {
  heading: 'DISCLAIMER & ACKNOWLEDGEMENT',
  lead: 'Under the rules of the Bar Council of India, advocates and law firms are prohibited from soliciting work or advertising in any form or manner. By clicking I Agree and proceeding to access this website, you acknowledge and confirm that:',
  points: [
    'There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from KEN Advocates or any of its partners or members to solicit any work through this website.',
    'You wish to gain factual information about KEN Advocates solely for your own information and use.',
    'The information provided on this website is made available only at your specific request, and any information obtained or materials downloaded from this website are completely at your own volition.',
    'Nothing contained on this website constitutes legal advice, nor does the transmission, receipt, or use of this website create an advocate–client relationship.',
    'KEN Advocates is not liable for any consequence of any action taken by you relying on material or information provided on this website. In all cases involving legal issues, you must seek independent legal advice.',
  ],
  declinedMessage:
    'You have chosen not to proceed. The contents of this website are available only upon acknowledgement of the disclaimer.',
};

export const HERO_FORUMS = [
  'High Court of Judicature at Madras',
  'National Company Law Tribunal (NCLT), Chennai Bench',
  'Debts Recovery Tribunals (DRT)',
  'Arbitral Tribunals',
  'Commercial Courts and City Civil Court',
  'Rent Courts under TN RLTOP',
];

export const FORUMS_ROLL = [
  {
    numeral: 'I',
    name: 'Madras High Court',
    detail: 'Original Side, Appellate Side, Writ & Commercial Division',
  },
  {
    numeral: 'II',
    name: 'NCLT Chennai',
    detail: 'Insolvency, Restructuring & Company Law Bench',
  },
  {
    numeral: 'III',
    name: 'DRT and DRAT',
    detail: 'Debts Recovery Tribunals & Appellate Tribunal',
  },
  {
    numeral: 'IV',
    name: 'Commercial Courts',
    detail: 'Commercial Suits, Pre-Institution Mediation & Execution',
  },
  {
    numeral: 'V',
    name: 'City Civil Court',
    detail: 'Civil Suits, Injunctions & Appellate Proceedings',
  },
  {
    numeral: 'VI',
    name: 'Rent Courts and Rent Tribunals',
    detail: 'Proceedings under Tamil Nadu RLTOP Act, 2017',
  },
  {
    numeral: 'VII',
    name: 'Arbitral Tribunals',
    detail: 'Domestic Institutional & Ad-Hoc Arbitral Proceedings',
  },
];

export interface PracticeAreaItem {
  number: string;
  slug: string;
  homeTitle: string;
  pageTitle: string;
  iconKey:
    | 'scale'
    | 'landmark'
    | 'fileText'
    | 'building'
    | 'home'
    | 'bookOpen'
    | 'briefcase'
    | 'shieldCheck'
    | 'users';
  summaryPlaceholder: string;
  descriptionPlaceholder: string;
  statutoryFrameworkPlaceholder: string;
  forumsPlaceholder: string;
}

export const PRACTICE_AREAS: PracticeAreaItem[] = [
  {
    number: '01',
    slug: 'commercial-litigation',
    homeTitle: 'Commercial Litigation & Original Side Practice',
    pageTitle: 'Commercial Litigation & Original Side Practice',
    iconKey: 'scale',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy detailing civil and commercial suits, Original Side practice, interim reliefs, and execution proceedings to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Code of Civil Procedure, 1908; Commercial Courts Act, 2015; Specific Relief Act, 1963 – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – High Court of Judicature at Madras (Original & Appellate Side), Commercial Courts, City Civil Court – to be verified by firm]',
  },
  {
    number: '02',
    slug: 'insolvency-bankruptcy',
    homeTitle: 'Insolvency & Bankruptcy and Company Law',
    pageTitle: 'Insolvency & Bankruptcy (IBC) & Company Law',
    iconKey: 'landmark',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering corporate insolvency resolution proceedings, liquidation, personal guarantor matters, and oppression and mismanagement petitions to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Insolvency and Bankruptcy Code, 2016; Companies Act, 2013 – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – National Company Law Tribunal (NCLT), Chennai Bench; National Company Law Appellate Tribunal (NCLAT); High Court – to be verified by firm]',
  },
  {
    number: '03',
    slug: 'arbitration-adr',
    homeTitle: 'Arbitration & Alternate Dispute Resolution',
    pageTitle: 'Arbitration & Alternate Dispute Resolution',
    iconKey: 'fileText',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering arbitral proceedings, interim applications, appointment petitions, setting-aside challenges, and enforcement of awards to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Arbitration and Conciliation Act, 1996; Commercial Courts Act, 2015 (Section 12A mediation) – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – Arbitral Tribunals, Madras High Court Arbitration Centre, Commercial Courts – to be verified by firm]',
  },
  {
    number: '04',
    slug: 'banking-debt-recovery',
    homeTitle: 'Banking, Finance & Debt Recovery',
    pageTitle: 'Banking, Finance & Debt Recovery (DRT)',
    iconKey: 'building',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering original applications, securitisation measures, enforcement of security interests, and recovery proceedings to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Recovery of Debts and Bankruptcy Act, 1993; SARFAESI Act, 2002; Negotiable Instruments Act, 1881 – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – Debts Recovery Tribunals (DRT), Debts Recovery Appellate Tribunal (DRAT), High Court – to be verified by firm]',
  },
  {
    number: '05',
    slug: 'real-estate-tenancy',
    homeTitle: 'Real Estate & Tenancy Law',
    pageTitle: 'Real Estate & Tenancy Law (TN RLTOP)',
    iconKey: 'home',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering title scrutiny, lease and tenancy disputes, possession proceedings, and property-related civil litigation to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Tamil Nadu Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017; Transfer of Property Act, 1882; RERA – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – Rent Courts, Rent Tribunals, TNRERA, City Civil Court, High Court – to be verified by firm]',
  },
  {
    number: '06',
    slug: 'writ-constitutional',
    homeTitle: 'Writ Jurisdiction & Constitutional Remedies',
    pageTitle: 'Writ Jurisdiction & Constitutional Remedies',
    iconKey: 'bookOpen',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering writ petitions, administrative law challenges, statutory authority actions, and public law remedies to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Constitution of India (Articles 226 and 227) and relevant administrative statutes – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – High Court of Judicature at Madras – to be verified by firm]',
  },
  {
    number: '07',
    slug: 'corporate-advisory-ma',
    homeTitle: 'Corporate Advisory, Contract Drafting & M&A',
    pageTitle: 'Corporate Advisory, Contract Drafting & Mergers & Acquisitions',
    iconKey: 'briefcase',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering commercial contracts, shareholders agreements, corporate governance, restructuring, and transactional documentation to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Indian Contract Act, 1872; Companies Act, 2013; Foreign Exchange Management Act, 1999 – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – Advisory and transactional practice; NCLT where statutory sanction is required – to be verified by firm]',
  },
  {
    number: '08',
    slug: 'startup-fnb-compliance',
    homeTitle: 'Startup & Food and Beverage Regulatory Compliance',
    pageTitle: 'Startup & Food & Beverage Regulatory Compliance',
    iconKey: 'shieldCheck',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering entity structuring, statutory licensing, regulatory filings, and food safety compliance advisory to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Food Safety and Standards Act, 2006; Legal Metrology Act, 2009; Shops and Establishments enactments – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – Regulatory authorities, adjudicating officers, Food Safety Appellate Tribunal, High Court – to be verified by firm]',
  },
  {
    number: '09',
    slug: 'family-matrimonial',
    homeTitle: 'Family & Matrimonial Disputes',
    pageTitle: 'Family & Matrimonial Disputes',
    iconKey: 'users',
    summaryPlaceholder: '[Practice-area summary – to be supplied by firm]',
    descriptionPlaceholder:
      '[Practice-area description – firm copy covering matrimonial petitions, custody proceedings, maintenance, and family settlement matters to be supplied by the firm.]',
    statutoryFrameworkPlaceholder:
      '[Statutory framework – e.g., Family Courts Act, 1984; Hindu Marriage Act, 1955; Special Marriage Act, 1954; Guardians and Wards Act, 1890 – to be verified by firm]',
    forumsPlaceholder:
      '[Forums – Family Courts in Chennai, High Court of Judicature at Madras – to be verified by firm]',
  },
];

export interface PartnerProfile {
  id: string;
  name: string;
  initials: string;
  designation: string;
}

export const PARTNERS: PartnerProfile[] = [
  {
    id: 's-namasivayam',
    name: 'S. Namasivayam',
    initials: 'SN',
    designation: 'Partner',
  },
  {
    id: 's-rajkumar',
    name: 'S. Rajkumar',
    initials: 'SR',
    designation: 'Partner',
  },
  {
    id: 'r-balambigai-gowri',
    name: 'R. Balambigai Gowri',
    initials: 'RBG',
    designation: 'Partner',
  },
  {
    id: 'a-muthusubramaniam',
    name: 'A. Muthusubramaniam',
    initials: 'AM',
    designation: 'Partner',
  },
];

export interface InsightArticle {
  slug: string;
  title: string;
  date: string;
  forum: string;
  topic: string;
  abstractPlaceholder: string;
  sections: {
    heading: string;
    bodyPlaceholder: string;
  }[];
  statutoryQuotePlaceholder: string;
  statutoryReferences: string[];
}

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    slug: 'moratorium-effect-property-transfers-personal-guarantor-insolvency',
    title: 'Moratorium Effect on Property Transfers During Personal Guarantor Insolvency (NCLT Chennai)',
    date: 'December 2026',
    forum: 'National Company Law Tribunal, Chennai Bench',
    topic: 'Insolvency & Bankruptcy Code, 2016',
    abstractPlaceholder:
      '[Editorial abstract – pending advocate verification. Academic note examining the scope of interim moratorium under Section 96 and final moratorium under Section 101 of the Insolvency and Bankruptcy Code, 2016 in relation to alienation of personal guarantor assets.]',
    sections: [
      {
        heading: 'I. Statutory Context & Threshold Issues',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Structured discussion of the filing of applications under Sections 94 and 95 of the Insolvency and Bankruptcy Code, 2016 and the immediate operation of the interim moratorium on legal actions and debt-related proceedings.]',
      },
      {
        heading: 'II. Treatment of Pending Alienations and Encumbrances',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Analysis of statutory restrictions on the transfer, encumbrance, or disposal of assets belonging to a personal guarantor during the pendency of insolvency resolution proceedings before the Adjudicating Authority.]',
      },
      {
        heading: 'III. Procedural Considerations Before the Chennai Bench',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Summary of procedural compliance and evidentiary documentation required during proceedings before the National Company Law Tribunal, Chennai Bench.]',
      },
    ],
    statutoryQuotePlaceholder:
      '[Statutory extract – pending advocate verification. Relevant text of Section 96 and Section 101 of the Insolvency and Bankruptcy Code, 2016 to be reproduced verbatim upon partner review.]',
    statutoryReferences: [
      'Insolvency and Bankruptcy Code, 2016 — Part III, Chapter III (Sections 94–101)',
      'Insolvency and Bankruptcy (Application to Adjudicating Authority for Insolvency Resolution Process for Personal Guarantors to Corporate Debtors) Rules, 2019',
      'Transfer of Property Act, 1882 — Section 53 (Fraudulent Transfers) [Reference pending verification]',
    ],
  },
  {
    slug: 'board-deadlocks-pendency-share-transfer-requests-companies-act',
    title: 'Board Deadlocks and Pendency of Share Transfer Requests Under the Companies Act, 2013',
    date: 'November 2026',
    forum: 'National Company Law Tribunal, Chennai Bench',
    topic: 'Company Law',
    abstractPlaceholder:
      '[Editorial abstract – pending advocate verification. Academic reference on statutory timelines for registration of share transfers, refusal notices, and remedies in circumstances of board deadlock.]',
    sections: [
      {
        heading: 'I. Statutory Timelines Under Section 56 and Section 58',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Examination of the obligation of a company to register or refuse an instrument of transfer within the prescribed period under the Companies Act, 2013.]',
      },
      {
        heading: 'II. Quorum Failure and Operational Paralysis in Closely Held Companies',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Analysis of how equal shareholding or board deadlocks affect the consideration of share transfer instruments and rectification petitions.]',
      },
      {
        heading: 'III. Scope of Appellate and Rectification Remedies',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Discussion of petitions under Sections 58, 59, and 241–242 of the Companies Act, 2013 before the National Company Law Tribunal.]',
      },
    ],
    statutoryQuotePlaceholder:
      '[Statutory extract – pending advocate verification. Relevant text of Sections 56, 58, and 59 of the Companies Act, 2013 to be reproduced verbatim upon partner review.]',
    statutoryReferences: [
      'Companies Act, 2013 — Sections 56, 58, 59, 241, and 242',
      'Companies (Share Capital and Debentures) Rules, 2014 — Rule 11',
      'National Company Law Tribunal Rules, 2016 [Reference pending verification]',
    ],
  },
  {
    slug: 'pre-suit-mediation-mandate-section-12a-commercial-courts-act',
    title: 'Pre-Suit Mediation Mandate Under Section 12A of the Commercial Courts Act, 2015',
    date: 'October 2026',
    forum: 'High Court of Judicature at Madras (Original Side)',
    topic: 'Commercial Litigation',
    abstractPlaceholder:
      '[Editorial abstract – pending advocate verification. Academic note examining the mandatory character of pre-institution mediation and the threshold test for urgent interim relief in commercial suits.]',
    sections: [
      {
        heading: 'I. Legislative Purpose of Section 12A',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Overview of the statutory requirement of exhausting the remedy of pre-institution mediation prior to instituting a commercial suit that does not contemplate urgent interim relief.]',
      },
      {
        heading: 'II. Assessing Urgent Interim Relief in Original Side Pleadings',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Discussion of pleading standards and judicial scrutiny applied when determining whether urgent interim relief is genuinely contemplated on the face of the plaint.]',
      },
      {
        heading: 'III. Consequences of Non-Compliance',
        bodyPlaceholder:
          '[Article body – pending advocate verification. Procedural examination of rejection of plaints under Order VII Rule 11 of the Code of Civil Procedure, 1908 where statutory mediation is bypassed.]',
      },
    ],
    statutoryQuotePlaceholder:
      '[Statutory extract – pending advocate verification. Relevant text of Section 12A of the Commercial Courts Act, 2015 to be reproduced verbatim upon partner review.]',
    statutoryReferences: [
      'Commercial Courts Act, 2015 — Section 12A',
      'Commercial Courts (Pre-Institution Mediation and Settlement) Rules, 2018',
      'Code of Civil Procedure, 1908 — Order VII Rule 11 & Order XXXIX',
    ],
  },
];

export const ARCHITECTURAL_IMAGES = {
  madrasHighCourt: {
    src: '/src/assets/images/madras_courthouse_hero_1796486695751.jpg',
    alt: 'Monochrome architectural view of the Indo-Saracenic domes and colonnaded facade of the High Court of Judicature at Madras, Chennai',
    caption: 'High Court of Judicature at Madras — Architectural Study, Chennai',
  },
  courthouseColonnade: {
    src: '/src/assets/images/courthouse_colonnade_1796486696084.jpg',
    alt: 'Desaturated architectural study of vaulted sandstone courthouse colonnades and arched windows',
    caption: 'Classical Courthouse Colonnade — Monochrome Architectural Reference',
  },
  stoneArches: {
    src: '/src/assets/images/chambers_stone_arch_1796486696763.jpg',
    alt: 'Monochrome architectural detail of fluted sandstone pillars and classical courtyard archways',
    caption: 'Courthouse Stonework & Columns — Archival Detail',
  },
};
