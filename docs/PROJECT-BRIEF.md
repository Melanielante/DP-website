# Desert Pasture Website: Project Brief

Source: `Desert Pasture Strategic Plan WEBSITE.pdf` (Strategic Plan 2027–2031, 194 pages, Dec 2026).
Stack: Next.js (App Router) + TypeScript (TSX) + Tailwind CSS.

---

## 1. Brand

### Colours (sampled from the logo, cover and figures in the PDF)

| Token            | Hex       | Where it's used in the PDF                                  |
|------------------|-----------|-------------------------------------------------------------|
| `teal-deep`      | `#056060` | Logo arch & wordmark, headings, primary boxes (Vision, Themes 1 & 3) |
| `orange`         | `#E97132` | Logo bands & tagline, accent boxes (Mission, Theme 2, Core Values) |
| `teal-bright`    | `#009193` | Cover diagonal panel                                        |
| `navy`           | `#172C51` | Cover line / small text                                     |
| `teal-tint`      | `#E3F0F0` | Light fill inside teal boxes (approx. from figures)          |
| `orange-tint`    | `#FBEADE` | Light fill inside orange boxes                              |
| `teal-muted`     | `#72A5A5` | Secondary teal (muted lines, tints)                         |
| `ink`            | `#1F2A2E` | Body text (near-black)                                      |
| `grey-line`      | `#6B7B7B` | Connector lines in diagrams                                 |

Pattern: deep teal and orange **alternate** (teal / orange / teal). Solid boxes take white text; tinted boxes have a 2px coloured border and dark text. Corners are generously rounded.

