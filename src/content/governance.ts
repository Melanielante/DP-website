// Governance, leadership and accountability.
// Source: Strategic Plan Chapters 5, 8.10, 9 and Annex 2.
// Wording describes commitments being put in place — the plan states no policies were adopted yet
// at the time of writing, so nothing here claims a policy already exists.

export type BoardMember = {
  name: string;
  role: string;
  note?: string;
  /**
   * Portrait photo path under /public, e.g. "/images/board/peter-aluoch.jpg".
   * Square images work best (at least 400×400). Initials are shown until a photo is added.
   */
  photo?: string;
};

export const board: BoardMember[] = [
  {
    name: "Dr. Peter Ouma Okoth Aluoch",
    role: "Chair",
    note: "Serving as Acting Executive Director during the transition",
    photo: "/images/board/peter-aluoch.webp",
  },
  { name: "Roseline Akoth Oluoch", role: "Secretary", photo: "/images/board/roseline-oluoch.webp" },
  {
    name: "Nancy Akoth Odhiambo",
    role: "Treasurer",
    note: "Leads Board oversight of finance, audit and risk",
    photo: "/images/board/nancy-odhiambo.webp",
  },
  { name: "Maxwell Opiyo Aondo", role: "Member", photo: "/images/board/maxwell-aondo.webp" },
  { name: "Melanie Akinyi", role: "Member", photo: "/images/board/melanie-akinyi.webp" },
];

export const boardIntro =
  "Desert Pasture is governed by a five-member Board of Directors that provides strategic leadership, oversight and accountability. Three of its five members are women.";

/** Transparency about the interim leadership arrangement (5.5.1). */
export const interimArrangement = {
  title: "Interim leadership",
  text: "During our transition, the Board Chair is serving as Acting Executive Director. Because this combines governance and management roles, the Board has proposed safeguards for the duration of the arrangement, and plans to recruit a substantive Executive Director as funding allows, with a target of 2028.",
  safeguards: [
    "The arrangement is time-bound and reviewed at every ordinary Board meeting",
    "The Acting Executive Director steps aside when the Board discusses that role's performance or remuneration",
    "The Treasurer oversees financial approvals, with dual signatories on all bank accounts",
    "All conflicts of interest are declared and recorded in Board minutes",
  ],
};

export const boardCommittees: { title: string; text: string }[] = [
  {
    title: "Finance, Audit & Risk",
    text: "Financial reporting, internal controls, audit findings and organisational risk.",
  },
  {
    title: "Programmes, Strategy & Impact",
    text: "Progress on the Strategic Plan, programme quality and development results.",
  },
  {
    title: "Governance, HR & Safeguarding",
    text: "Board effectiveness, people policies, safeguarding and ethical leadership.",
  },
];

/** How the organisation is structured (Figure 3). */
export const functions = [
  "Programmes & Technical Delivery",
  "Finance & Administration",
  "Partnerships, Resource Mobilisation & Communications",
  "Monitoring, Evaluation, Accountability & Learning",
  "Human Resources & Organisational Development",
  "Governance, Compliance & Safeguarding",
];

/** Accountability commitments (5.7–5.9, 8.10, 9.8–9.9). */
export const accountabilityCommitments: { title: string; text: string }[] = [
  {
    title: "Financial integrity",
    text: "Separation of financial duties, dual signatories, annual budgets approved by the Board and independent annual audits.",
  },
  {
    title: "Safeguarding",
    text: "Protecting children, young people and vulnerable adults, preventing sexual exploitation, abuse and harassment, and safe recruitment.",
  },
  {
    title: "Listening to communities",
    text: "Accessible, confidential ways for participants, partners and the public to give feedback and raise concerns.",
  },
  {
    title: "Measuring results honestly",
    text: "Baselines, monitoring, a mid-term review in 2029 and an end-of-plan evaluation in 2031.",
  },
  {
    title: "Data protection",
    text: "Personal information, photos and stories are used only with informed consent.",
  },
  {
    title: "Transparent reporting",
    text: "Timely financial and narrative reporting to partners, regulators and communities.",
  },
];

/** What happens when someone raises a concern (8.10.3). */
export const complaintsProcess = [
  "We receive and record your concern safely",
  "We assess its urgency and any risk to people",
  "It goes to the right officer, or to the specialised safeguarding process",
  "It is reviewed or investigated fairly and confidentially",
  "We tell you the outcome, where appropriate",
  "We record any corrective action and learn from it",
];

export const complaintsAssurances = [
  "Confidential: we protect your identity as far as possible",
  "No retaliation against anyone raising a concern in good faith",
  "Safeguarding, abuse, fraud and serious misconduct are handled through specialised procedures, never as routine feedback",
  "Open to everyone: participants, community members, staff, volunteers and partners",
];
