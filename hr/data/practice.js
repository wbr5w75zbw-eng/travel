// ============================================================
// Foundry IR — content data layer
// Declares window.HR. Must load BEFORE hr/app.js.
//
// NOTE FOR THE SITE OWNER: every figure, case study, client name,
// quote and capacity claim below is placeholder copy for a brand-new
// firm. Replace with verified numbers before the site goes public.
// ============================================================

window.HR = {

  // ---------- Headline proof points (hero) ----------
  proof: [
    { value: 18,  suffix: "",  label: "Years in industrial relations practice" },
    { value: 140, suffix: "+", label: "Collective agreements negotiated and renewed" },
    { value: 310, suffix: "+", label: "Domestic inquiries and grievance hearings run" },
    { value: 94,  suffix: "%", label: "Disputes closed before arbitration" }
  ],

  // ---------- Sectors ----------
  sectors: [
    { id: "manufacturing", name: "Manufacturing & Assembly", note: "E&E, precision, medical devices, EMS", icon: "gear" },
    { id: "logistics",     name: "Logistics & Warehousing",  note: "3PL, port operations, distribution centres", icon: "box" },
    { id: "marine",        name: "Marine & Offshore",        note: "Yards, rig repair, fabrication, bunkering", icon: "anchor" },
    { id: "construction",  name: "Construction & Built Environment", note: "Main-cons, M&E, facilities management", icon: "crane" },
    { id: "process",       name: "Process, Chemicals & Energy", note: "Refining, speciality chemicals, utilities", icon: "flask" },
    { id: "food",          name: "Food Production & Cold Chain", note: "Central kitchens, processing, cold storage", icon: "leaf" }
  ],

  // ---------- Services ----------
  services: [
    {
      id: "recognition",
      name: "Union Recognition & Bargaining Relationships",
      kicker: "Get the relationship right before the first table",
      summary: "Recognition claims, scope of representation, and the standing structures that decide whether the next ten years are adversarial or workable. We advise on the response, and we build what comes after it.",
      deliverables: [
        "Recognition claim assessment and response strategy",
        "Scope-of-representation position: who is in, who is out, and why",
        "Works committee or joint consultative structure, with terms of reference",
        "Engagement calendar with a published, tracked action list"
      ],
      outcomes: [
        { metric: "9 of 10", label: "Recognition matters closed without escalation" },
        { metric: "6 wks",   label: "Median to first joint committee sitting" }
      ]
    },
    {
      id: "collective-agreement",
      name: "Collective Agreement Negotiation",
      kicker: "Costed mandates, not opening positions",
      summary: "Full CA cycles from preparation to certification. We cost every clause before you table anything, build the mandate with your board, and sit at the table with your team through to conclusion.",
      deliverables: [
        "Clause-by-clause costing over the agreement term",
        "Mandate paper and negotiation scenarios for the board",
        "Table representation alongside your management panel",
        "Drafting through to IAC certification (SG) or Industrial Court cognizance (MY)"
      ],
      outcomes: [
        { metric: "0",     label: "Days lost across CA cycles handled" },
        { metric: "-2.1%", label: "Typical variance to costed mandate" }
      ]
    },
    {
      id: "grievance",
      name: "Grievance Handling & Dispute Resolution",
      kicker: "Resolve it at the level it started",
      summary: "Most trade disputes are grievances that were allowed to travel. We build the procedure, train the people who run it, and represent you at conciliation when something does escalate.",
      deliverables: [
        "Grievance procedure with defined response standards at each level",
        "Case triage and handling support for live matters",
        "Representation at MOM conciliation (SG) and JPP conciliation (MY)",
        "Quarterly pattern analysis — what keeps coming back, and from where"
      ],
      outcomes: [
        { metric: "-38%",   label: "Escalated grievances, year one" },
        { metric: "9 days", label: "Median closure against a 10-day standard" }
      ]
    },
    {
      id: "domestic-inquiry",
      name: "Domestic Inquiry & Disciplinary Process",
      kicker: "The inquiry is where the case is won or lost",
      summary: "A dismissal is only as strong as the process behind it. We draft charges, prepare the presenting officer, train and chair panels, and make sure the record would survive a tribunal reading it two years later.",
      deliverables: [
        "Charge drafting and evidence review before the inquiry is convened",
        "Panel training, or an independent chairperson from our panel",
        "Presenting-officer preparation and inquiry bundle standards",
        "Post-inquiry findings, recommendation and record-keeping protocol"
      ],
      outcomes: [
        { metric: "310+", label: "Inquiries run or chaired" },
        { metric: "-64%", label: "Cases reopened on procedural grounds" }
      ]
    },
    {
      id: "dismissal-claims",
      name: "Dismissal Claims & Representation",
      kicker: "Exposure priced before you decide",
      summary: "Section 20 representations and Industrial Court matters in Malaysia; TADM mediation and Employment Claims Tribunal matters in Singapore. We assess exposure in writing before you choose between settling and defending.",
      deliverables: [
        "Written exposure assessment: merits, quantum range and settlement band",
        "Conciliation representation and settlement negotiation",
        "Case preparation, witness statements and bundle for hearing",
        "Instruction and briefing of solicitors where a matter goes to court"
      ],
      outcomes: [
        { metric: "78%",  label: "Claims resolved at conciliation stage" },
        { metric: "-41%", label: "Average settlement against first demand" }
      ]
    },
    {
      id: "restructuring",
      name: "Retrenchment & Restructuring",
      kicker: "Lawful, notified, and survivable",
      summary: "Selection criteria that hold up, consultation that satisfies the framework, and notification done properly — under the Code of Conduct for Industrial Harmony in Malaysia and the Tripartite Advisory in Singapore.",
      deliverables: [
        "Selection criteria design and defensibility review",
        "Union and workforce consultation sequencing",
        "MOM (SG) and JTK (MY) notification and documentation",
        "Line-manager briefing packs and announcement-day runbook"
      ],
      outcomes: [
        { metric: "0",    label: "Trade disputes filed following exercises run" },
        { metric: "-52%", label: "Post-exercise claims against baseline" }
      ]
    },
    {
      id: "ir-audit",
      name: "IR Risk Audit & Climate Assessment",
      kicker: "Find it before the union does",
      summary: "A structured read of your exposure: agreement obligations you are quietly breaching, discipline records that would not survive scrutiny, and the shift-level temperature that precedes every dispute we have seen.",
      deliverables: [
        "Agreement compliance audit against actual practice on the floor",
        "Discipline and grievance file review with remediation list",
        "IR climate assessment by site, shift and department",
        "Risk register with owner and closure date against each item"
      ],
      outcomes: [
        { metric: "3.1x",  label: "Issues surfaced before escalation" },
        { metric: "12 wks", label: "Typical remediation to closure" }
      ]
    },
    {
      id: "line-manager",
      name: "Line Manager IR Capability",
      kicker: "Your supervisors are your first-line IR function",
      summary: "The costliest IR mistakes are made by a supervisor in a corridor conversation. We train the layer that actually handles the first complaint, the first warning and the first union approach.",
      deliverables: [
        "What a supervisor can and cannot say — scenario-based, shift-friendly",
        "Documentation discipline: contemporaneous records that hold up",
        "Handling the first union approach and the first grievance",
        "Refresher cycle tied to your CA calendar"
      ],
      outcomes: [
        { metric: "-31%", label: "Cases lost on documentation gaps" },
        { metric: "+27%", label: "Supervisor IR confidence score" }
      ]
    }
  ],

  // ---------- How an engagement runs ----------
  phases: [
    {
      no: "01", name: "Assess", duration: "2 weeks",
      body: "We read the agreement, the grievance log, the discipline files and the last three years of disputes, then walk the floor across shifts and meet your branch or works committee. You get your exposure in writing.",
      output: "IR risk register with quantum against each item"
    },
    {
      no: "02", name: "Position", duration: "2–3 weeks",
      body: "We cost the scenarios, build the mandate with your board, and agree what is tradeable and what is not before anyone sits at a table. Positions are decided in the boardroom, not invented in the room.",
      output: "Costed mandate and negotiation scenarios"
    },
    {
      no: "03", name: "Represent", duration: "Cycle-dependent",
      body: "We are in the room with you — at the bargaining table, chairing the inquiry, at conciliation before MOM or JPP. Your managers lead where they should; we carry the technical load and the record.",
      output: "Concluded agreement, award or settlement"
    },
    {
      no: "04", name: "Stabilise", duration: "Quarterly, ongoing",
      body: "Disputes are lagging indicators. We track the leading ones — grievance ageing, discipline consistency, committee action closure — and report movement quarterly, including where it hasn't moved.",
      output: "Quarterly IR indicator review"
    }
  ],

  // ---------- Case studies ----------
  cases: [
    {
      id: "penang-di",
      sector: "Malaysia · E&E Manufacturing",
      headline: "Two Industrial Court claims withdrawn after the inquiry process was rebuilt",
      scale: "Penang · 1,400 employees · unionised",
      challenge: "Four dismissals in eighteen months had produced four section 20 representations. Charges were drafted after the decision to dismiss, panels included the complainant's own manager, and warning records were undated. Counsel had advised settling all four.",
      intervention: [
        "Reviewed all four files and priced the exposure on Industrial Court award principles",
        "Rebuilt the domestic inquiry procedure end to end — charges, notice periods, panel composition",
        "Trained 22 managers as panel members and presenting officers, in Bahasa Malaysia and English",
        "Chaired the next six inquiries independently while the internal capability settled"
      ],
      results: [
        { value: "2 of 4", label: "Claims withdrawn at conciliation", note: "Two settled at a reduced band" },
        { value: "-58%",   label: "Total exposure against counsel's estimate", note: "Across all four matters" },
        { value: "0",      label: "New claims in the 14 months since", note: "Against 4 in the prior 18" }
      ],
      quote: { text: "We were losing cases we should have won, on paperwork. Fixing the inquiry room was cheaper than any settlement we had budgeted for.", role: "Head of Human Resources, E&E manufacturer, Penang" }
    },
    {
      id: "marine-ca",
      sector: "Singapore · Marine & Offshore",
      headline: "A collective agreement renewed with zero days lost",
      scale: "1,200 employees · unionised yard · 18-month CA cycle",
      challenge: "The previous CA cycle had run to the brink of conciliation. Trust between yard management and the branch committee was thin, and supervisors were finding out about changes from the workforce rather than from management.",
      intervention: [
        "Costed three negotiation scenarios and secured a board mandate before the first session",
        "Established a monthly works committee with a published, tracked action list",
        "Briefed 46 supervisors ahead of every announcement, without exception",
        "Rebuilt the grievance process with a 10-working-day response standard"
      ],
      results: [
        { value: "0",      label: "Production days lost", note: "Across the full cycle" },
        { value: "-38%",   label: "Escalated grievances", note: "Resolved at supervisor level instead" },
        { value: "-1.8%",  label: "Settlement against costed mandate", note: "Within the board's authority" }
      ],
      quote: { text: "They understood that the union is not the counterparty to be beaten. Once our supervisors stopped being the last to know, most of the heat went out of it.", role: "General Manager, marine fabrication yard, Singapore" }
    },
    {
      id: "johor-recognition",
      sector: "Malaysia · Chemicals",
      headline: "A recognition claim answered properly, and a first CA concluded in nine months",
      scale: "Pasir Gudang, Johor · 380 employees",
      challenge: "A first-time recognition claim arrived at a plant whose management had never dealt with a union. The instinct in the room was to contest scope aggressively. Two comparable plants nearby had spent two years and considerable legal cost doing exactly that.",
      intervention: [
        "Assessed the claim and advised where scope was genuinely arguable and where it was not",
        "Handled the response and the scope position through to resolution",
        "Ran a first-CA preparation programme with the management panel before negotiations opened",
        "Set up a joint consultative committee to run alongside the agreement"
      ],
      results: [
        { value: "9 months", label: "Claim to concluded first CA", note: "Against a 24-month regional comparison" },
        { value: "0",        label: "Days lost or pickets", note: "Through the full process" },
        { value: "100%",     label: "Committee actions closed on time", note: "First four quarters" }
      ],
      quote: { text: "We were told to fight everything. The advice we got was to fight the two things that mattered and concede the rest early. That saved us two years.", role: "Plant Director, speciality chemicals, Johor" }
    },
    {
      id: "cross-border-restructure",
      sector: "Singapore & Malaysia · Logistics",
      headline: "210 roles restructured across two countries with no trade dispute filed",
      scale: "2 sites · Singapore and Selangor · 210 affected",
      challenge: "A logistics group needed to consolidate operations across a Singapore hub and a Selangor distribution centre. The two sites sat under different frameworks, different unions and different notification duties, and the group had one announcement date for both.",
      intervention: [
        "Ran parallel workstreams: Tripartite Advisory in Singapore, Code of Conduct for Industrial Harmony in Malaysia",
        "Built one selection matrix defensible under both frameworks",
        "Sequenced union consultation ahead of the announcement at both sites",
        "Handled MOM and JTK notification and drafted bilingual employee communications"
      ],
      results: [
        { value: "0",    label: "Trade disputes filed", note: "Neither jurisdiction" },
        { value: "3",    label: "Claims out of 210 affected", note: "All resolved at conciliation" },
        { value: "1 day",label: "Announcement window across both sites", note: "As the group required" }
      ],
      quote: { text: "One team who could hold both sides of the causeway at once. We had assumed we would need two firms and a coordinator.", role: "Regional HR Director, logistics group" }
    }
  ],

  // ---------- Malaysia resources & capacity ----------
  malaysia: {
    intro: "Roughly half our work is Malaysian. It is run by a resident team out of Kuala Lumpur — not flown in from Singapore when something goes wrong — because Industrial Court practice, JPP conciliation and domestic inquiry standards are not things you advise on from across the causeway.",
    capacity: [
      { value: "7",   label: "IR consultants resident in Malaysia", note: "Kuala Lumpur office, opened 2019" },
      { value: "2",   label: "Former Industrial Relations Department officers", note: "Conciliation experience from the other side of the table" },
      { value: "4",   label: "Independent domestic inquiry chairpersons", note: "On panel, available within 5 working days" },
      { value: "48h", label: "On-site response, Peninsular Malaysia", note: "72 hours for Sabah and Sarawak" }
    ],
    corridors: [
      { name: "Klang Valley & Selangor", note: "Shah Alam, Klang, Rawang, Puchong" },
      { name: "Penang & Kulim",          note: "E&E, medical devices, contract manufacturing" },
      { name: "Johor & Iskandar",        note: "Pasir Gudang, Tanjung Langsat, Senai" },
      { name: "Melaka & Negeri Sembilan", note: "Nilai, Port Dickson, Alor Gajah" },
      { name: "Pahang east coast",       note: "Gebeng, Kuantan Port, MCKIP" },
      { name: "Sarawak & Sabah",         note: "Bintulu, Samalaju, Kota Kinabalu" }
    ],
    frameworks: [
      "Industrial Relations Act 1967",
      "Employment Act 1955, as amended 2022",
      "Trade Unions Act 1959",
      "Industrial Court practice & awards",
      "JPP conciliation",
      "Code of Conduct for Industrial Harmony",
      "OSHA 1994 & 2022 amendments",
      "EPF, SOCSO & EIS"
    ],
    commitments: [
      { label: "Languages", value: "Bahasa Malaysia, English, Mandarin and Tamil, with Nepali and Bengali interpreters for foreign-worker workforces" },
      { label: "Documentation", value: "Bilingual charges, notices and inquiry records as standard — never English-only where the workforce is not" },
      { label: "Escalation", value: "A named consultant per site, reachable directly, with a second named backup" },
      { label: "Cross-border", value: "Singapore and Malaysia matters run by one team under one engagement, not handed between firms" }
    ]
  },

  // ---------- IR risk diagnostic ----------
  diagnostic: {
    intro: "Eight questions, about two minutes. You get an exposure band and the two or three things worth doing first.",
    questions: [
      {
        q: "How would you describe the relationship with your union or works committee?",
        options: [
          { t: "Adversarial, or we only meet when there is a problem", s: 0 },
          { t: "Correct but transactional", s: 1 },
          { t: "Regular structured engagement", s: 2 },
          { t: "Partnership with a tracked joint agenda", s: 3 },
          { t: "Not applicable — non-unionised site", s: 2 }
        ]
      },
      {
        q: "When does your collective agreement expire, and is the next cycle costed?",
        options: [
          { t: "I would have to check the expiry date", s: 0 },
          { t: "We know the date; costing starts when they table", s: 1 },
          { t: "Costed in the quarter before expiry", s: 2 },
          { t: "Costed with a board mandate well before tabling", s: 3 }
        ]
      },
      {
        q: "Does your grievance procedure have a response standard people actually meet?",
        options: [
          { t: "No defined standard", s: 0 },
          { t: "A standard on paper, often missed", s: 1 },
          { t: "Met most of the time, tracked informally", s: 2 },
          { t: "Tracked by case with ageing reported to management", s: 3 }
        ]
      },
      {
        q: "Who chairs your domestic inquiries, and how were they trained?",
        options: [
          { t: "Whoever is senior and available", s: 0 },
          { t: "HR chairs, no formal training", s: 1 },
          { t: "Trained internal panel", s: 2 },
          { t: "Trained panel, with an independent chair for serious matters", s: 3 }
        ]
      },
      {
        q: "If a dismissal from two years ago were challenged tomorrow, how good is the file?",
        options: [
          { t: "We would struggle to reconstruct it", s: 0 },
          { t: "The outcome is documented, the process less so", s: 1 },
          { t: "Complete file, dated records, signed notes", s: 2 },
          { t: "Complete, and reviewed against tribunal standards before the decision", s: 3 }
        ]
      },
      {
        q: "Do your supervisors know what they can and cannot say to a union representative?",
        options: [
          { t: "No — and it has cost us before", s: 0 },
          { t: "Informally, from experience", s: 1 },
          { t: "Briefed when they were promoted", s: 2 },
          { t: "Trained, with refreshers tied to the agreement cycle", s: 3 }
        ]
      },
      {
        q: "How have your dismissal or unfair-dismissal claims gone?",
        options: [
          { t: "We settle most of them regardless of merits", s: 0 },
          { t: "Mixed, and hard to predict in advance", s: 1 },
          { t: "Mostly resolved at conciliation on acceptable terms", s: 2 },
          { t: "Exposure assessed in writing before we decide to defend or settle", s: 3 },
          { t: "We have not had one", s: 2 }
        ]
      },
      {
        q: "If you had to restructure 15% of headcount next quarter, are you ready?",
        options: [
          { t: "We would work it out as we went", s: 0 },
          { t: "We would engage advisers at that point", s: 1 },
          { t: "Selection criteria and notification duties are understood", s: 2 },
          { t: "Framework, criteria and consultation sequence already documented", s: 3 }
        ]
      }
    ],
    bands: [
      {
        min: 0, max: 8, name: "Exposed",
        verdict: "You are carrying live risk you cannot currently price. A single dismissal challenge or an early union approach would be handled improvised, and the files behind past decisions probably would not hold up.",
        recommend: ["ir-audit", "domestic-inquiry", "line-manager"]
      },
      {
        min: 9, max: 14, name: "Reactive",
        verdict: "You handle matters competently once they arrive, but nothing is priced or prepared in advance. That is affordable until a CA cycle and a claim land in the same quarter.",
        recommend: ["domestic-inquiry", "grievance", "collective-agreement"]
      },
      {
        min: 15, max: 19, name: "Stable",
        verdict: "The procedures are sound and the records would survive scrutiny. The remaining gains are in bargaining preparation and in the supervisor layer, where most avoidable cases still originate.",
        recommend: ["collective-agreement", "line-manager", "ir-audit"]
      },
      {
        min: 20, max: 24, name: "Partnered",
        verdict: "You run industrial relations as a standing capability rather than an emergency response. The upside now is in restructuring readiness and in keeping the joint agenda substantive enough to stay useful.",
        recommend: ["restructuring", "recognition", "ir-audit"]
      }
    ]
  },

  // ---------- Credentials ----------
  credentials: [
    { label: "Practice leadership", value: "Former plant IR managers, union-side officials and Industrial Relations Department officers" },
    { label: "Jurisdictions", value: "Singapore and Malaysia, run by one team under one engagement" },
    { label: "Singapore frameworks", value: "Industrial Relations Act, Employment Act, IAC certification, MOM conciliation, TADM and ECT" },
    { label: "Malaysia frameworks", value: "Industrial Relations Act 1967, Employment Act 1955, Industrial Court, JPP conciliation" },
    { label: "Representation", value: "At the table, in the inquiry room and at conciliation — not advisory notes from an office" },
    { label: "Commercial model", value: "Retainer or matter-based, with cycle work quoted against a costed mandate" }
  ],

  // ---------- Testimonials ----------
  testimonials: [
    { text: "They priced our exposure in writing before telling us what to do. Every other adviser gave us an opinion and an hourly rate.", name: "Head of Human Resources", org: "E&E manufacturer, Penang" },
    { text: "The quarterly review includes what didn't work. That's rare enough that we now run our internal reporting the same way.", name: "Group HR Director", org: "Logistics group, Singapore and Malaysia" },
    { text: "Our supervisors stopped being the last to know. Everything else followed from that.", name: "General Manager", org: "Marine fabrication yard, Singapore" }
  ]
};