### Typography
- The PDF body and headings use **Aptos Display** (a Microsoft font that isn't licensed for free web use).
- The figures use **Lato**, which is a free Google Font. **Use Lato for the website**, via `next/font/google`.
- The logo wordmark is a classical serif (Trajan-style). Keep it as the logo image; don't recreate it in CSS.

### Logo
- Teal arch over two orange swooshes, with the wordmark "DESERT PASTURE" and the italic orange tagline.
- The only copy is a 412×234 PNG with transparency, extracted from the PDF cover. **We need an SVG or high-res version from the client.**

### Tagline
**Empowering Communities. Transforming Lives.**

### Photography (3 images in the PDF)
1. Fish-cage aquaculture on a lake (Sustainable Food Systems)
2. Community clean-up crew in hi-vis vests (Climate Action / waste)
3. Girls' football on a red-dirt pitch (Sports & Talent)

⚠ Usage rights and consent for these images are unconfirmed. The plan (13.3.6, 13.11) requires informed consent for identifiable images.

---

## 2. Organisation facts

- **Name:** Desert Pasture
- **Type:** National NGO operating countrywide in Kenya under the Public Benefit Organisations (PBO) Act, 2013. Registration is "nearing completion".
- **Origin:** Born out of Desert Pasture Gospel Church; now separated and independent. Keeps its Christian heritage and values, but **services are open to all regardless of religion**. This must be stated clearly in site copy (13.3.3).
- **Reach:** National mandate across all **47 counties**, with phased expansion.
- **Track record:** Before registration, the team ran **Women in Business** and **Youth4Youths** in several counties.
- **Vision:** Thriving, empowered and resilient communities living in harmony with their environment.
- **Mission:** To empower communities through sustainable livelihoods, environmental stewardship, skills development and inclusive partnerships that advance economic prosperity and social transformation.
  - ⚠ The body text says "is skilling development" (a typo). Figure 1 says "skills development"; use that.

### Seven core values
1. Christian Compassion
2. Integrity and Accountability
3. Human Dignity, Equality and Inclusion
4. Environmental Stewardship and Sustainability
5. Empowerment and Self-Reliance
6. Partnership and Collaboration
7. Excellence, Innovation and Learning

### Development philosophy (8 principles)
Community-led & participatory · Economic empowerment & market-oriented · Environmental sustainability & climate resilience · Inclusion, equity & social justice · Skills development & opportunity creation · Partnership & systems strengthening · Evidence-based & adaptive learning · Sustainability & community ownership

### Who they serve
Smallholder farming households · Fishing & aquaculture communities · Women & women-led enterprises · Young people · Persons with disabilities · Environmentally vulnerable communities · CBOs & local institutions · Marginalised households

### Unique value proposition (2.8)
Integrated economic, environmental and social development · Focus on livelihoods and economic outcomes · Environmental stewardship linked to income · Innovative youth pathways (sports → skills → apprenticeship) · Inclusive, community-centred · Partnership-driven national reach · Strong governance & accountability

---

## 3. Programmes (3 themes, 12 components, 6 objectives)

### Theme 1: Sustainable Food Systems (SO1)
Components: Smallholder Agriculture & Agribusiness · Fisheries & Aquaculture · Value Addition & Market Access · Food Security & Nutrition
Outcomes: higher productivity, higher income from farming and fishing, better market access, fewer post-harvest losses, better nutrition.
Context stats (cite sources if used): fish production 168,424 t worth KSh 39.6 bn (2024); about 1.2 million people supported by fisheries; cage culture is 76.4% of aquaculture output.

### Theme 2: Climate Action & Environmental Stewardship (SO2)
Components: Environmental Restoration & Agroforestry · Climate Resilience & NRM · Community Waste Management & Circular Economy · Green Enterprise & Environmental Livelihoods
Context: Kenya average temperature +0.88 °C since 1960 (KMD 2025).

### Theme 3: Social Action & Skills Development (SO3 + SO4)
Components: **Women in Business** & Inclusive Enterprise · Youth Skills & Employability · **Sports, Talent & Apprenticeship Pathways** · **Youth4Youths**, Peacebuilding & Social Cohesion
Flagship platforms (13.7.4): Women in Business, Youth4Youths and Sports/Talent should each be presented as an identifiable platform.
Context: 87.2% of recorded employment is informal (KNBS 2026).

### Enablers
- SO5: Strong governance, institutional capacity & sustainability
- SO6: Strategic partnerships, resource mobilisation & national reach

### Cross-cutting priorities
Gender equality · Disability inclusion · Youth participation · Climate & environment · Peacebuilding · Safeguarding & do no harm · Christian heritage with inclusive service

### SDGs
1, 2, 4, 5, 6, 8, 10, 11, 12, 13, 14, 15, 16, 17 (mapping by theme in Table 5).

### Theory of Change (Figure 2)
Inputs → Interventions → Outputs → Outcomes → Impact.
"IF communities gain knowledge, skills, resources, markets and strong institutions → THEN incomes, resilience and inclusion are improving."

---

## 4. Roadmap 2027–2031

| Year | Phase |
|------|-------|
| 2027 | Institutional foundation & strategic positioning |
| 2028 | Programme development & partnership expansion (substantive ED recruited) |
| 2029 | Consolidation & mid-term review |
| 2030 | Scaling effective models & sustainability |
| 2031 | Results assessment & next plan (2032–2036) |

Indicative budget split: Food Systems 25–35% · Social Action 20–30% · Climate 15–25% · Institutional 10–15% · Shared support 5–10% · Reserves 0–5%.

---

## 5. Governance

**Board of Directors (5 members; 3 are women)**
| Name | Role |
|------|------|
| Dr. Peter Ouma Okoth Aluoch | Chair & Acting Executive Director |
| Roseline Akoth Oluoch | Secretary |
| Nancy Akoth Odhiambo | Treasurer |
| Joseph Ochola | Member |
| Jane Muthoni Nginyo | Member |

- The Chair's message (p. ix) can be used on the About page.
- Org structure (Figure 3): Board → committees (Finance, Audit & Risk; Programmes, Strategy & Impact; Governance, HR & Safeguarding) → ED → 6 functions → county/field teams.
- No policies have been adopted yet; 32 are planned (Annex 1). The safeguarding, complaints and whistleblowing policies are due Q1–Q2 2027.

---

## 6. What the plan says the website must do

- **Official website** with up-to-date content (7.9, 13.6.1)
- **Social:** Facebook, LinkedIn, Instagram
- **Email newsletter** signup
- **Publications:** organisational profile, Strategic Plan summary, annual reports, programme briefs, success stories, policy briefs
- **Stories:** community stories, photos and short videos, all with consent
- **Partnership:** routes for government, donors, private sector, foundations, academia and CSOs; in-kind contributions; volunteers and interns; individual donations
- **Feedback & complaints:** an accessible, confidential electronic reporting channel, plus a separate safeguarding/whistleblowing route (8.10.2)
- **Tone:** accurate, no exaggerated claims (13.3.1); show people as active agents, not passive recipients (13.11); mention Christian heritage alongside non-discrimination
- **Accessibility:** must work for persons with disabilities and low-bandwidth users (WCAG AA)

---

## 7. Missing from the PDF (needed from the client)

- [ ] Logo as SVG or high-res PNG (and a favicon)
- [ ] Contact details: email, phone, physical/postal address, office location
- [ ] Social media URLs
- [ ] Domain name and hosting preference
- [ ] Photos, with confirmed rights and consent (including for the 3 photos in the PDF)
- [ ] Donations: yes or no for v1? If yes, which method (M-Pesa paybill, bank, card)?
- [ ] Where contact, complaint and newsletter form submissions should go
- [ ] Whether the full Strategic Plan PDF should be publicly downloadable, or only a summary
- [ ] Board photos and short bios (optional)
