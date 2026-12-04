// Demo corpus and sample analyses. Quoted text is only included where the wording is
// reproduced from the source; anything else is marked as not found / unverified.
export type Status = "Compliant" | "Potential Conflict" | "Unverified" | "Review Required";
export type ConflictNature = "Direct conflict" | "Conditional tension" | "No conflict" | "Unverified";

export const NOT_FOUND = "Source not found – verification required.";
export const DISCLAIMER =
  "LexForge provides compliance-engineering drafts for informational and technical planning purposes only. It does not provide formal legal advice or replace qualified legal counsel.";

export interface Provision {
  id: string;
  jurisdiction: string;
  instrument: string;
  section: string;
  topic: string;
  text: string | null; // null = not retrieved
  source: string;
  verified: boolean;
}

export const provisions: Provision[] = [
  {
    id: "EU-GDPR-44",
    jurisdiction: "European Union",
    instrument: "Regulation (EU) 2016/679 (GDPR)",
    section: "Article 44",
    topic: "General principle for transfers",
    text: "Any transfer of personal data which are undergoing processing or are intended for processing after transfer to a third country or to an international organisation shall take place only if, subject to the other provisions of this Regulation, the conditions laid down in this Chapter are complied with by the controller and processor, including for onward transfers of personal data from the third country or an international organisation to another third country or to another international organisation.",
    source: "Official Journal of the EU, L 119, 4.5.2016",
    verified: true,
  },
  {
    id: "EU-GDPR-17",
    jurisdiction: "European Union",
    instrument: "Regulation (EU) 2016/679 (GDPR)",
    section: "Article 17(1)",
    topic: "Right to erasure",
    text: "The data subject shall have the right to obtain from the controller the erasure of personal data concerning him or her without undue delay and the controller shall have the obligation to erase personal data without undue delay where one of the following grounds applies:",
    source: "Official Journal of the EU, L 119, 4.5.2016",
    verified: true,
  },
  {
    id: "EU-GDPR-33",
    jurisdiction: "European Union",
    instrument: "Regulation (EU) 2016/679 (GDPR)",
    section: "Article 33(1)",
    topic: "Breach notification",
    text: "In the case of a personal data breach, the controller shall without undue delay and, where feasible, not later than 72 hours after having become aware of it, notify the personal data breach to the supervisory authority competent in accordance with Article 55, unless the personal data breach is unlikely to result in a risk to the rights and freedoms of natural persons.",
    source: "Official Journal of the EU, L 119, 4.5.2016",
    verified: true,
  },
  {
    id: "US-CLOUD-2713",
    jurisdiction: "United States",
    instrument: "18 U.S.C. (Stored Communications Act, as amended by the CLOUD Act)",
    section: "§ 2713",
    topic: "Disclosure regardless of data location",
    text: "A provider of electronic communication service or remote computing service shall comply with the obligations of this chapter to preserve, backup, or disclose the contents of a wire or electronic communication and any record or other information pertaining to a customer or subscriber within such provider's possession, custody, or control, regardless of whether such communication, record, or other information is located within or outside of the United States.",
    source: "United States Code, Title 18",
    verified: true,
  },
  {
    id: "IN-DPDP-16",
    jurisdiction: "India",
    instrument: "Digital Personal Data Protection Act, 2023",
    section: "Section 16(1)",
    topic: "Transfer outside India",
    text: "The Central Government may, by notification, restrict the transfer of personal data by a Data Fiduciary for processing to such country or territory outside India as may be so notified.",
    source: "Gazette of India, Act No. 22 of 2023",
    verified: true,
  },
  {
    id: "CN-PIPL-40",
    jurisdiction: "China",
    instrument: "Personal Information Protection Law",
    section: "Article 40",
    topic: "Localisation for CIIOs",
    text: null,
    source: "Official English text not in the demo corpus",
    verified: false,
  },
];

export const getProvision = (id: string) => provisions.find((p) => p.id === id);

export interface Conflict {
  id: string;
  a: string;
  b: string;
  nature: ConflictNature;
  why: string;
  severity: "High" | "Medium" | "Low" | "—";
  resolution: string;
  status: Status;
}

