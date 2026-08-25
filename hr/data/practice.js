// ============================================================
// Foundry HR — content data layer
// Declares window.HR. Must load BEFORE hr/app.js.
//
// NOTE FOR THE SITE OWNER: every figure, case study, client name
// and quote below is placeholder copy for a brand-new firm.
// Replace with verified numbers before the site goes public.
// ============================================================

window.HR = {

  // ---------- Headline proof points (hero + about strip) ----------
  proof: [
    { value: 18,     suffix: "",   label: "Years on industrial shopfloors" },
    { value: 240,    suffix: "+",  label: "Plants, yards & DCs supported" },
    { value: 34000,  suffix: "",   label: "Frontline employees under managed programmes", format: "compact" },
    { value: 21,     suffix: "%",  label: "Average attrition cut in year one" }
  ],

  // ---------- Sectors ----------
  sectors: [
    { id: "manufacturing", name: "Manufacturing & Assembly", note: "Precision, electronics, semicon support, EMS", icon: "gear" },
    { id: "logistics",     name: "Logistics & Warehousing",  note: "3PL, distribution centres, last-mile fleets", icon: "box" },
    { id: "marine",        name: "Marine & Offshore",        note: "Yards, rig repair, fabrication, bunkering", icon: "anchor" },
    { id: "construction",  name: "Construction & Built Environment", note: "Main-cons, M&E, facilities management", icon: "crane" },
    { id: "process",       name: "Process, Chemicals & Energy", note: "Refining, speciality chemicals, utilities", icon: "flask" },
    { id: "food",          name: "Food Production & Cold Chain", note: "Central kitchens, processing, cold storage", icon: "leaf" }
  ],

  // ---------- Services ----------
  services: [
    {
      id: "workforce-strategy",
      name: "Workforce Strategy & Manpower Planning",
      kicker: "Right shape, right shift, right cost",
      summary: "We model the workforce your production plan actually needs — headcount by line and shift, local/foreign mix against quota and levy, and the cost curve for the next four quarters.",
      deliverables: [
        "Shift-level manpower model tied to production volume",
        "Local Qualifying Salary, DRC and levy exposure map",
        "Build / borrow / buy plan per critical role family",
        "12-month hiring and conversion calendar"
      ],
      outcomes: [
        { metric: "-14%", label: "Overtime spend" },
        { metric: "-9%",  label: "Agency reliance" }
      ]
    },
    {
      id: "talent-acquisition",
      name: "Industrial Talent Acquisition",
      kicker: "Shopfloor to plant leadership",
      summary: "Sourcing built for roles that don't respond to job boards — operators, technicians, QA, planners, EHS leads, shift managers and plant heads. We run the funnel, you run the plant.",
      deliverables: [
        "Dedicated industrial sourcing pod, embedded on-site or remote",
        "Trade-tested screening with practical assessments",
        "Work pass strategy and application handling",
        "Weekly funnel reporting: days-to-fill, offer-accept, 90-day survival"
      ],
      outcomes: [
        { metric: "23 days", label: "Median time-to-fill, technician roles" },
        { metric: "91%",     label: "90-day new-hire survival" }
      ]
    },
    {
      id: "industrial-relations",
      name: "Industrial Relations & Union Engagement",
      kicker: "Steady ground before it shakes",
      summary: "Collective agreement cycles, grievance handling, disciplinary frameworks and union partnership — run to keep the line moving and the relationship intact.",
      deliverables: [
        "CA negotiation preparation, costing and mandate papers",
        "Grievance and disciplinary framework aligned to MOM practice",
        "Supervisor briefing packs for change and restructuring",
        "Union and works-committee engagement calendar"
      ],
      outcomes: [
        { metric: "0",     label: "Production days lost across engagements" },
        { metric: "-38%",  label: "Escalated grievances, year one" }
      ]
    },
    {
      id: "payroll-compliance",
      name: "Payroll, CPF & MOM Compliance",
      kicker: "Shift premiums that reconcile",
      summary: "Complex industrial payroll — rotating shifts, OT bands, allowances, incentive schemes — processed accurately, with CPF, SDL, IR8A and levy handled and audit-ready.",
      deliverables: [
        "End-to-end payroll processing with maker-checker controls",
        "CPF, SDL, IR8A/AIS and foreign worker levy administration",
        "Employment Act, OT and rest-day compliance review",
        "Payroll audit pack and variance commentary each cycle"
      ],
      outcomes: [
        { metric: "99.94%", label: "Payslip accuracy rate" },
        { metric: "0",      label: "Statutory late filings" }
      ]
    },
    {
      id: "engagement",
      name: "Frontline Engagement & Retention",
      kicker: "Engagement measured where it pays",
      summary: "Most engagement programmes are designed for people at desks. Ours are designed for people on their feet: short pulses, shift-level results, and fixes owned by the supervisor who can actually make them.",
      deliverables: [
        "Quarterly frontline pulse — 6 questions, under 90 seconds, on a shared kiosk or phone",
        "Results cut by line, shift and supervisor, not just by site",
        "Stay-interview programme for high-risk role families",
        "Recognition and progression ladders operators can see themselves on"
      ],
      outcomes: [
        { metric: "+19 pts", label: "Frontline engagement index" },
        { metric: "-21%",    label: "Voluntary attrition" }
      ]
    },
    {
      id: "frontline-leadership",
      name: "Frontline Leadership Development",
      kicker: "The supervisor is the retention strategy",
      summary: "Your best operator got promoted and was never taught to lead. We build the supervisor layer — coaching conversations, performance handling, safety leadership — in short sessions that fit around shifts.",
      deliverables: [
        "Supervisor capability baseline and gap map",
        "Modular programme delivered in 90-minute shift-friendly blocks",
        "Structured on-the-job coaching with plant managers",
        "SkillsFuture and WSQ funding alignment where eligible"
      ],
      outcomes: [
        { metric: "+27%", label: "Supervisor effectiveness score" },
        { metric: "-31%", label: "Attrition in first 6 months of tenure" }
      ]
    },
    {
      id: "outsourced-hr",
      name: "Outsourced HR & Shared Services",
      kicker: "A full HR function, without the full headcount",
      summary: "For sites between 80 and 800 people that need a real HR function but can't justify one. We operate it — onboarding to offboarding — with a named lead who knows your plant.",
      deliverables: [
        "Named HR business partner with on-site days",
        "Employee lifecycle administration and P-file governance",
        "Policy handbook, SOPs and HRIS setup or clean-up",
        "Monthly people dashboard for the management meeting"
      ],
      outcomes: [
        { metric: "-42%", label: "HR admin cost per employee" },
        { metric: "4 wks", label: "Typical transition to steady state" }
      ]
    },
    {
      id: "safety-culture",
      name: "Safety Culture & Human Factors",
      kicker: "Behaviour, not just paperwork",
      summary: "WSH systems fail at the human layer. We work on reporting culture, fatigue and shift design, and the supervisor behaviours that decide whether a near-miss gets logged or buried.",
      deliverables: [
        "Safety climate survey with psychological-safety indexing",
        "Fatigue and shift-roster risk review",
        "Near-miss reporting relaunch and supervisor response protocol",
        "Contractor and agency workforce induction standards"
      ],
      outcomes: [
        { metric: "3.1x",  label: "Near-miss reporting rate" },
        { metric: "-46%",  label: "Recordable incidents over 24 months" }
      ]
    }
  ],

  // ---------- How an engagement runs ----------
  phases: [
    {
      no: "01", name: "Diagnose", duration: "2–3 weeks",
      body: "We walk the floor across all shifts, pull three years of attrition, OT, grievance and incident data, and interview supervisors and leavers. You get a findings pack with the cost of each problem attached.",
      output: "Diagnostic pack + costed problem list"
    },
    {
      no: "02", name: "Design", duration: "3–4 weeks",
      body: "We agree the two or three outcomes worth chasing this year, design the interventions around your shift pattern, and set the baseline and target for every metric before anything starts.",
      output: "Outcome charter with baselines and targets"
    },
    {
      no: "03", name: "Deploy", duration: "8–12 weeks",
      body: "Our consultants work on-site alongside your line leaders. Nothing is handed over as a document; it is run with your team until it holds without us in the room.",
      output: "Live programmes owned by named plant leaders"
    },
    {
      no: "04", name: "Measure", duration: "Quarterly, ongoing",
      body: "Every quarter we report movement against the charter — including where it hasn't moved and why. Our fee is partly tied to those numbers, so the reporting is deliberately hard to game.",
      output: "Quarterly outcome review + fee reconciliation"
    }
  ],

  // ---------- Case studies ----------
  cases: [
    {
      id: "precision-mfg",
      sector: "Precision Manufacturing",
      headline: "Attrition halved on the night shift at a 600-head precision plant",
      scale: "600 employees · 3 shifts · Tuas",
      challenge: "Night-shift attrition was running at 46% annually against 19% on days. Recruitment was replacing the same twelve seats four times a year, and OT was covering the gap at a premium the plant manager could no longer sign off.",
      intervention: [
        "Stay interviews with 74 night-shift operators before designing anything",
        "Rebuilt the shift-rotation pattern to cut consecutive night blocks from 7 to 4",
        "Trained 11 night supervisors in coaching and performance conversations",
        "Introduced a visible progression ladder from Operator I to Line Technician"
      ],
      results: [
        { value: "-24 pts", label: "Night-shift attrition", note: "46% → 22% over 12 months" },
        { value: "-S$418k", label: "Annual replacement cost", note: "Based on 33% of salary per exit" },
        { value: "-17%",    label: "Overtime spend", note: "Fewer gaps to cover" }
      ],
      quote: { text: "The first thing they did was work a full night shift. That bought them more credibility with my supervisors than any deck would have.", role: "Plant Director, precision components manufacturer" }
    },
    {
      id: "3pl-dc",
      sector: "Logistics & Warehousing",
      headline: "Peak-season ramp of 340 hires without a single missed dock slot",
      scale: "2 distribution centres · 340 seasonal hires · 9 weeks",
      challenge: "A 3PL had lost two retail contracts in consecutive peaks because ramp hiring arrived late and undertrained. Agency dependence had reached 61% of the picking workforce.",
      intervention: [
        "Built a 9-week ramp calendar working backwards from the client's dock schedule",
        "Ran a dedicated sourcing pod with practical picking and RF-scanner assessments",
        "Compressed induction from 3 days to a 4-hour floor-based format",
        "Set a returner scheme so trained seasonal staff came back the following peak"
      ],
      results: [
        { value: "340/340", label: "Ramp positions filled", note: "All before the go-live date" },
        { value: "-29 pts", label: "Agency reliance", note: "61% → 32% of picking workforce" },
        { value: "64%",     label: "Returner rate", note: "Seasonal staff returning next peak" }
      ],
      quote: { text: "We stopped treating peak hiring as an emergency. It's now a calendar item with a named owner and a number attached.", role: "Head of Operations, regional 3PL" }
    },
    {
      id: "marine-yard",
      sector: "Marine & Offshore",
      headline: "A collective agreement renewed with zero days lost",
      scale: "1,200 employees · unionised yard · 18-month CA cycle",
      challenge: "The previous CA cycle had run to the brink of conciliation. Trust between yard management and the branch committee was thin, and supervisors were finding out about changes from the workforce rather than from management.",
      intervention: [
        "Ran costing and mandate papers for three negotiation scenarios before the first session",
        "Established a monthly works committee with a published, tracked action list",
        "Briefed 46 supervisors ahead of every announcement, without exception",
        "Rebuilt the grievance process with a 10-working-day response standard"
      ],
      results: [
        { value: "0",     label: "Production days lost", note: "Across the full cycle" },
        { value: "-38%",  label: "Escalated grievances", note: "Resolved at supervisor level instead" },
        { value: "9 days",label: "Median grievance closure", note: "Against a 10-day standard" }
      ],
      quote: { text: "They understood that the union is not the counterparty to be beaten. Once our supervisors stopped being the last to know, most of the heat went out of it.", role: "General Manager, marine fabrication yard" }
    },
    {
      id: "food-production",
      sector: "Food Production & Cold Chain",
      headline: "Payroll rebuilt after 14 months of shift-premium disputes",
      scale: "480 employees · 24/7 operation · central kitchen",
      challenge: "Rotating shift premiums, public-holiday rates and rest-day OT were being calculated in three different spreadsheets. Payslip queries were consuming two full days of HR time every cycle and eroding trust in every other people initiative.",
      intervention: [
        "Mapped every allowance and premium against the Employment Act and the CA",
        "Rebuilt payroll rules in the HRIS with maker-checker controls at each run",
        "Cleared the 14-month backlog of disputed claims within one cycle",
        "Published a plain-English payslip guide in four languages"
      ],
      results: [
        { value: "99.94%", label: "Payslip accuracy", note: "From 96.1% at baseline" },
        { value: "-87%",   label: "Payroll queries per cycle", note: "Two HR days returned monthly" },
        { value: "+11 pts",label: "Trust-in-management index", note: "Next quarterly pulse" }
      ],
      quote: { text: "Nobody believes your engagement survey while their payslip is wrong. Fixing pay first was the right call.", role: "HR Director, food production group" }
    }
  ],

  // ---------- Engagement & retention diagnostic ----------
  diagnostic: {
    intro: "Eight questions, about two minutes. You get a maturity band and the two or three things worth doing first.",
    questions: [
      {
        q: "How do you currently know what your frontline workforce thinks?",
        options: [
          { t: "We don't ask formally", s: 0 },
          { t: "An annual survey, mostly answered by office staff", s: 1 },
          { t: "A regular survey the frontline actually completes", s: 2 },
          { t: "Frequent pulses, reported down to shift and supervisor level", s: 3 }
        ]
      },
      {
        q: "Can you state your voluntary attrition rate by shift and role family?",
        options: [
          { t: "Not without a manual exercise", s: 0 },
          { t: "Site-level total only", s: 1 },
          { t: "By department, updated periodically", s: 2 },
          { t: "By shift, supervisor and role family, monthly", s: 3 }
        ]
      },
      {
        q: "What happens when a good operator resigns?",
        options: [
          { t: "We process the exit and start recruiting", s: 0 },
          { t: "An exit interview, filed and rarely reviewed", s: 1 },
          { t: "Exit data reviewed quarterly by HR", s: 2 },
          { t: "Stay interviews before it gets to resignation", s: 3 }
        ]
      },
      {
        q: "How were your frontline supervisors prepared to lead?",
        options: [
          { t: "Promoted on technical skill, no leadership training", s: 0 },
          { t: "A one-off induction when they were promoted", s: 1 },
          { t: "Structured training, refreshed occasionally", s: 2 },
          { t: "Ongoing programme with coaching from plant leadership", s: 3 }
        ]
      },
      {
        q: "How confident are you in payroll accuracy for shift premiums and OT?",
        options: [
          { t: "Queries every cycle, and we often find errors", s: 0 },
          { t: "Occasional disputes we resolve case by case", s: 1 },
          { t: "Stable, with an audit trail", s: 2 },
          { t: "Reconciled with maker-checker controls and near-zero queries", s: 3 }
        ]
      },
      {
        q: "How is your relationship with the union or works committee?",
        options: [
          { t: "Adversarial, or we only meet when there's a problem", s: 0 },
          { t: "Correct but transactional", s: 1 },
          { t: "Regular structured engagement", s: 2 },
          { t: "Partnership with a tracked joint agenda", s: 3 },
          { t: "Not applicable — non-unionised site", s: 2 }
        ]
      },
      {
        q: "Do near-misses get reported on your floor?",
        options: [
          { t: "Rarely — people worry about the consequences", s: 0 },
          { t: "Some, mostly the ones that can't be hidden", s: 1 },
          { t: "Reasonable reporting rate, followed up", s: 2 },
          { t: "High reporting, treated as a leading indicator", s: 3 }
        ]
      },
      {
        q: "Does your management meeting see people metrics alongside output metrics?",
        options: [
          { t: "No — people topics come up when there's an issue", s: 0 },
          { t: "An HR update, mostly headcount", s: 1 },
          { t: "A people dashboard reviewed monthly", s: 2 },
          { t: "People metrics carry targets and owners like any other KPI", s: 3 }
        ]
      }
    ],
    bands: [
      {
        min: 0, max: 8, name: "Exposed",
        verdict: "Your people system is running on the goodwill of individuals. One supervisor leaving, one payroll dispute or one contract ramp could destabilise output.",
        recommend: ["payroll-compliance", "engagement", "frontline-leadership"]
      },
      {
        min: 9, max: 14, name: "Reactive",
        verdict: "You find out about people problems after they cost you something. The data exists but arrives too late to change the outcome.",
        recommend: ["engagement", "frontline-leadership", "workforce-strategy"]
      },
      {
        min: 15, max: 19, name: "Managed",
        verdict: "The fundamentals are stable. The gains now sit in supervisor capability and in tying people metrics to production outcomes.",
        recommend: ["frontline-leadership", "workforce-strategy", "safety-culture"]
      },
      {
        min: 20, max: 24, name: "Leading",
        verdict: "You run people the way you run production. The remaining upside is in predictive workforce planning and deepening safety and IR maturity.",
        recommend: ["workforce-strategy", "safety-culture", "industrial-relations"]
      }
    ]
  },

  // ---------- Credentials ----------
  credentials: [
    { label: "Practice leadership", value: "Ex-plant HR directors and IR practitioners, not career consultants" },
    { label: "Coverage", value: "Singapore, Malaysia, Vietnam, Indonesia and Thailand operations" },
    { label: "Compliance", value: "Employment Act, CPF, MOM work pass and WSH frameworks" },
    { label: "Commercial model", value: "Fixed retainer with 15–30% tied to agreed outcome metrics" },
    { label: "Programme languages", value: "English, Mandarin, Malay, Tamil and Bengali floor delivery" },
    { label: "Data", value: "Your HRIS or ours — we do not require a system change to start" }
  ],

  // ---------- Testimonials ----------
  testimonials: [
    { text: "They quoted our own attrition number back to us in the first meeting, with the cost attached. Nobody had done that before.", name: "Operations Director", org: "Electronics manufacturer, 900 employees" },
    { text: "The quarterly review includes what didn't work. That's rare enough that we now run our internal reporting the same way.", name: "Group HR Director", org: "Logistics group, 5 sites" },
    { text: "Our supervisors stopped being the last to know. Everything else followed from that.", name: "General Manager", org: "Marine fabrication yard" }
  ]
};
