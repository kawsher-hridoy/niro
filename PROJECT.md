# Niro · Product specification

> Patient-owned medical record + AI document analysis + on-demand doctor verification,
> built for healthcare in Bangladesh, both online and in clinics.
>
> This specification includes proposed features. See the [current product tour](README.md#product-tour) and [development boundaries](docs/mocks.md) for what runs today.

---

## 0. Name — **Niro** (locked)

Short, Bangla-rooted (from *Nirog* / নীরোগ — "disease-free"), 2 syllables,
brandable, pronounces cleanly in both Bangla and English. No existing BD
health-brand collision.

Suggested tagline: *"আপনার স্বাস্থ্য, আপন হাতে।"* (Your health, in your own hands.)

---

## 1. Product goal

Patients should be able to read a report in Bangla, compare it with earlier results, and decide when to share that history with a doctor.

---

## 2. The Problem (why this exists)

Every Bangladeshi has lived these pain points:

1. **Illegible prescriptions.** Handwritten chits, English jargon, Latin abbreviations.
   Patients literally cannot read what they were told to take.
2. **Incomprehensible lab reports.** Numbers and reference ranges with no explanation.
   Patients Google → panic → either over-treat or ignore.
3. **No second opinion.** A real second opinion costs **Tk 800–2000** + travel + half a
   day. So most people just trust the first doctor or take advice from a relative.
4. **No portable history.** Patients carry plastic bags of crumpled old reports to
   every visit. Half get lost. The doctor has to start from zero each time.
5. **Doctor discovery is broken.** Word of mouth, Facebook ads, or roadside boards.
   No reliable way to find a specialist who is actually good.
6. **Doctors waste consultation time on history-taking.** 10 of 15 minutes spent
   asking "what medicines are you on?" instead of actually treating.

Niro brings the original reports, explanations, and doctor reviews into a single patient record.

---

## 3. Target Users

| User | Who they are | What they get |
|---|---|---|
| **Primary patient** | Bangladeshi adult, smartphone owner, visits multiple doctors | Document analysis, lifelong profile, affordable second opinion |
| **Caregiver** | Adult child managing elderly parent's health | Manages parent's profile, receives reminders, coordinates doctors |
| **Verified doctor (online)** | BMDC-registered, wants extra income from async reviews | Paid review queue, AI-prepared case summaries → 5-min reviews |
| **Verified doctor (offline chamber)** | BMDC-registered, runs a chamber | Free access to patient profile during visit → 5 min saved per patient |
| **Rural health worker** | Community health worker, basic Android | Can analyze docs on behalf of illiterate patients |

---

## 4. Core Features

### Feature 1 — AI Document Analyzer
- Patient uploads photo / PDF of prescription, lab report, discharge summary.
- AI (multimodal LLM) extracts structured data: medications + dosage + duration,
  lab values + reference ranges, diagnoses, follow-up instructions.
- Returns plain-Bangla explanation, red-flag highlights, and follow-up questions
  the patient should ask the doctor.
- Cross-checks against the **DGDA drug formulary** for interactions, allergies,
  and dose ranges.
- Every claim cites a source (drug formulary entry, WHO STG, lab reference).
- Confidence score per item; if confidence drops below threshold, auto-suggests
  human verification.

### Feature 2 — Patient Medical Profile (Longitudinal Record)
- Every analyzed document is saved to the patient's profile, timestamped, tagged.
- Timeline view: prescriptions, reports, AI overviews, doctor reviews, all
  chronologically.
- AI uses the **full history** when analyzing new documents:
  *"You were on Metformin since January. This new prescription adds Glipizide —
  here's what the combination does."*
- Patient owns the data. Export as PDF anytime. Delete anytime (DPA 2023 right).

### Feature 3 — On-Demand Doctor Verification (Paid Review)
- Patient requests a real doctor to verify the AI's read + the original document.
- **Tiered pricing by experience:**

  | Tier | Doctor | Indicative price |
  |---|---|---|
  | Tier 1 | MBBS, junior | Tk 200 |
  | Tier 2 | MBBS + specialty (FCPS/MD) | Tk 400 |
  | Tier 3 | Senior consultant | Tk 800 |

- The AI prepares a **one-page case summary** for the doctor: chief complaint,
  current medications, AI-flagged concerns, specific questions for review.
- Doctor reviews in 5 minutes instead of 30. That is **why** the consult can be
  cheap — this is the actual innovation.
- SLA: response within 2 hours (Tier 1) / 24 hours (Tier 3).

### Feature 4 — Profile Sharing (Online + Offline Chamber)

#### Online flow (async)
- When patient requests verification, doctor receives access to:
  - The specific document + AI overview
  - (Optional, patient-controlled) full medical history, time-bound

#### Offline chamber flow — *the differentiator*
- Patient walks into any verified doctor's chamber.
- Doctor's tablet shows a QR code → patient scans in the app.
- Patient picks: *"Share full history, expires when I leave chamber."*
- Doctor's screen loads: **AI summary on top, full timeline below, tap any item
  to see the original image.**
- Doctor writes new prescription → auto-saves to patient's profile.
- Session auto-revokes after 2 hours or when patient leaves the GPS radius.

#### Fallback for non-platform doctors
- Patient can **export the AI summary as a one-page PDF** and hand it to any
  doctor (online or offline). This is also the platform's growth vector: paper
  hits the doctor's desk → doctor sees the value → doctor joins.

### Feature 5 — Verified Doctor Directory + Reviews
- Search by specialty (eye, diabetes, cardiology, etc.), area, language, fee.
- Doctor profile shows: BMDC number (verified), qualifications, chambers, fee,
  reviews from real patients.
- **Only reviews from verified consults are accepted** — either a paid async
  review through the app, or a chamber visit where profile was shared.
- Anti-fraud: review weighted by recency, hidden under N reviews, doctor can
  reply to reviews publicly.

### Feature 6 — Granular Consent + Audit Log
- Patient consent UI when sharing:
  ```
  [ ] Just this document
  [ ] This + last 3 months
  [ ] Full history
  Access expires in: [24h ▼]
  [ ] Notify me every time the doctor opens my profile
  ```
- **Access log** visible to patient: *"Dr. Karim viewed your profile 3 times on
  14 June, last at 2:34 PM at [chamber address]."*
- One-tap revoke. Auto-expire by default.
- Every doctor view is watermarked on-screen (doctor name + timestamp) and logged.

---

## 5. Why People Will Use It (Real Benefits)

| User want | Today | With Niro |
|---|---|---|
| Understand prescription | Ask relative, hope they're right | Bangla explanation in 10 seconds |
| Understand lab report | Google + anxiety | Plain Bangla + red flags + questions for doctor |
| Cheap second opinion | Travel + Tk 1500 | Tk 200 async review, same day |
| Never lose a report | Plastic bag, lost half | Lifetime profile, searchable |
| Find a specialist | Facebook ads | Verified doctors, real reviews |
| Doctor knows my history | Repeat it 50 times | Doctor sees it in 30 seconds |
| Privacy | Hand papers around | Granular consent + audit log + auto-expire |

The pain-to-price ratio is excellent. People will pay Tk 50/month for this.

---

## 6. Differentiation — Bangladesh Landscape

| Player | What they do | What they don't |
|---|---|---|
| **Praava Health** | Telemedicine + clinics + own EMR | Only inside Praava's network, no AI document analysis |
| **Daktarbhai** | Doctor consult + directory | No AI, no document parsing, unreliable reviews |
| **Tonic (Grameenphone)** | Phone telemedicine | No documents, no profile, no offline angle |
| **Arogga / MedEasy** | Prescription upload → pharmacy delivery | Just for ordering, no explanation, no second opinion |
| **Maya** | Bangla health chatbot (women's health) | Mostly inactive, no doctor verification |

**Nobody combines:** AI document analysis + portable patient-owned profile +
human verification + offline chamber integration + verified reviews. The white
space is real.

The deepest moat is the **patient profile**: once the patient has 2 years of
history in your app, they will not switch. That's the lock-in.

---

## 7. Business Model

- **Patient subscription:** Tk 50/month (or Tk 500/year). Unlimited AI analysis,
  unlimited profile storage, unlimited offline shares, N free async reviews.
- **Doctor onboarding (read access at chamber):** Free. Massive incentive — saves
  doctors 5 min per patient. This is how you fill the directory fast.
- **Doctor write access (add prescription to profile):** Free for verified BMDC
  doctors. Encourages continuous data capture.
- **Async verification:** Tk 200 / 400 / 800 per review. Platform takes ~30%.
- **Pharmacy partnership (future):** affiliate commission when patient orders
  meds from a partner pharmacy (Arogga, MedEasy) directly from the prescription.
- **Insurance partnership (future):** insurers pay for premium subscriptions for
  policyholders.

Playbook is WhatsApp's: be indispensable utility first, monetize at the edges.

---

## 8. Privacy, Ethics, Regulatory

### Privacy
- Encryption at rest (per-patient key).
- TLS everywhere.
- Patient owns and can delete all data (DPA 2023 compliance).
- Granular, time-bound consent for every share.
- Audit log of every access, visible to patient.

### Doctor verification
- BMDC registration number required at onboarding.
- Cross-checked against BMDC public registry.
- Account bound to a single device with biometric login (no shared compounder
  access).

### AI safety
- AI **never gives final medication advice** — it only *explains* what was
  prescribed and *flags concerns*.
- Confidence score on every claim.
- Auto-suggest human verification when confidence is low.
- Every AI decision logged: model version + prompt + output + timestamp.
- Bold disclaimer on every screen: *"This is not a substitute for medical advice.
  Confirm with a doctor."*

### Liability
- Doctor reviews are the doctor's professional opinion, not the platform's.
- Audit log protects everyone: doctor can prove what they saw; patient can prove
  what they shared.
- Before a clinical launch: consult a lawyer on BMDC telemedicine rules,
  consider professional indemnity insurance for reviewing doctors.

---

## 9. Recognition

Niro earned **1st Runner-Up** in the Project Showcasing Competition at the IEEE International Congress on AI & Digital Health Innovations (ICADHI 2026) in Dhaka, Bangladesh. [Kawsher Hridoy](https://github.com/kawsher-hridoy) designed and built the software.

---

## 10. Current implementation

The [web app](niro/frontend/) uses Next.js 16, React 19, and Tailwind CSS 4. The [FastAPI backend](niro/backend/) uses synchronous SQLAlchemy sessions with PostgreSQL 16. Original files are stored locally. The AI provider supports Azure OpenAI for live analysis and local fixtures for the [sample tour](docs/demo/local-tour.md).

---

## 11. Risks & Mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| AI misreads dosage | High | Confidence score, structured output, RAG against formulary, never give final advice |
| Privacy breach | High | Encryption at rest, per-patient keys, audit log, time-bound consent |
| BMDC / regulatory pushback | Medium | All reviewers are BMDC-verified, AI never replaces a doctor, audit log for every decision |
| Doctor account abuse (compounder logs in) | Medium | Device binding + biometric, watermark every view |
| Review fraud | Medium | Verified-consult-only reviews, weight by recency, hide under N reviews |
| Empty marketplace at launch | Medium | Free doctor onboarding, PDF fallback grows organically |
| Low digital literacy | Medium | Voice-first onboarding, Bangla default, caregiver mode |

---

## 12. Engineering decisions and next steps

- [Architecture overview](docs/architecture/overview.md) covers the document pipeline, analysis providers, and consent checks.
- [Engineering decisions](docs/decisions.md) explains the choices behind report classification, metric normalization, and chat.
- [Open questions](docs/open-questions.md) tracks outstanding clinical, licensing, and infrastructure work.
- [Developer setup](docs/dev-setup.md) and [testing](docs/testing.md) describe how to run and verify the implementation.