export const conflicts: Conflict[] = [
  {
    id: "CF-001",
    a: "EU-GDPR-44",
    b: "US-CLOUD-2713",
    nature: "Conditional tension",
    why: "§ 2713 can require a US provider to disclose data it controls even if stored in the EU, while Article 44 permits transfers to third countries only when Chapter V conditions are met. Tension arises only if a disclosure order actually issues and no Chapter V ground applies — the texts do not conflict on their face.",
    severity: "High",
    resolution: "EU-resident storage with customer-held keys, a documented order-challenge procedure, and transfer impact assessment. AI interpretation — confirm with counsel.",
    status: "Potential Conflict",
  },
  {
    id: "CF-002",
    a: "IN-DPDP-16",
    b: "EU-GDPR-44",
    nature: "No conflict",
    why: "Section 16(1) restricts transfers only to countries the Central Government notifies; Article 44 governs transfers out of the EU. The obligations differ but can both be satisfied at once, so they are not treated as conflicting.",
    severity: "Low",
    resolution: "Monitor DPDP notifications; keep per-region routing configurable.",
    status: "Compliant",
  },
  {
    id: "CF-003",
    a: "CN-PIPL-40",
    b: "US-CLOUD-2713",
    nature: "Unverified",
    why: "Statutory text for PIPL Article 40 was not retrieved from the corpus, so no conflict assessment can be made.",
    severity: "—",
    resolution: "Upload the official text in Legal Frameworks to enable analysis.",
    status: "Unverified",
  },
  {
    id: "CF-004",
    a: "EU-GDPR-17",
    b: "US-CLOUD-2713",
    nature: "Conditional tension",
    why: "An erasure request under Article 17(1) may coincide with a preservation obligation under § 2713. Tension exists only when both apply to the same records at the same time.",
    severity: "Medium",
    resolution: "Legal-hold flags that suspend deletion only for records under a valid order, with full erasure once the hold lifts. Erasure rights are never removed.",
    status: "Review Required",
  },
];

export const jurisdictionStats = [
  { name: "EU", compliant: 82, review: 12, unverified: 6 },
  { name: "US", compliant: 71, review: 21, unverified: 8 },
  { name: "India", compliant: 77, review: 15, unverified: 8 },
  { name: "China", compliant: 40, review: 18, unverified: 42 },
  { name: "UK", compliant: 85, review: 10, unverified: 5 },
];

export const history = [
  { id: "AN-1042", product: "PayNova", feature: "Cross-border fraud analytics", jurisdictions: "EU, US, India", date: "2 Dec 2026", status: "Potential Conflict" as Status },
  { id: "AN-1041", product: "MediLink", feature: "Telehealth record sync", jurisdictions: "EU, UK", date: "29 Nov 2026", status: "Compliant" as Status },
  { id: "AN-1039", product: "ShopSphere", feature: "Global loyalty profile", jurisdictions: "US, China", date: "25 Nov 2026", status: "Unverified" as Status },
  { id: "AN-1036", product: "CloudVault", feature: "Remote audit console", jurisdictions: "EU, US", date: "20 Nov 2026", status: "Review Required" as Status },
];

export const agents = [
  { name: "Feature Analysis Agent", desc: "Understands the proposed product feature" },
  { name: "Legal Research Agent", desc: "Retrieves relevant statutory provisions" },
  { name: "Jurisdiction Mapping Agent", desc: "Maps requirements across countries" },
  { name: "Conflict Detection Agent", desc: "Identifies potentially incompatible obligations" },
  { name: "Solution Architect Agent", desc: "Suggests technical compliance solutions" },
  { name: "Validation Agent", desc: "Checks every legal claim against source text" },
];

export const solutions = [
  { title: "Regional data storage", detail: "Pin EU personal data to EU regions; India payment data to India regions.", refs: ["EU-GDPR-44"] },
  { title: "Customer-held encryption keys", detail: "Envelope encryption with keys in a regional HSM controlled by the customer.", refs: ["US-CLOUD-2713", "EU-GDPR-44"] },
  { title: "Privacy-preserving audit access", detail: "Auditors query aggregated, pseudonymised views inside the region; raw records never leave.", refs: ["EU-GDPR-44"] },
  { title: "Role-based access control", detail: "Least-privilege roles scoped by region and purpose, with just-in-time elevation.", refs: [] },
  { title: "Erasure pipeline with legal holds", detail: "Erasure requests propagate to all stores; holds apply only to records under a valid order.", refs: ["EU-GDPR-17", "US-CLOUD-2713"] },
  { title: "Breach detection & notification", detail: "Automated breach triage with a 72-hour authority notification clock.", refs: ["EU-GDPR-33"] },
  { title: "Immutable audit logs", detail: "Append-only, region-local logs of every access and cross-border request.", refs: [] },
  { title: "Data minimisation", detail: "Collect only fields required for the stated purpose; drop raw identifiers at ingestion.", refs: [] },
];
