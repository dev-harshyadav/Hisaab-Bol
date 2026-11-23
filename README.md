# Hisaab Bol (हिसाब बोल)

> **"If it was agreed, it should be remembered."**  
> *Voice-First Shared Work Agreements for India's Independent Service Workers*

**Hisaab Bol** is a mobile-first web application prototype designed primarily for independent residential electricians in Delhi-NCR (and other skilled trade professionals like carpenters, plumbers, and painters) and their residential customers. It replaces informal verbal promises with immutable, mutually confirmed voice records of work agreements, labour pricing, materials arrangements, deadlines, change requests, and payments.

---

## 🌟 Key Capabilities & Features

### 1. Natural Voice-First Interaction (Hindi, Hinglish, Indian English)
- **Zero Language Selection Barrier**: Accepts natural mixed-language sentences like:
  > *"Sharma ji ke ghar aath lights aur teen fans lagane hain. Labour dhai hazaar. Material alag. Sunday tak. Paanch sau advance mila."*
- **Explicit Recording Activation**: Never records without explicit user tap. Shows listening animation, duration timer, stop/retry controls, and live speech-to-text transcript.
- **Microphone & Demo Scenarios**: Operational with real Web Speech API (`hi-IN` / `en-IN`) and honest 1-click **Sample Voice Scenarios** so judges can explore every nuance on any browser without microphone permissions.
- **Text-Input Fallback**: Direct fallback anytime ambient noise makes speaking impractical.

### 2. Conversational Field Extraction & Ambiguity Handling
- **Structured Term Extraction**:
  - Customer name: `Sharma ji`
  - Work: 8 lights, 3 fans (or 4 fans)
  - Labour charges: ₹2,500
  - Material condition: Charged separately (`charged_separately`), unmixed with labour
  - Advance payment: ₹500
  - Remaining labour balance: ₹2,000
  - Completion deadline: Exact calendar date resolved using **Asia/Kolkata** timezone (e.g. *Sunday, 29 Nov 2026*).
- **Targeted Clarification Prompts**:
  - Amount ambiguity: *"₹1,500 ya ₹2,500?"*
  - Material ambiguity: *"Material included hai ya alag?"*
  - Date ambiguity: *"Sunday se aapka matlab 29 November hai?"*

### 3. Voice-Based Correction (Single-Field Targeted Updates)
- Electrician speaks: *"Nahi, teen nahi chaar fans."*
- Updates **only the fans quantity from 3 to 4** while preserving all unrelated terms (lights remain 8, labour remains ₹2,500, advance remains ₹500, deadline remains Sunday).
- Highlights the corrected field with visual badges, adds a diff note in history, and re-reads the updated agreement aloud for explicit re-confirmation.

### 4. Spoken Read-Back (Text-to-Speech)
- Reads the agreement aloud in natural Hinglish via the browser's speech synthesis with live waveform animation:
  > *"Aath lights aur teen fans lagane hain. Labour ₹2,500 hai, material alag hai. ₹500 advance mila hai, labour ke ₹2,000 baaki hain. Kaam 29 November tak complete karna hai. Kya yeh sahi hai?"*

### 5. Mutual Confirmation Architecture ("Both Confirmed")
- Worker must explicitly tap **"Sahi Hai (Confirm)"** to finalize the worker-side agreement.
- Status shifts to **"Awaiting Customer Confirmation"** and creates a shareable link.
- Customer opens the link on mobile with zero app installation required.
- Status transitions to **"Both Confirmed"** only after both parties separately confirm the same agreement version.
- Any subsequent change forces re-confirmation.

### 6. Additional Work & Change Management (Stage-by-Stage Tracking)
- Electrician proposes additional work:
  > *"Do extra sockets lagane hain, chaar sau labour extra."*
- **Crucial Rule**: The proposed ₹400 does **not** modify confirmed totals or balance before customer approval.
  - **Stage 1 (Original agreement)**: Labour ₹2,500 | Payments ₹500 | Balance ₹2,000
  - **Stage 2 (Extra work pending)**: Labour ₹2,500 (+₹400 pending) | Payments ₹500 | Balance ₹2,000
  - **Stage 3 (Extra work approved)**: Labour ₹2,900 | Payments ₹500 | Balance ₹2,400
  - **Stage 4 (Additional ₹1,000 payment)**: Labour ₹2,900 | Payments ₹1,500 | **Final Balance ₹1,400**

### 7. Voice Payment Recording with Confirmation
- Electrician speaks: *"Ek hazaar aur mile."*
- Read-back confirmation: *"₹1,000 payment record karna hai. Sahi hai?"*
- Requires explicit confirmation before updating records.

### 8. Voice Memory & Retrieval (Q&A)
- Natural questions answered verbally and in text with supporting timeline links:
  - *"Kitna baaki hai?"* → *"₹1,400 labour balance baaki hai."*
  - *"Kya tay hua tha?"* / *"Sharma ji ka original agreement kya tha?"*
  - *"Kitna extra kaam hua?"*
  - *"Material ka paisa included tha?"*
  - *"Customer ne extra sockets approve kiye the?"*

### 9. 8-Step Interactive Guided Demo for Judges
Click the prominent **"Play Demo"** button in the header to step through the entire story:
1. **Voice Agreement** (Create Sharma ji agreement)
2. **Voice Correction** (*"Nahi, teen nahi chaar fans"*)
3. **Worker Confirmation** (Status: Awaiting Customer Confirmation)
4. **Customer Confirmation** (Customer reviews & confirms → *Both Confirmed*)
5. **Additional Work** (Propose 2 extra sockets, +₹400 pending)
6. **Customer Approval** (Customer approves → Confirmed labour becomes ₹2,900)
7. **Record Payment** (*"Ek hazaar aur mile"* → Balance becomes ₹1,400)
8. **Balance Retrieval** (*"Kitna baaki hai?"* → Confirmed ₹1,400 with timeline proof)

---

## 🛠️ Technology Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, Canvas Confetti
- **Audio & Voice**: Web Speech API (SpeechRecognition + SpeechSynthesis) + Web Audio API synthesized chimes & tones
- **Build Tool**: Vite 6
- **Persistence**: LocalStorage with automatic hydration, offline draft preservation, and state machine versioning
- **Calculation Engine**: Integer paise accounting preventing floating-point discrepancies

---

## 🚀 Running the Application
The development server is running locally:
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

