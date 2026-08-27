/* ============================================================
   Firm configuration + content
   ------------------------------------------------------------
   EDIT THIS FILE FIRST. Everything marked TODO is a placeholder.
   Loaded before app.js as a plain script (no ES modules) so the
   site works from file://.
   ============================================================ */

window.IR_FIRM = {

  /* ---------- 1. Identity ------------------------------------ */
  identity: {
    name:        "Meridian Industrial Relations",       // TODO: your registered/trading name
    shortName:   "Meridian IR",                          // TODO
    legalName:   "Meridian IR Advisory Sdn. Bhd.",       // TODO: as per SSM
    ssmNumber:   "202501000000 (1500000-A)",             // TODO: SSM registration no.
    monogram:    "M",                                    // single letter used in the logo mark
    tagline:     "Industrial relations counsel for Malaysian employers.",
    heroLead:    "Industrial relations counsel for",
    heroEm:      "Malaysian employers.",
    positioning:
      "We advise corporate employers across Malaysia on the full industrial " +
      "relations cycle — from workplace discipline and domestic inquiry through " +
      "conciliation at JPPM to representation before the Industrial Court.",
    established: 2025                                    // TODO
  },

  /* ---------- 2. Contact ------------------------------------- */
  contact: {
    email:     "enquiries@example.com",                  // TODO
    phone:     "+60 3-0000 0000",                        // TODO
    whatsapp:  "60120000000",                            // TODO: digits only, no + or spaces
    addressLines: [
      "Level 00, Menara Placeholder",                    // TODO
      "Jalan Placeholder, 50000 Kuala Lumpur",           // TODO
      "Wilayah Persekutuan, Malaysia"
    ],
    hours:     "Monday–Friday, 9:00am–6:00pm MYT",
    linkedin:  "https://www.linkedin.com/company/example" // TODO
  },

  /* ---------- 3. Headline proof points ----------------------- */
  /* Replace with numbers you can actually stand behind.         */
  stats: [
    { value: "120+", label: "Domestic inquiries chaired or advised",   note: "TODO — verify" },
    { value: "60+",  label: "Industrial Court matters handled",        note: "TODO — verify" },
    { value: "35+",  label: "Corporate clients across 9 sectors",      note: "TODO — verify" },
    { value: "80%",  label: "Disputes resolved before award stage",    note: "TODO — verify" }
  ],

  /* ---------- 4. The value proposition ----------------------- */
  valueProps: [
    {
      icon: "shield",
      title: "Exposure reduced before it crystallises",
      body:
        "Most costly awards trace back to a procedural defect months earlier — a " +
        "show-cause letter that pre-judged the outcome, a panel that heard evidence " +
        "the employee never saw, a suspension that ran past its allowance. We work " +
        "at that stage, where the cost of getting it right is a fraction of the cost " +
        "of defending it."
    },
    {
      icon: "scale",
      title: "One team from first warning to final award",
      body:
        "The person who advises on the show-cause letter is the person who sits at " +
        "conciliation and, if it goes that far, argues the matter in the Industrial " +
        "Court. No handover, no re-briefing, no gap between the paper trail and the " +
        "case built on it."
    },
    {
      icon: "chart",
      title: "Commercial answers, not legal essays",
      body:
        "Every recommendation comes with the decision framed the way a board reads " +
        "it: what it costs, what it risks, how long it takes, and what the realistic " +
        "range of outcomes looks like. You get a position to approve, not a memo to " +
        "interpret."
    },
    {
      icon: "users",
      title: "Union relationships that survive the negotiation",
      body:
        "A collective agreement is signed every three years; the relationship is " +
        "worked every day. We negotiate hard on the terms that carry cost and " +
        "protect the working relationship that has to outlast the round."
    },
    {
      icon: "book",
      title: "Capability transferred to your HR team",
      body:
        "We would rather your line managers handle a misconduct file correctly than " +
        "call us after it goes wrong. Training, templates and a documented process " +
        "are built into the retainer, not sold as an upsell."
    },
    {
      icon: "clock",
      title: "Available at the speed incidents actually happen",
      body:
        "Retainer clients get a named adviser reachable the same working day. " +
        "Suspension decisions, walkouts and picket lines do not wait for a scheduled " +
        "call."
    }
  ],

  /* ---------- 5. Services ------------------------------------ */
  /* `detail` renders inside the modal.                          */
  /* NOTE: the copy here deliberately avoids quoting rates, dates */
  /* and section numbers, which go stale. The two exceptions are  */
  /* marked VERIFY below — check them before you publish.         */
  services: [
    {
      id: "discipline",
      number: "01",
      title: "Misconduct, Discipline & Domestic Inquiry",
      summary:
        "Investigation, show-cause, and properly constituted domestic inquiry — run so " +
        "the record holds up if it is ever tested.",
      detail: {
        intro:
          "Dismissal in Malaysia requires just cause or excuse, and the burden sits " +
          "with the employer. That burden is discharged on the paper trail you built " +
          "before the dispute existed. We build it with you.",
        includes: [
          "Investigation planning, evidence preservation and witness handling",
          "Drafting show-cause letters that put the allegation without pre-judging it",
          "Advice on suspension pending inquiry, its duration and pay treatment",
          "Constituting the domestic inquiry panel and briefing the chairperson",
          "Independent chairing or prosecuting of the inquiry where neutrality matters",
          "Findings, mitigation and proportionality of the punishment imposed",
          "Dismissal, demotion, warning or final warning letters"
        ],
        outcome:
          "A file that stands on its own: allegation, evidence, hearing, finding, " +
          "penalty — each step documented and defensible."
      }
    },
    {
      id: "dismissal",
      number: "02",
      title: "Unfair Dismissal & Section 20 Representations",
      summary:
        "Defending representations for reinstatement from the moment the Form A lands " +
        "through conciliation and beyond.",
      detail: {
        // VERIFY before publishing — describes the post-2020 referral procedure.
        intro:
          "A dismissed employee may make representations for reinstatement to the " +
          "Director General of Industrial Relations. Since the 2020 amendments to the " +
          "Industrial Relations Act 1967 came into force, unresolved matters are " +
          "referred to the Industrial Court directly — the Ministerial filter that " +
          "once screened weak claims is gone, and more matters reach a hearing.",
        includes: [
          "Immediate case assessment and realistic exposure range",
          "Preparing the employer's position for conciliation at JPPM",
          "Representation at conciliation conferences",
          "Settlement strategy, quantum modelling and drafting settlement terms",
          "Constructive dismissal claims and the repudiatory breach analysis",
          "Probationer, fixed-term and contractor-status disputes"
        ],
        outcome:
          "Most matters closed at conciliation on terms you chose, not terms awarded " +
          "to you."
      }
    },
    {
      id: "court",
      number: "03",
      title: "Industrial Court Representation",
      summary:
        "Full conduct of the matter before the Industrial Court — pleadings, bundles, " +
        "witnesses, submissions.",
      detail: {
        // VERIFY before publishing — describes how your advisers may appear.
        intro:
          "Where a matter is referred for hearing, we conduct it end to end. Our " +
          "advisers appear before the Court in the manner permitted under the " +
          "Industrial Relations Act 1967; where the matter calls for advocates and " +
          "solicitors, or moves to judicial review in the High Court, we brief and " +
          "instruct counsel and stay on the file as your industrial relations adviser.",
        includes: [
          "Statement of case / statement in reply and rejoinder",
          "Documentary bundles and agreed facts",
          "Witness selection, statements and preparation for cross-examination",
          "Conduct of the hearing and written submissions",
          "Advice on awards, backwages, and compensation in lieu of reinstatement",
          "Instructing counsel for judicial review in the High Court where warranted"
        ],
        outcome:
          "A case argued by people who know the file because they built it."
      }
    },
    {
      id: "unions",
      number: "04",
      title: "Trade Unions & Collective Bargaining",
      summary:
        "Recognition claims, collective agreement negotiation, and the day-to-day " +
        "management of the union relationship.",
      detail: {
        intro:
          "Union matters reward preparation and punish improvisation. Recognition " +
          "claims turn on scope-of-membership and competence questions that are " +
          "decided long before anyone sits at a negotiating table.",
        includes: [
          "Response to claims for recognition and the secret ballot process",
          "Scope of membership, executive/managerial/confidential exclusions",
          "Collective agreement negotiation strategy and costing of each demand",
          "Drafting and cognisance of the collective agreement",
          "Trade disputes, pickets, work-to-rule and strike/lockout exposure",
          "Grievance machinery, union consultation and joint committees",
          "Managing multiple unions in a single workplace"
        ],
        outcome:
          "Agreements you can afford across their full term, negotiated without " +
          "burning the relationship."
      }
    },
    {
      id: "restructuring",
      number: "05",
      title: "Retrenchment, VSS & Restructuring",
      summary:
        "Workforce reductions executed so the business case, the selection and the " +
        "process all survive scrutiny.",
      detail: {
        intro:
          "Retrenchment is a managerial prerogative — but it is a prerogative the " +
          "Court will examine for bona fides. Redundancy must be genuine, selection " +
          "must be defensible, and the statutory process must be followed to the " +
          "letter and the deadline.",
        includes: [
          "Testing the business case and documenting genuine redundancy",
          "Selection criteria, LIFO and departures from it that hold up",
          "Statutory notification to the Labour Department within the required period",
          "Termination and lay-off benefits computation",
          "Voluntary and mutual separation schemes: design, pricing, communication",
          "Redeployment, retraining and alternatives evidenced before the decision",
          "Manager and employee communication packs, and post-exercise defence"
        ],
        outcome:
          "A reduction that lands once — not one that returns as a docket of claims."
      }
    },
    {
      id: "compliance",
      number: "06",
      title: "Employment Compliance & HR Policy",
      summary:
        "Handbooks, contracts and policy architecture aligned to current Malaysian " +
        "employment legislation.",
      detail: {
        intro:
          "The Employment Act 1955 as amended, its subsidiary regulations, minimum " +
          "wage orders, and the statutory contribution regimes move regularly. Most " +
          "employers discover the gap during a dispute or an inspection. An audit is " +
          "the cheaper way to find it.",
        includes: [
          "Employment compliance audit against current legislation and orders",
          "Employment contracts, letters of appointment and fixed-term arrangements",
          "Employee handbook and code of conduct drafting",
          "Disciplinary, grievance and performance management procedures",
          "Sexual harassment policy, complaint channels and inquiry procedure",
          "Working hours, overtime, rest days, leave and flexible working requests",
          "Foreign worker documentation and employment terms",
          "Statutory contribution and record-keeping review"
        ],
        outcome:
          "One coherent policy set your managers can actually apply."
      }
    },
    {
      id: "training",
      number: "07",
      title: "Training & Retained Advisory",
      summary:
        "Building the capability in-house, backed by a named adviser on call.",
      detail: {
        intro:
          "Line managers make the decisions that create industrial relations exposure. " +
          "Training them is the highest-return spend in this whole practice area.",
        includes: [
          "Domestic inquiry panel training and mock inquiry workshops",
          "Managing misconduct, absenteeism and poor performance for line managers",
          "Industrial relations fundamentals for HR business partners",
          "Union relations and negotiation skills for management teams",
          "Monthly or quarterly retained advisory with a named adviser",
          "Regulatory updates and briefings on legislative change",
          "In-house counsel and HR leadership sparring on live matters"
        ],
        outcome:
          "Fewer files reach us — which is the point."
      }
    }
  ],

  /* ---------- 6. Engagement model ---------------------------- */
  approach: [
    {
      step: "01",
      title: "Scope",
      body:
        "A working session with HR and the business owner of the issue. We establish " +
        "the facts, the documents that exist, the deadlines already running, and what " +
        "outcome you actually want."
    },
    {
      step: "02",
      title: "Position",
      body:
        "A written position within days, not weeks: our reading of the exposure, the " +
        "realistic outcome range, the options with cost and timeline against each, and " +
        "a recommendation."
    },
    {
      step: "03",
      title: "Execute",
      body:
        "We do the work — letters, inquiries, conferences, negotiation, hearings — or " +
        "we run alongside your team while they do it. Named adviser throughout."
    },
    {
      step: "04",
      title: "Close and harden",
      body:
        "Every matter ends with the lesson written back into your policies, templates " +
        "or training, so the same file does not reappear next quarter."
    }
  ],

  /* ---------- 7. Sectors ------------------------------------- */
  sectors: [
    { name: "Manufacturing & E&E",        note: "Unionised plants, shift systems, production discipline" },
    { name: "Oil, Gas & Energy",          note: "Contractor workforces, offshore rotations, safety dismissals" },
    { name: "Plantation & Agribusiness",  note: "Estate labour, foreign workers, housing and welfare" },
    { name: "Banking & Financial Services", note: "NUBE relations, integrity cases, regulated-role terminations" },
    { name: "Logistics & Transport",      note: "Driver discipline, union recognition, shift disputes" },
    { name: "Healthcare & Pharmaceutical", note: "Professional conduct, licensing interaction, shift rostering" },
    { name: "Retail, F&B & Hospitality",  note: "High-turnover workforces, cash handling, part-time frameworks" },
    { name: "Technology & Shared Services", note: "Performance management, restructuring, executive exits" },
    { name: "Construction & Property",    note: "Site labour, subcontractor status, safety enforcement" }
  ],

  /* ---------- 8. Team ---------------------------------------- */
  /* TODO: replace with your actual team. Keep 3–6 profiles.     */
  team: [
    {
      initials: "AR",
      name: "TODO — Principal's Name",
      role: "Principal Consultant & Founder",
      years: "20+ years",
      bio:
        "TODO — Two or three sentences. Where they trained, what they ran before " +
        "this, the kind of matters they are known for. Specifics beat adjectives: " +
        "name the sectors, the scale of workforce managed, the type of disputes led.",
      focus: ["Industrial Court advocacy", "Collective bargaining", "Board-level advisory"],
      creds: [
        "TODO — e.g. LL.B / MBA / professional qualification",
        "TODO — e.g. former Head of IR, [industry] group",
        "TODO — e.g. member, Malaysian Institute of Human Resource Management"
      ]
    },
    {
      initials: "SL",
      name: "TODO — Senior Consultant",
      role: "Senior Consultant, Disputes",
      years: "15+ years",
      bio:
        "TODO — Focus on the disputes track record: domestic inquiries chaired, " +
        "conciliations attended, Industrial Court matters conducted.",
      focus: ["Domestic inquiry", "Section 20 representations", "Conciliation"],
      creds: [
        "TODO — qualification",
        "TODO — prior role",
        "TODO — notable experience"
      ]
    },
    {
      initials: "NK",
      name: "TODO — Consultant",
      role: "Consultant, Employment Compliance",
      years: "10+ years",
      bio:
        "TODO — Focus on the advisory and compliance track record: audits run, " +
        "handbooks drafted, restructuring exercises supported.",
      focus: ["Compliance audits", "HR policy", "Retrenchment & VSS"],
      creds: [
        "TODO — qualification",
        "TODO — prior role",
        "TODO — notable experience"
      ]
    },
    {
      initials: "TT",
      name: "TODO — Consultant",
      role: "Consultant, Training & Capability",
      years: "12+ years",
      bio:
        "TODO — Focus on the training track record: programmes designed, managers " +
        "trained, in-house capability built.",
      focus: ["Line manager training", "Mock inquiries", "Retained advisory"],
      creds: [
        "TODO — qualification",
        "TODO — e.g. HRD Corp accredited trainer",
        "TODO — notable experience"
      ]
    }
  ],

  /* ---------- 9. Representative matters ---------------------- */
  /* Anonymised. TODO: replace with your own, or delete section. */
  matters: [
    {
      sector: "Manufacturing",
      tag: "Domestic inquiry",
      title: "Misconduct dismissal upheld after inquiry rebuild",
      body:
        "TODO — A 900-employee plant had issued a show-cause letter that stated the " +
        "conclusion before the employee replied. We halted the process, restarted it " +
        "on a clean footing, chaired the inquiry independently and documented the " +
        "proportionality analysis. The subsequent claim was resolved at conciliation."
    },
    {
      sector: "Financial services",
      tag: "Collective bargaining",
      title: "Three-year collective agreement closed inside one round",
      body:
        "TODO — Costed every union demand against a three-year payroll model before " +
        "the first session, identified the four items that carried 80% of the cost, " +
        "and traded the remainder. Agreement concluded without conciliation."
    },
    {
      sector: "Logistics",
      tag: "Restructuring",
      title: "Depot closure and workforce reduction executed cleanly",
      body:
        "TODO — Documented the business case, built defensible selection criteria, " +
        "handled statutory notification and benefit computation, and ran the manager " +
        "communication programme. No claims filed following the exercise."
    },
    {
      sector: "Oil & gas",
      tag: "Industrial Court",
      title: "Contractor-status dispute defended to award",
      body:
        "TODO — Claimant asserted employee status after years on a service contract. " +
        "We assembled the control, integration and mutuality evidence and conducted " +
        "the matter through hearing and submissions."
    }
  ],

  /* ---------- 10. FAQ ---------------------------------------- */
  faq: [
    {
      q: "Are you a law firm?",
      a:
        "No. We are an industrial relations consultancy. We advise employers on " +
        "industrial relations and employment matters and appear in the forums where " +
        "consultants are permitted to appear. Where a matter requires advocates and " +
        "solicitors — High Court proceedings, judicial review, or any matter reserved " +
        "to legal practitioners — we brief and work alongside a law firm, either yours " +
        "or one we introduce, and stay on the file as your IR adviser. " +
        "[TODO: confirm this wording reflects your actual set-up and qualifications.]"
    },
    {
      q: "An employee has just filed against us. What happens now?",
      a:
        "Call us the same day. Early in the process there are choices worth having — " +
        "how the position is framed, what is conceded, what settlement looks like. " +
        "Those choices narrow quickly once conferences are scheduled and positions are " +
        "on the record."
    },
    {
      q: "We have no union. Do we still need industrial relations advice?",
      a:
        "Yes — the majority of matters we handle are individual, not collective. " +
        "Dismissal, discipline, performance management, constructive dismissal and " +
        "restructuring claims arise regardless of union presence, and non-unionised " +
        "employers are often the least prepared for them."
    },
    {
      q: "How do you charge?",
      a:
        "Three ways, depending on the work. Monthly retainer for ongoing advisory and " +
        "call-off support. Fixed fee for defined pieces — an audit, a handbook, a " +
        "training programme, a domestic inquiry. Matter-based fees for disputes, " +
        "quoted by stage so you can approve each one. No engagement starts without a " +
        "written scope and fee. [TODO: adjust to your commercial model.]"
    },
    {
      q: "Can you work with our existing HR team and legal counsel?",
      a:
        "That is the usual arrangement. Most of our clients have capable HR functions " +
        "and either in-house counsel or a panel firm. We supply the industrial " +
        "relations depth and the hearing experience, and we are comfortable sitting " +
        "behind your team rather than in front of it."
    },
    {
      q: "Do you work outside Kuala Lumpur?",
      a:
        "Yes. We act for clients with operations across Peninsular Malaysia, Sabah and " +
        "Sarawak, and attend proceedings at the relevant regional offices and Court " +
        "venues. [TODO: confirm your coverage.]"
    }
  ],

  /* ---------- 11. Regulatory watch --------------------------- */
  /* TODO: VERIFY every item against the current gazette before  */
  /* publishing. Written as at the date shown.                   */
  insights: {
    asAt: "TODO — date of last review",
    items: [
      {
        title: "Employment Act 1955 — amended scope",
        body:
          "TODO — VERIFY. Summarise the current position on coverage, working hours, " +
          "leave entitlements and flexible working arrangement requests as they apply " +
          "to your clients, and the date the position was last checked."
      },
      {
        title: "Industrial Relations Act 1967 — post-amendment procedure",
        body:
          "TODO — VERIFY. Summarise how unresolved representations are now referred to " +
          "the Industrial Court, and what that has meant in practice for the volume " +
          "and timing of matters reaching hearing."
      },
      {
        title: "Minimum wage",
        body:
          "TODO — VERIFY the current Minimum Wages Order: the rate, the effective " +
          "date, and the employer-size thresholds that apply."
      },
      {
        title: "Trade Unions Act 1959 — amendments",
        body:
          "TODO — VERIFY. Summarise the current position on union formation, " +
          "membership scope and multiple unions in one establishment."
      },
      {
        title: "Sexual harassment — statutory framework",
        body:
          "TODO — VERIFY. Summarise employer obligations on complaint handling and " +
          "inquiry, and the interaction between internal procedure and the statutory " +
          "tribunal route."
      }
    ]
  },

  /* ---------- 12. Enquiry form options ----------------------- */
  enquiryTopics: [
    "Misconduct / domestic inquiry",
    "Dismissal claim or Section 20 representation",
    "Industrial Court matter",
    "Union recognition or collective bargaining",
    "Retrenchment / VSS / restructuring",
    "Employment compliance audit or HR policy",
    "Training or retained advisory",
    "Something else"
  ],

  urgencyOptions: [
    "Urgent — deadline this week",
    "Soon — within the month",
    "Planning ahead",
    "General enquiry"
  ],

  headcountOptions: [
    "Under 50", "50–200", "201–500", "501–1,000", "Over 1,000"
  ]
};
