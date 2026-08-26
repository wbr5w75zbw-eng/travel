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
    { id: "banking",       name: "Banking & Financial Services", note: "Retail networks, operations centres, GBS hubs, insurance", icon: "bank" },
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
    },
    {
      id: "bank-conduct",
      sector: "Singapore · Banking",
      headline: "A conduct dismissal that held up — and a reference-check position that matched it",
      scale: "Retail bank · 2,800 employees · unionised",
      challenge: "A relationship manager was dismissed for repeated suitability breaches. The inquiry had been run by the business line, the charges mixed regulatory breach with performance, and the bank still had to disclose an accurate account of the exit under its reference-check obligations. Counsel put the odds of surviving a challenge at even.",
      intervention: [
        "Re-cut the charges to separate the regulatory breach from the employment misconduct",
        "Reconvened the inquiry under an independent chair from our panel, with the business line as presenting officer only",
        "Aligned the inquiry findings with the disclosure the bank would have to make on a reference request",
        "Reviewed eleven prior conduct exits and remediated the files that would not have survived the same test"
      ],
      results: [
        { value: "Withdrawn", label: "Claim withdrawn before hearing", note: "After the reconvened inquiry record was disclosed" },
        { value: "11",        label: "Prior files remediated", note: "Found in the same review" },
        { value: "1 record",  label: "Inquiry and reference position", note: "No gap between what was found and what was disclosed" }
      ],
      quote: { text: "We had been treating the inquiry and the regulatory disclosure as two separate exercises. They are one record, and ours did not line up.", role: "Head of Employee Relations, retail bank, Singapore" }
    },
    {
      id: "bank-branches",
      sector: "Malaysia · Banking",
      headline: "A 41-branch consolidation with 340 staff redeployed and no dispute filed",
      scale: "Commercial bank · 41 branches · Peninsular Malaysia",
      challenge: "Digital migration had left the branch network over-built. The bank wanted to consolidate 41 sites and redeploy rather than retrench, but the redeployment offers involved relocation and role changes, and the union's position was that a declined offer on reasonable grounds was still a retrenchment.",
      intervention: [
        "Built redeployment criteria — travel distance, role equivalence, grade protection — agreed with the union before any offer was made",
        "Ran consultation branch by branch rather than as a single network announcement",
        "Handled JTK notification and the Code of Conduct for Industrial Harmony sequencing",
        "Briefed 41 branch managers individually, each ahead of their own site's announcement"
      ],
      results: [
        { value: "340",   label: "Staff redeployed", note: "Of 396 affected" },
        { value: "0",     label: "Trade disputes filed", note: "Across the full exercise" },
        { value: "7",     label: "Claims from 56 exits", note: "All resolved at conciliation" }
      ],
      quote: { text: "Agreeing the redeployment criteria with the union before we made a single offer felt slow at the time. It is the only reason this did not become a dispute.", role: "Director of Human Capital, commercial bank, Malaysia" }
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

  // ---------- Banking & financial services ----------
  banking: {
    intro: "Banking is one of the most heavily unionised sectors in both our jurisdictions, and the only one where a dismissal can cost you an award and a regulatory disclosure at the same time. We act for retail networks, operations centres, GBS hubs and insurers on both sides of the causeway.",
    context: [
      { label: "Singapore unions", value: "SBEU and SIEU, NTUC-affiliated, with house agreements at most local and foreign banks and insurers" },
      { label: "Malaysia unions", value: "NUBE and ABOM, bargaining at industry level through the MCBA as well as in-house" },
      { label: "Regulators in the room", value: "Conduct, fit-and-proper and reference-check obligations under MAS and BNM sit on top of every misconduct exit" },
      { label: "Where the headcount is", value: "Branch networks, operations and processing centres, and shared-service hubs in KL, Cyberjaya and Penang" }
    ],
    useCases: [
      {
        id: "conduct-exit",
        tag: "Conduct & discipline",
        title: "A misconduct exit that a regulator will also read",
        situation: "A relationship manager is dismissed for mis-selling, an unauthorised override or a data breach. The inquiry is run to an internal standard, and the outcome then has to be disclosed in a reference check to the next employer.",
        stake: "A weak inquiry now costs twice — an award if the dismissal is challenged, and an untenable disclosure position if your own record does not support what you have written about the person.",
        whatWeDo: [
          "Charge drafting that separates the regulatory breach from the employment misconduct",
          "Independent chairing where the case is senior, contested or likely to be litigated",
          "A record built to be read by a tribunal and a regulator, not only by HR"
        ]
      },
      {
        id: "branch-consolidation",
        tag: "Restructuring",
        title: "Closing or merging branches without a trade dispute",
        situation: "Digital migration leaves a branch network over-built. The plan is to consolidate sites and redeploy where possible, but the affected staff are unionised and long-tenured, and redeployment offers are not equivalent roles.",
        stake: "Redeployment declined on reasonable grounds is still a retrenchment. Getting selection, consultation and notification wrong converts an operational decision into a collective dispute.",
        whatWeDo: [
          "Selection and redeployment criteria that hold up under both frameworks",
          "Union consultation sequenced ahead of any announcement",
          "MOM and JTK notification, with a runbook for announcement day"
        ]
      },
      {
        id: "offshore-hub",
        tag: "Cross-border",
        title: "Moving a back office across the causeway",
        situation: "Processing, reconciliation or KYC work moves from a Singapore site to a Malaysian hub. One workforce shrinks under one framework while another is built under a different one, on a single announcement date.",
        stake: "Two Acts, two unions, two notification duties and one internal communications plan — a mismatch between what is said in Singapore and what is said in Kuala Lumpur is where the dispute usually starts.",
        whatWeDo: [
          "Parallel workstreams under the Tripartite Advisory and the Code of Conduct for Industrial Harmony",
          "One selection matrix defensible in both jurisdictions",
          "Bilingual communications drafted for both sites and released together"
        ]
      },
      {
        id: "industry-agreement",
        tag: "Collective bargaining",
        title: "Bargaining inside a Malaysian industry agreement",
        situation: "Terms for clerical and non-clerical staff are set at industry level between the employers' association and the union, and your in-house policies have to live inside that envelope while your cost base and technology plans move faster than the cycle.",
        stake: "Local variations that quietly sit outside the industry agreement are found eventually — usually by a grievance, at the worst possible moment in a cycle.",
        whatWeDo: [
          "Audit of in-house policy and practice against the applicable industry terms",
          "Costed positions for the in-house matters that are genuinely yours to bargain",
          "Representation through the cycle and into Industrial Court cognizance"
        ]
      },
      {
        id: "hub-recognition",
        tag: "Recognition",
        title: "The first union approach at an operations hub",
        situation: "A shared-services or operations centre that has never had a union receives an organising approach or a recognition claim. Management instinct is to contest everything, and nobody in the building has handled one before.",
        stake: "The response to the first claim sets the tone for the next decade. Contesting scope you cannot defend buys delay and costs you the relationship you will need anyway.",
        whatWeDo: [
          "Assessment of where scope is genuinely arguable and where it is not",
          "Handling the response, and preparing the management panel before negotiations open",
          "A consultative structure stood up alongside the first agreement"
        ]
      },
      {
        id: "performance-exit",
        tag: "Performance",
        title: "Performance management challenged as a disguised dismissal",
        situation: "A performance improvement plan ends in exit, and the employee's case is that the plan was never about performance — that targets were reset mid-cycle, or that the process began after a complaint was raised.",
        stake: "Poor performance is a legitimate ground and one of the easiest to lose on. Tribunals read the sequence of events, and an improvement plan that starts three weeks after a grievance reads badly.",
        whatWeDo: [
          "Review of the process before the exit decision, not after the claim",
          "Evidence standards for targets, reviews and support actually provided",
          "Line manager coaching so the record is made contemporaneously"
        ]
      },
      {
        id: "terms-variation",
        tag: "Terms & conditions",
        title: "Return-to-office and shift changes as a variation of terms",
        situation: "Attendance requirements, shift patterns or coverage hours change for operations and branch staff. It is issued as a policy update, and the union treats it as a unilateral variation of agreed terms.",
        stake: "Whether it is a policy or a variation is not a matter of what you call it. Getting that wrong turns an operational change into a grievance wave and, in a unionised site, into the next bargaining round's opening demand.",
        whatWeDo: [
          "Assessment of what is genuinely within managerial prerogative and what is not",
          "Consultation and, where needed, negotiation of the change with the union",
          "Supervisor briefing so the message is consistent across every shift"
        ]
      },
      {
        id: "reward-disputes",
        tag: "Reward disputes",
        title: "Bonus, clawback and deferred compensation claims",
        situation: "Discretionary bonus decisions, malus and clawback provisions and deferred awards are challenged on exit — often alongside a dismissal claim, and often by employees who understand the scheme rules better than the line manager applying them.",
        stake: "Reward disputes settle quietly and expensively. They also travel: one successful challenge to how discretion was exercised sets an expectation across the whole population under the same scheme.",
        whatWeDo: [
          "Review of how discretion was exercised and documented against the scheme rules",
          "Exposure assessment covering the individual matter and the population behind it",
          "Settlement strategy that does not create the precedent you were trying to avoid"
        ]
      }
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

  // ---------- Insights / notes ----------
  // Practice commentary. Dates, statutory references and any figures added
  // here must be checked before publishing — see hr/README.md.
  insights: {
    intro: "We publish a note when something moves that we think will land on your desk. No newsletters, no roundups of other people's news — practice commentary from matters we are actually running.",
    posts: [
      {
        id: "gbs-organising",
        category: "Unions",
        date: "August 2026",
        readTime: "6 min",
        title: "Union organising has moved into the shared-service floor",
        excerpt: "The operations hub was supposed to be the part of the business where industrial relations did not apply. That assumption is now the most common reason we get a first call from a bank.",
        body: [
          { p: "For twenty years the organising map in both our jurisdictions looked industrial in the literal sense: plants, yards, ports, depots. Shared-service and operations centres sat outside it, partly because they were newer, partly because they were staffed by people who had been told they were in professional rather than clerical roles, and partly because nobody had tried." },
          { p: "That has changed, and the reasons are structural rather than ideological." },
          { h: "Three things happened at once" },
          { list: [
            "Hubs got big. A processing centre with 1,800 people on rotating coverage looks, organisationally, far more like a plant than like a head office — and it has the same concentration of people doing similar work under similar conditions.",
            "Shift and coverage models hardened. Follow-the-sun coverage, weekend rotations and mandated on-site attendance created exactly the kind of shared, concrete grievance that organising has always been built on.",
            "The grade boundary blurred. Roles described internally as executive or professional often sit within the scope a union can claim. Job titles do not decide scope; duties do, and a lot of hub roles have drifted."
          ]},
          { h: "The response to the first letter matters more than the letter" },
          { p: "The instinct, in a building that has never dealt with a union, is to contest everything. It is understandable and it is usually the expensive choice. Contesting scope you cannot defend buys you delay, legal cost, and a relationship that starts in an adversarial posture with a counterparty who will still be there in ten years." },
          { p: "The better sequence is unglamorous: work out honestly which roles are genuinely arguable and which are not, concede the second group early, and put your effort into the first. Then prepare your management panel properly before anything opens, because the people who will be at that table have usually never been at one." },
          { h: "What to do before the letter arrives" },
          { list: [
            "Map your actual scope exposure by duties, not by job title or grade label.",
            "Find out whether your supervisors know what they can and cannot say if approached. This is where most avoidable damage happens, in a corridor, in the first week.",
            "Decide who speaks for the company, and make sure it is not eight different people improvising."
          ]},
          { p: "None of that is a defensive programme against unionisation. It is the same preparation you would want if you welcomed it — which, in a hub with a real coverage problem, you might." }
        ],
        takeaway: "Scope is decided by duties, not job titles. Audit yours before someone else does."
      },
      {
        id: "industry-bargaining",
        category: "Malaysia",
        date: "July 2026",
        readTime: "5 min",
        title: "Bargaining inside an industry agreement you did not negotiate",
        excerpt: "Malaysian banking still bargains substantially at industry level. For a bank whose technology plans move faster than the cycle, that envelope is the constraint nobody models.",
        body: [
          { p: "Most sectors we work in bargain in-house. Banking in Malaysia is the significant exception: terms for clerical and non-clerical staff have long been set at industry level between the employers' association and the union, with in-house matters negotiated around that frame." },
          { p: "For an HR director arriving from a single-employer environment, this inverts the usual problem. You are not deciding your position from scratch. You are working out what is genuinely yours to decide." },
          { h: "The failure mode is quiet, not loud" },
          { p: "Nobody sets out to operate outside the applicable industry terms. What happens instead is drift: a local allowance introduced to solve a retention problem, a shift pattern agreed informally with a department, a grading practice that made sense during an integration. Each is defensible in isolation. Collectively they form a set of practices that has never been tested against the agreement." },
          { p: "They are found eventually, and almost always at the worst moment — as a grievance filed during a cycle, where it becomes leverage rather than a housekeeping matter." },
          { h: "What a pre-cycle audit actually looks for" },
          { list: [
            "Local practice that has hardened into custom without ever being agreed.",
            "Allowances and premiums that sit outside the agreed structure, however small.",
            "Grading and progression practice that diverges from what the agreement contemplates.",
            "Anything a long-serving employee could reasonably describe as an established term."
          ]},
          { p: "The point of finding these before a cycle is not always to unwind them. Some you will want to keep and formalise. But you want to be the party that raises them, on your timing, rather than the party answering for them at a table." }
        ],
        takeaway: "Audit local practice against the industry terms in the quarter before a cycle opens, not during it."
      },
      {
        id: "regulatory-tail",
        category: "Banking & finance",
        date: "June 2026",
        readTime: "7 min",
        title: "When a dismissal has a regulatory tail",
        excerpt: "In a regulated financial role, the inquiry record and the reference-check disclosure are the same record. Most banks we see are still running them as two separate exercises.",
        body: [
          { p: "Outside financial services, a misconduct dismissal has one audience: the tribunal, if the employee challenges it. Inside financial services it has at least two, and they read the same file for different purposes." },
          { p: "The first is the ordinary one. Was there a fair process, were the findings open on the evidence, was dismissal within the range of reasonable responses." },
          { p: "The second is the disclosure you will make when the next employer asks. Reference obligations in both our jurisdictions have moved decisively away from the neutral, dates-of-employment reference. You are expected to give an accurate account of conduct matters — and that account has to be supported by what your own inquiry actually found." },
          { h: "The gap that causes the problem" },
          { p: "The gap opens when the inquiry is run quickly to reach an internal outcome, and the disclosure is drafted later by someone reading a summary. The summary says the exit was for misconduct. The inquiry record, read closely, found something narrower — or found the conduct proven but on charges that mixed a regulatory breach with a performance concern." },
          { p: "Now you have two exposures. If the dismissal is challenged, your record is weaker than your summary suggested. If it is not challenged, you may still have made a disclosure your file does not support." },
          { h: "Practical separation" },
          { list: [
            "Draft charges that keep the regulatory breach and the employment misconduct as separate, separately-proved matters. They often are not the same thing and they do not carry the same consequences.",
            "Use an independent chair where the matter is senior, contested, or likely to be litigated. The cost is trivial against a contested award, and a business-line chair in a conduct case is an obvious line of attack.",
            "Write the findings knowing a regulator may read them. That is not a reason to soften them — it is a reason to make them precise.",
            "When you find one file that does not hold up, review the comparable ones. In our experience they cluster."
          ]},
          { p: "None of this makes a conduct dismissal slower in any way that matters. It makes the record match itself." }
        ],
        takeaway: "Draft the inquiry findings knowing they are also your disclosure position. They are one record."
      },
      {
        id: "rto-variation",
        category: "Trends",
        date: "May 2026",
        readTime: "5 min",
        title: "Return-to-office is a variation of terms, not a policy update",
        excerpt: "Whether a change to attendance and coverage is managerial prerogative or a variation of agreed terms is not decided by what you call the document announcing it.",
        body: [
          { p: "Attendance mandates have produced more union correspondence in the last two years than any other single change we have advised on, across every sector. The pattern is consistent enough to be worth setting out plainly." },
          { p: "A company decides to increase required on-site days, tighten coverage hours or change a shift pattern. It is issued as an updated policy, over a communications template, with an effective date. The union responds that agreed terms have been varied unilaterally." },
          { h: "The question is not what you called it" },
          { p: "Whether something is within managerial prerogative or is a variation of terms turns on what was agreed, what has become established practice, and what the agreement says about changes of this kind. It does not turn on the format of the announcement, and describing a variation as a policy update tends to make the reception worse rather than better." },
          { p: "There is also a distinction that gets lost: the change may be entirely within your rights and still be something you should consult on. Prerogative and wisdom are different questions, and in a unionised site the answer to the second one is usually yes." },
          { h: "The sequence that works" },
          { list: [
            "Establish first, in writing, whether this is prerogative or variation. Do that before the communications plan exists, not after the union responds.",
            "Where it is a variation, negotiate it. Where it is prerogative, consult on implementation anyway — timing, transition, hardship cases.",
            "Brief supervisors before the announcement, every time. A change communicated consistently by forty supervisors lands very differently from one communicated forty different ways.",
            "Expect it to appear in the next bargaining round regardless. Plan the position now, while it is calm."
          ]}
        ],
        takeaway: "Decide prerogative-or-variation in writing before the communications plan, not after the union replies."
      },
      {
        id: "documentation",
        category: "Practice note",
        date: "April 2026",
        readTime: "4 min",
        title: "The corridor conversation that becomes your Industrial Court exhibit",
        excerpt: "Most cases we see lost on documentation were not lost because records were missing. They were lost because the records were made afterwards.",
        body: [
          { p: "A supervisor has a conversation about lateness, or attitude, or a missed handover. It goes reasonably. Nothing is written down, because nothing formal has happened yet." },
          { p: "Eighteen months later that conversation is the first of a pattern the company needs to prove. Someone asks the supervisor to write up what was said. They do — honestly, carefully, and eighteen months late. The note is dated this week." },
          { p: "That note is now worse than no note at all. It tells a tribunal that the company reconstructed its record after the dispute began, and it invites the obvious question about everything else in the file." },
          { h: "What contemporaneous actually requires" },
          { list: [
            "Made at the time, or close enough that nothing turns on the gap.",
            "Dated, including the date it was written if that differs from the date of the conversation.",
            "Factual. What was said, by whom, what was agreed. Not a characterisation of the person.",
            "Known to the employee, wherever the conversation was corrective in nature. A file note the employee has never seen is a weak instrument."
          ]},
          { h: "Why it does not happen" },
          { p: "Not laziness. Supervisors do not document early conversations because documenting feels like escalating, and they are trying to handle something informally and decently. That instinct is correct and the conclusion is wrong — a two-line dated note is not an escalation, and it is the difference between a defensible file and a reconstructed one." },
          { p: "This is the cheapest fix in industrial relations and the one most consistently deferred." }
        ],
        takeaway: "A two-line note written today beats a careful account written eighteen months from now."
      },
      {
        id: "restructuring-readiness",
        category: "Trends",
        date: "March 2026",
        readTime: "6 min",
        title: "Restructuring readiness is a standing capability, not a project",
        excerpt: "Every restructuring we are called into late has the same shape: a sound commercial decision, a compressed timeline, and a selection matrix built in the week it was needed.",
        body: [
          { p: "The commercial decision is rarely the problem. Consolidating sites, migrating a process, resizing a function — these are ordinary decisions taken for ordinary reasons, and they are usually right." },
          { p: "What goes wrong is that the industrial relations work starts when the decision is announced internally, which is typically four to six weeks before it is announced externally. That is not enough time to build a defensible selection matrix, sequence union consultation properly, and brief the line." },
          { h: "What being ready looks like" },
          { list: [
            "Selection criteria that exist before you need them, reviewed against both frameworks if you operate in both countries.",
            "A documented consultation sequence, including who is told what and in which order.",
            "Notification duties understood and owned by a named person, not looked up under pressure.",
            "A line-manager briefing pack that needs updating rather than writing."
          ]},
          { h: "The redeployment trap" },
          { p: "One point worth isolating, because it recurs. A redeployment offer that an employee declines on reasonable grounds is generally still a retrenchment. Where offers involve relocation, grade change or materially different duties, the assumption that redeployment avoids the framework is the single most expensive mistake we see." },
          { p: "Agreeing redeployment criteria with the union before making any offer feels slow. It is consistently the reason an exercise stays an exercise instead of becoming a dispute." }
        ],
        takeaway: "A declined redeployment offer is usually still a retrenchment. Agree the criteria before the first offer."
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
