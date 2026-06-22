import type { ScenarioData } from "../types/evaluation";

type ObjectiveId = "growth" | "retention" | "monetization" | "marketplace" | "trust" | "expansion";

type ScenarioContext = Pick<ScenarioData, "context" | "constraints" | "stakeholders" | "objectives">;

const scenarioContexts: Record<string, Record<ObjectiveId, ScenarioContext>> = {

  // ─── SPOTIFY ────────────────────────────────────────────────────────────────
  spotify: {
    growth: {
      context: {
        financials: [
          { label: "MAU (Global)", value: "612M", delta: "+3% QoQ" },
          { label: "Premium Revenue", value: "$3.1B", delta: "+2% YoY" },
          { label: "Free Tier MAU", value: "441M", delta: "+0.8% QoQ" },
          { label: "New Market MAU", value: "38M", delta: "+1% QoQ" },
        ],
        metrics: [
          { label: "MAU Growth QoQ", value: "3%", status: "concern" },
          { label: "Free Tier DAU/MAU", value: "0.62", status: "good" },
          { label: "Premium Conversion", value: "28%", status: "flat" },
          { label: "Channel CAC (Paid)", value: "$4.20", status: "concern" },
        ],
      },
      constraints: [
        "Engineering capacity: 2 squads available next quarter",
        "Cannot lower Premium price below $9.99 in Tier 1 markets",
        "Label partnerships restrict exclusivity plays",
        "Brand spend budget frozen for Q3",
      ],
      stakeholders: [
        { name: "CEO", concern: "MAU growth must reaccelerate before next earnings call" },
        { name: "Growth Team", concern: "Paid channel CAC is rising, organic referral has stalled" },
        { name: "Label Partners", concern: "Concerned about free tier expansion cannibalizing Premium" },
        { name: "Finance", concern: "Growth investment ROI must be demonstrated within 2 quarters" },
      ],
      objectives: [
        "Diagnose whether the MAU slowdown is market saturation, product, or channel",
        "Identify 2–3 growth levers that don't cannibalize Premium conversion",
        "Propose a prioritized growth strategy with clear sequencing",
        "Define the metrics you would track to validate the approach",
        "Articulate key tradeoffs and risks in your strategy",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Premium Subscribers", value: "171M", delta: "+1% QoQ" },
          { label: "Monthly Churn (18–24)", value: "6.2%", delta: "+18% YoY" },
          { label: "ARPU (Premium)", value: "$5.92", delta: "-3% YoY" },
          { label: "Reactivation Rate", value: "11%", delta: "-2% YoY" },
        ],
        metrics: [
          { label: "18–24 Cohort Churn", value: "6.2%", status: "concern" },
          { label: "Month 3–5 Drop-off", value: "38%", status: "concern" },
          { label: "Discover Weekly Usage", value: "31%", status: "flat" },
          { label: "Offline Play Usage", value: "19%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot lower Premium price below $9.99 in Tier 1 markets (label contracts)",
        "Podcast content is not behind paywall — structural leadership decision",
        "Last 3 paywall experiments were statistically inconclusive",
        "Engineering capacity: 2 squads available next quarter",
      ],
      stakeholders: [
        { name: "CEO / Leadership", concern: "Revenue growth acceleration before next earnings" },
        { name: "Label Partners", concern: "Protecting per-stream royalties and exclusivity windows" },
        { name: "Engineering", concern: "Prioritization clarity — current roadmap is fractured" },
        { name: "Marketing", concern: "Attribution — unclear if churn is product or channel problem" },
      ],
      objectives: [
        "Diagnose why 18–24 cohort churns in months 3–5 specifically",
        "Identify 2–3 structural drivers of churn with supporting evidence",
        "Propose a retention intervention with clear priority order",
        "Define leading indicators you would track before retention moves",
        "Articulate the key tradeoffs and risks in your approach",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Premium Conversion", value: "28%", delta: "flat 3 quarters" },
          { label: "Free Tier Engagement", value: "+12% QoQ", delta: "DAU/MAU up" },
          { label: "ARPU (Premium)", value: "$5.92", delta: "-3% YoY" },
          { label: "Ad Revenue (Free)", value: "$412M", delta: "+8% YoY" },
        ],
        metrics: [
          { label: "Free→Premium Conv.", value: "28%", status: "flat" },
          { label: "Paywall Experiments", value: "3 run", status: "concern" },
          { label: "Free DAU/MAU", value: "0.62", status: "good" },
          { label: "Premium Churn", value: "4.1%", status: "concern" },
        ],
      },
      constraints: [
        "Cannot lower Premium price below $9.99 in Tier 1 markets",
        "3 paywall experiments in 6 months — all statistically inconclusive",
        "Engineering capacity: 2 squads available",
        "Label contracts restrict bundling with third-party services",
      ],
      stakeholders: [
        { name: "CEO", concern: "Premium conversion must move — free tier engagement is not monetizing" },
        { name: "Label Partners", concern: "Want higher per-stream payouts tied to Premium growth" },
        { name: "Ad Sales Team", concern: "Concerned monetization push will cannibalize ad inventory" },
        { name: "Finance", concern: "ARPU compression is a long-term margin risk" },
      ],
      objectives: [
        "Diagnose why conversion is flat despite strong free engagement",
        "Identify the broken step in the Free→Premium value exchange",
        "Propose a monetization strategy beyond paywall experiments",
        "Define metrics to track conversion health over 6 weeks",
        "Articulate what you are explicitly NOT doing and why",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Podcast Ad Revenue", value: "$412M", delta: "+8% YoY" },
          { label: "Apple Podcasts CPM", value: "$28", delta: "vs Spotify $17" },
          { label: "Creator Payouts", value: "$2.1B", delta: "+3% YoY" },
          { label: "Podcast Show Count", value: "5M+", delta: "+22% YoY" },
        ],
        metrics: [
          { label: "Podcast CPM Gap vs Apple", value: "40%", status: "concern" },
          { label: "Creator Retention (YoY)", value: "71%", status: "concern" },
          { label: "Podcast Listener DAU", value: "0.41", status: "flat" },
          { label: "Exclusive Show Count", value: "14", status: "flat" },
        ],
      },
      constraints: [
        "Cannot match Apple's CPM immediately — advertiser base is smaller",
        "Anchor exclusives (Joe Rogan) are costly and one-sided",
        "Creator tools budget approved for $8M next quarter",
        "Cannot change royalty structure for music without label consent",
      ],
      stakeholders: [
        { name: "Podcast Creators", concern: "CPM gap vs Apple is making Spotify a secondary platform" },
        { name: "Advertisers", concern: "Spotify targeting data is less rich than Apple's" },
        { name: "Music Label Partners", concern: "Podcast investment feels like prioritization away from music" },
        { name: "Engineering", concern: "Creator tools are underfunded vs. listener-side features" },
      ],
      objectives: [
        "Diagnose why podcast monetization lags Apple Podcasts structurally",
        "Identify whether the gap is supply, demand, or product",
        "Propose a creator monetization strategy with clear priority order",
        "Define metrics for a healthy two-sided podcast marketplace",
        "Articulate the key risks and what you would stop doing",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Independent Label Share", value: "18%", delta: "-3% YoY" },
          { label: "Creator Trust NPS", value: "28", delta: "-22 pts YoY" },
          { label: "Press Mentions (Negative)", value: "340", delta: "+180% QoQ" },
          { label: "Artist Withdrawals", value: "12 major", delta: "last 90 days" },
        ],
        metrics: [
          { label: "Creator Trust NPS", value: "28", status: "concern" },
          { label: "Indie Label Stream Share", value: "18%", status: "concern" },
          { label: "Algorithm Transparency Score", value: "Low", status: "concern" },
          { label: "Listener Awareness of Issue", value: "34%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot disclose algorithm weights — competitive and contractual reasons",
        "Major label contracts include promotional placement obligations",
        "PR response must be approved by legal before publication",
        "Any algorithm change affects $2B+ in royalty distribution",
      ],
      stakeholders: [
        { name: "Independent Artists", concern: "Algorithm suppression accusation — want transparency" },
        { name: "Major Labels", concern: "Any algorithm change that reduces their placement is unacceptable" },
        { name: "Legal Team", concern: "Public statements could constitute admission of liability" },
        { name: "Listeners", concern: "Beginning to question if Spotify surfaces the best music" },
      ],
      objectives: [
        "Diagnose the root cause — is this an algorithm problem or a perception problem?",
        "Identify what Spotify can credibly commit to without legal exposure",
        "Propose a trust restoration strategy for the creator community",
        "Define metrics for creator trust and algorithm fairness",
        "Articulate what you cannot do and why, and the risks of inaction",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "SEA Market MAU", value: "38M", delta: "+1% QoQ" },
          { label: "SEA ARPU", value: "$1.20", delta: "vs $5.92 global" },
          { label: "LatAm Expansion Cost", value: "$180M", delta: "18-month payback" },
          { label: "SEA Competitor Share", value: "61%", delta: "Joox + local" },
        ],
        metrics: [
          { label: "SEA Premium Conv.", value: "6%", status: "concern" },
          { label: "Local Content Share", value: "22%", status: "concern" },
          { label: "Price Sensitivity Index", value: "High", status: "concern" },
          { label: "LatAm Playbook Fit", value: "Low", status: "flat" },
        ],
      },
      constraints: [
        "LatAm playbook (price localization + local content) is not translating to SEA",
        "Label contracts for local SEA content require separate negotiations",
        "Engineering localization capacity: 1 squad for 2 quarters",
        "Telco bundle partnerships take 6–9 months to close",
      ],
      stakeholders: [
        { name: "Regional GM (SEA)", concern: "LatAm playbook doesn't fit SEA's telco-dominated distribution" },
        { name: "Label Partners", concern: "Local SEA content licensing is complex and costly" },
        { name: "Finance", concern: "SEA payback period must be under 24 months" },
        { name: "Product", concern: "Localization features are deprioritized vs global roadmap" },
      ],
      objectives: [
        "Diagnose why the LatAm playbook is not working in SEA",
        "Identify the 2–3 structural differences that require a different approach",
        "Propose a market entry strategy for SEA with clear sequencing",
        "Define the metrics for a successful SEA expansion",
        "Articulate what you would stop doing from the LatAm playbook",
      ],
    },
  },

  // ─── NETFLIX ────────────────────────────────────────────────────────────────
  netflix: {
    growth: {
      context: {
        financials: [
          { label: "Global Subscribers", value: "270M", delta: "+5% YoY" },
          { label: "Revenue", value: "$9.8B", delta: "+15% YoY" },
          { label: "Ad-Supported Tier MAU", value: "40M", delta: "new tier" },
          { label: "Password Sharing Revenue", value: "+$900M", delta: "post-crackdown" },
        ],
        metrics: [
          { label: "Subscriber Growth", value: "5% YoY", status: "flat" },
          { label: "Ad Tier Adoption", value: "15%", status: "flat" },
          { label: "Churn Rate", value: "2.4%", status: "good" },
          { label: "Content ROI", value: "Mixed", status: "concern" },
        ],
      },
      constraints: [
        "Password sharing crackdown has largely played out — one-time lift is exhausted",
        "Content budget: $17B annually, already committed for next 18 months",
        "Ad tier requires significant sales infrastructure buildout",
        "Streaming market in US/Europe is near saturation",
      ],
      stakeholders: [
        { name: "Board", concern: "Next growth vector after password sharing lift is unclear" },
        { name: "Content Team", concern: "Content budget allocation is under scrutiny for ROI" },
        { name: "Ad Sales", concern: "Ad tier CPM is below target — advertiser demand is soft" },
        { name: "Product", concern: "Feature differentiation vs Disney+ and HBO Max is narrowing" },
      ],
      objectives: [
        "Identify the primary growth vector for the next 3 years post-password sharing",
        "Diagnose whether ad tier, gaming, or live content is the right bet",
        "Propose a prioritized growth strategy with investment sequencing",
        "Define the metrics that would validate the strategy is working",
        "Articulate the key risks and what competitors could do to disrupt",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Monthly Churn", value: "2.4%", delta: "+0.3% YoY" },
          { label: "Content Spend", value: "$17B", delta: "flat YoY" },
          { label: "Avg Revenue Per User", value: "$17.50", delta: "+8% YoY" },
          { label: "Cancellation Rate Post-Price Hike", value: "4.1%", delta: "spike" },
        ],
        metrics: [
          { label: "Monthly Churn", value: "2.4%", status: "concern" },
          { label: "Post-Price Hike Churn", value: "4.1%", status: "concern" },
          { label: "Content Completion Rate", value: "58%", status: "flat" },
          { label: "Weekly Active Rate", value: "71%", status: "good" },
        ],
      },
      constraints: [
        "Cannot roll back recent price increases — financial commitments made",
        "Content budget locked for 18 months",
        "Cannot offer personalized pricing at scale without system rebuild",
        "Pause/hold feature would require billing system changes",
      ],
      stakeholders: [
        { name: "CFO", concern: "Churn spike post-price hike is threatening revenue guidance" },
        { name: "Content", concern: "Argues retention is a content quality issue, not product" },
        { name: "Product", concern: "Needs clearer signal on which features drive retention" },
        { name: "Marketing", concern: "Win-back campaigns are expensive and have low conversion" },
      ],
      objectives: [
        "Diagnose whether churn is driven by price, content gaps, or product experience",
        "Identify the highest-leverage retention interventions available now",
        "Propose a retention strategy that works within current constraints",
        "Define the leading indicators you would monitor weekly",
        "Articulate what a skeptic would say and how you would respond",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Ad Tier Revenue", value: "$1.2B", delta: "yr 1 actuals" },
          { label: "Ad CPM", value: "$29", delta: "vs $45 target" },
          { label: "Premium Tier ARPU", value: "$22.99", delta: "highest tier" },
          { label: "Gaming Revenue", value: "$0", delta: "no monetization yet" },
        ],
        metrics: [
          { label: "Ad Tier CPM vs Target", value: "-36%", status: "concern" },
          { label: "Ad Tier Fill Rate", value: "71%", status: "concern" },
          { label: "Gaming MAU", value: "1.7%", status: "concern" },
          { label: "Tier Mix (Ad vs Premium)", value: "15/85", status: "flat" },
        ],
      },
      constraints: [
        "Ad sales team is small — hired 200 people vs. YouTube's 10,000",
        "Gaming investments made but no monetization model defined",
        "Cannot raise prices again for 12 months — board directive",
        "Ad targeting limited by data privacy regulations in EU",
      ],
      stakeholders: [
        { name: "CFO", concern: "Ad tier CPM must reach $40+ to justify the infrastructure cost" },
        { name: "Ad Sales", concern: "Competing with YouTube and CTV on CPM is a losing battle" },
        { name: "Gaming Team", concern: "Need a monetization model to justify further investment" },
        { name: "Content", concern: "Ad-supported content creates pressure on premium originals" },
      ],
      objectives: [
        "Diagnose why ad CPM is 36% below target",
        "Identify the highest-leverage monetization levers beyond subscriptions",
        "Propose a monetization architecture for the next 2 years",
        "Define the metrics for a healthy ad business",
        "Articulate what you would stop investing in and why",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Creator Fund", value: "$0", delta: "no fund exists" },
          { label: "Licensed Content Spend", value: "$6B", delta: "of $17B total" },
          { label: "Original Content ROI", value: "Mixed", delta: "few breakouts" },
          { label: "Third-Party Distribution", value: "None", delta: "walled garden" },
        ],
        metrics: [
          { label: "Content Hit Rate", value: "12%", status: "concern" },
          { label: "Licensed vs Original Mix", value: "35/65", status: "flat" },
          { label: "Creator Relationships", value: "Studio-only", status: "flat" },
          { label: "UGC/Indie Content", value: "0%", status: "flat" },
        ],
      },
      constraints: [
        "Opening to third-party creators conflicts with premium brand positioning",
        "Content moderation at scale requires significant investment",
        "Studio relationships may be threatened by direct creator access",
        "Regulatory scrutiny on market dominance in streaming",
      ],
      stakeholders: [
        { name: "Studio Partners", concern: "Direct creator access threatens their role as intermediaries" },
        { name: "Content Team", concern: "Quality control is impossible at creator-scale volume" },
        { name: "Legal", concern: "IP and liability exposure with user-generated content" },
        { name: "Product", concern: "Discovery algorithm not designed for long-tail content" },
      ],
      objectives: [
        "Assess whether Netflix should build a creator marketplace",
        "Identify the structural differences vs YouTube's model",
        "Propose a supply strategy that improves content ROI",
        "Define what a healthy content ecosystem looks like for Netflix",
        "Articulate the risks of action vs. inaction on creator access",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Content Removals (YTD)", value: "23 titles", delta: "after controversy" },
          { label: "Brand Safety Incidents", value: "4", delta: "last 12 months" },
          { label: "Subscriber Impact", value: "-1.2M", delta: "post-controversy" },
          { label: "Advertiser Pullbacks", value: "8 brands", delta: "in ad tier" },
        ],
        metrics: [
          { label: "Brand Trust Score", value: "-12 pts", status: "concern" },
          { label: "Advertiser Retention", value: "71%", status: "concern" },
          { label: "Content Policy Clarity", value: "Low", status: "concern" },
          { label: "Creator Confidence", value: "Declining", status: "concern" },
        ],
      },
      constraints: [
        "Content decisions are decentralized — regional teams have autonomy",
        "Cannot censor creative content without creator contract implications",
        "Advertiser contracts include brand safety guarantees",
        "Public content policy changes attract regulatory attention",
      ],
      stakeholders: [
        { name: "Advertisers", concern: "Brand safety incidents are making ad tier placement risky" },
        { name: "Creators", concern: "Uncertainty about what content Netflix will pull after release" },
        { name: "Subscribers", concern: "Conflicted on controversial content — both sides vocal" },
        { name: "Legal / Policy", concern: "Content decisions have regulatory implications in 50+ markets" },
      ],
      objectives: [
        "Diagnose whether the trust issue is content policy, enforcement, or communication",
        "Propose a framework for consistent content decisions across markets",
        "Define what Netflix owes creators vs. advertisers vs. subscribers",
        "Identify the leading indicators of trust health",
        "Articulate the tradeoffs between creative freedom and brand safety",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "India Subscribers", value: "9M", delta: "vs 500M internet users" },
          { label: "India ARPU", value: "$2.80", delta: "vs $17.50 global" },
          { label: "Local Content Investment", value: "$400M", delta: "committed" },
          { label: "Hotstar Market Share (India)", value: "54%", delta: "dominant" },
        ],
        metrics: [
          { label: "India Penetration", value: "1.8%", status: "concern" },
          { label: "Local Content ROI", value: "Low", status: "concern" },
          { label: "Price Sensitivity", value: "Very High", status: "concern" },
          { label: "Mobile-Only Users", value: "78%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot match Hotstar's cricket rights — too expensive",
        "ARPU economics require 8M+ subscribers to justify local content investment",
        "Mobile-first product requires significant engineering adaptation",
        "Regulatory content requirements differ from global standards",
      ],
      stakeholders: [
        { name: "Regional GM (India)", concern: "Global product and pricing don't fit Indian market realities" },
        { name: "Finance", concern: "India payback period is 5+ years at current trajectory" },
        { name: "Content", concern: "Local content investment is high but ROI is unclear" },
        { name: "Product", concern: "Mobile-first requirements conflict with global product roadmap" },
      ],
      objectives: [
        "Diagnose why Netflix is underperforming in India despite investment",
        "Identify the 2–3 structural barriers to growth",
        "Propose a market strategy that can reach profitability",
        "Define the metrics for India expansion success",
        "Articulate what Netflix must stop doing from its global playbook",
      ],
    },
  },

  // ─── AIRBNB ─────────────────────────────────────────────────────────────────
  airbnb: {
    growth: {
      context: {
        financials: [
          { label: "Experiences GMV", value: "$400M", delta: "flat 2 years" },
          { label: "Host Supply Growth", value: "+32% YoY", delta: "demand not following" },
          { label: "Core Nights Revenue", value: "$9.9B", delta: "+11% YoY" },
          { label: "Experiences Take Rate", value: "20%", delta: "vs 14% nights" },
        ],
        metrics: [
          { label: "Experiences Demand Growth", value: "2% YoY", status: "concern" },
          { label: "Host Supply Growth", value: "32% YoY", status: "good" },
          { label: "Experience Booking Rate", value: "8%", status: "concern" },
          { label: "Cross-sell (Nights→Exp)", value: "4%", status: "concern" },
        ],
      },
      constraints: [
        "Engineering focused on core nights product — limited Experiences squad",
        "Host supply is growing but demand side is not responding to current marketing",
        "Cannot subsidize experience pricing without margin impact",
        "Experiences product has not had a major feature update in 18 months",
      ],
      stakeholders: [
        { name: "CEO", concern: "Experiences was a $1B GMV bet — it has stalled at $400M" },
        { name: "Experience Hosts", concern: "Bookings are too unpredictable to justify offering experiences" },
        { name: "Guests", concern: "Discovery of experiences during booking flow is too weak" },
        { name: "Finance", concern: "Experiences unit economics are worse than core nights" },
      ],
      objectives: [
        "Diagnose why Experiences demand is not keeping pace with supply",
        "Identify whether the problem is discovery, trust, pricing, or product",
        "Propose a demand-side strategy with clear priority order",
        "Define metrics for a healthy two-sided experiences marketplace",
        "Articulate what you would stop doing from the current approach",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Superhost GMV", value: "38% of total", delta: "declining" },
          { label: "Superhost Listings (YoY)", value: "-28%", delta: "fewer nights" },
          { label: "Host Acquisition Cost", value: "$340", delta: "+22% YoY" },
          { label: "Host Lifetime Value", value: "$8,200", delta: "-11% YoY" },
        ],
        metrics: [
          { label: "Superhost Night Decline", value: "-28% YoY", status: "concern" },
          { label: "Host NPS", value: "34", status: "concern" },
          { label: "New Host Activation Rate", value: "41%", status: "concern" },
          { label: "Host Support CSAT", value: "61%", status: "concern" },
        ],
      },
      constraints: [
        "Cannot increase host payout percentage without take rate impact",
        "Host support team is understaffed — 4-day average response time",
        "Regulatory pressure in key markets limiting short-term rental supply",
        "Superhost benefits program has not changed in 3 years",
      ],
      stakeholders: [
        { name: "Superhosts", concern: "Platform fees are rising, support is slow, benefits feel stale" },
        { name: "Finance", concern: "Host acquisition costs are rising as retention falls" },
        { name: "Policy Team", concern: "Regulatory pressure in cities is reducing host viability" },
        { name: "Product", concern: "Host tools are underfunded vs. guest-side features" },
      ],
      objectives: [
        "Diagnose why superhosts are listing fewer nights year over year",
        "Identify the top 2–3 drivers of host disengagement",
        "Propose a host retention strategy with sequenced interventions",
        "Define the leading indicators of host health",
        "Articulate the tradeoffs between host and guest investment",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Take Rate", value: "14%", delta: "flat 4 years" },
          { label: "Total GMV", value: "$73B", delta: "+11% YoY" },
          { label: "Competitor Take Rate (VRBO)", value: "8%", delta: "lower host fees" },
          { label: "Ancillary Revenue", value: "$180M", delta: "2% of GMV" },
        ],
        metrics: [
          { label: "Take Rate vs Peers", value: "14% vs 8%", status: "concern" },
          { label: "Ancillary Attach Rate", value: "6%", status: "concern" },
          { label: "Dynamic Pricing Adoption", value: "31%", status: "flat" },
          { label: "Host Fee Sensitivity", value: "High", status: "concern" },
        ],
      },
      constraints: [
        "Take rate increase would accelerate host migration to VRBO",
        "Dynamic pricing tool exists but adoption is low",
        "Insurance and experiences are ancillary but not scaled",
        "Hosts set their own prices — Airbnb cannot mandate dynamic pricing",
      ],
      stakeholders: [
        { name: "CFO", concern: "Take rate has been flat for 4 years — there is margin being left behind" },
        { name: "Hosts", concern: "Any fee increase will push them to list on VRBO simultaneously" },
        { name: "Finance", concern: "Ancillary revenue is undermonetized vs. hotel comparable" },
        { name: "Product", concern: "Dynamic pricing tool needs significant UX improvement" },
      ],
      objectives: [
        "Diagnose why take rate and ancillary revenue have been flat",
        "Identify monetization levers that don't alienate hosts",
        "Propose a monetization evolution for the next 2 years",
        "Define the metrics for monetization health",
        "Articulate the risk of inaction on take rate vs. the risk of action",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Top 12 Market GMV Share", value: "60%", delta: "from 8% of hosts" },
          { label: "Long-Tail Host GMV", value: "$29B", delta: "40% of total" },
          { label: "Supply Concentration Risk", value: "High", delta: "regulatory target" },
          { label: "New Host Listings (YoY)", value: "+18%", delta: "mostly long-tail" },
        ],
        metrics: [
          { label: "Supply Concentration", value: "8% hosts = 60% GMV", status: "concern" },
          { label: "Long-tail Booking Rate", value: "34%", status: "concern" },
          { label: "Market HHI Score", value: "High", status: "concern" },
          { label: "New Host Success Rate", value: "41%", status: "concern" },
        ],
      },
      constraints: [
        "Cannot force superhosts to reduce listing counts — supply would leave",
        "Regulatory pressure in top markets targeting concentration",
        "Long-tail hosts have lower quality scores — can't boost without affecting guest experience",
        "Algorithm changes affect $73B in GMV distribution",
      ],
      stakeholders: [
        { name: "Regulators", concern: "Concentration in top markets is a housing availability issue" },
        { name: "Superhosts", concern: "Algorithm changes that reduce their visibility are unacceptable" },
        { name: "New Hosts", concern: "Too hard to get first bookings — discovery is stacked against them" },
        { name: "Guests", concern: "Top market supply is expensive — long-tail quality is inconsistent" },
      ],
      objectives: [
        "Diagnose the root cause and risks of supply concentration",
        "Identify interventions that improve marketplace health without losing superhosts",
        "Propose a supply diversity strategy with clear sequencing",
        "Define the metrics for a healthy, balanced marketplace",
        "Articulate the tradeoffs between quality and diversity",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "First-Time Guest NPS", value: "41", delta: "-22 pts YoY" },
          { label: "Trust-Related Cancellations", value: "8%", delta: "+3% YoY" },
          { label: "Safety Incident Rate", value: "0.04%", delta: "absolute, but viral" },
          { label: "Insurance Claims (YTD)", value: "$48M", delta: "+18% YoY" },
        ],
        metrics: [
          { label: "First-Time Guest NPS", value: "41", status: "concern" },
          { label: "Trust-Related Cancellations", value: "8%", status: "concern" },
          { label: "Verification Completion", value: "61%", status: "concern" },
          { label: "Review Response Rate", value: "44%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot mandate property inspections at scale — too costly",
        "Review system changes affect host NPS and listing supply",
        "AirCover insurance is already a significant cost center",
        "Privacy regulations limit guest verification depth",
      ],
      stakeholders: [
        { name: "First-Time Guests", concern: "Don't know if the listing will match photos — trust is low" },
        { name: "Hosts", concern: "Stricter verification is making listing harder and slower" },
        { name: "Legal", concern: "Safety incidents create liability exposure in multiple jurisdictions" },
        { name: "PR / Comms", concern: "Viral incidents cause outsized reputational damage" },
      ],
      objectives: [
        "Diagnose whether the NPS decline is a product, policy, or communication problem",
        "Identify the highest-leverage trust interventions for first-time guests",
        "Propose a trust strategy that works for both guests and hosts",
        "Define the metrics for platform trust health",
        "Articulate what you cannot do and why, and the cost of inaction",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "Corporate Travel TAM", value: "$150B", delta: "addressable" },
          { label: "Current Biz Travel Rev", value: "$800M", delta: "4% of GMV" },
          { label: "Enterprise Procurement Cycle", value: "9–18 months", delta: "vs 1 day consumer" },
          { label: "Competitor (Booking for Business)", value: "$4.2B", delta: "in corp travel" },
        ],
        metrics: [
          { label: "Business Travel Share", value: "4% of GMV", status: "concern" },
          { label: "Enterprise Contract Win Rate", value: "12%", status: "concern" },
          { label: "Compliance Feature Gap", value: "High", status: "concern" },
          { label: "Corporate Account Retention", value: "54%", status: "concern" },
        ],
      },
      constraints: [
        "Enterprise procurement requires invoicing, policy controls, and legal contracts",
        "Current product has no corporate travel management features",
        "Sales cycle is 9–18 months vs. consumer's immediate conversion",
        "Brand is associated with leisure — corporate trust is low",
      ],
      stakeholders: [
        { name: "Enterprise Procurement", concern: "No expense management integration, no policy controls" },
        { name: "Finance", concern: "Corporate travel could diversify revenue but requires large upfront investment" },
        { name: "Product", concern: "Corporate features conflict with consumer simplicity focus" },
        { name: "Legal", concern: "Enterprise contracts create liability obligations Airbnb hasn't faced before" },
      ],
      objectives: [
        "Assess the opportunity size and entry barriers in corporate travel",
        "Identify the 2–3 product gaps blocking enterprise adoption",
        "Propose an entry strategy with clear sequencing and investment",
        "Define the metrics for a successful corporate travel business",
        "Articulate the risks of the enterprise segment vs. doubling down on consumer",
      ],
    },
  },

  // ─── UBER ───────────────────────────────────────────────────────────────────
  uber: {
    growth: {
      context: {
        financials: [
          { label: "NA Rides Revenue", value: "$8.2B", delta: "+2% YoY" },
          { label: "Lyft Market Share Recovery", value: "+4pts", delta: "in 3 cities" },
          { label: "Uber One Subscribers", value: "19M", delta: "+22% YoY" },
          { label: "Driver Supply (NA)", value: "1.4M", delta: "-3% QoQ" },
        ],
        metrics: [
          { label: "NA Ride Growth", value: "2% YoY", status: "concern" },
          { label: "Lyft Share Recovery", value: "+4pts", status: "concern" },
          { label: "Driver Utilization (Peak)", value: "71%", status: "good" },
          { label: "Surge Frequency", value: "+18% QoQ", status: "concern" },
        ],
      },
      constraints: [
        "Driver supply has contracted 3% QoQ — cannot grow rides without more drivers",
        "Cannot price below Lyft in all markets without margin impact",
        "Uber One membership growth is strong but unit economics are under pressure",
        "Regulatory environment in 3 key cities is restricting driver onboarding",
      ],
      stakeholders: [
        { name: "CEO", concern: "Lyft recovery in key cities is a strategic threat requiring a response" },
        { name: "Driver Operations", concern: "Driver supply is the binding constraint on ride growth" },
        { name: "Finance", concern: "Growth investments must not compress Rides margin below 18%" },
        { name: "Regulatory Affairs", concern: "Driver classification battles are affecting supply in key markets" },
      ],
      objectives: [
        "Diagnose whether the NA growth slowdown is supply, demand, or competitive",
        "Identify the offensive strategy to recover share in the 3 Lyft-recovering cities",
        "Propose a growth plan with clear resource prioritization",
        "Define the metrics that would confirm the strategy is working",
        "Articulate what you would NOT do and why",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Uber Black Revenue", value: "$1.1B", delta: "34% of Rides margin" },
          { label: "Black Rider Retention (90d)", value: "61%", delta: "-18% YoY" },
          { label: "Black Driver Earnings", value: "$42/hr", delta: "+8% YoY" },
          { label: "Black Cancellation Rate", value: "8%", delta: "+3% YoY" },
        ],
        metrics: [
          { label: "Black 90-Day Retention", value: "61%", status: "concern" },
          { label: "Black Cancellation Rate", value: "8%", status: "concern" },
          { label: "Black Wait Time (Avg)", value: "9.2 min", status: "concern" },
          { label: "Black Rider NPS", value: "52", status: "concern" },
        ],
      },
      constraints: [
        "Black driver supply is constrained — cannot force driver onboarding",
        "Black pricing is already at a premium — further increases risk demand",
        "SLA guarantees require significant operational investment",
        "Corporate account contracts for Black have fixed pricing for 12 months",
      ],
      stakeholders: [
        { name: "High-Value Riders", concern: "Cancellations and wait times make Black unreliable for business travel" },
        { name: "Black Drivers", concern: "Low trip frequency makes Black earnings unpredictable" },
        { name: "Corporate Accounts", concern: "Black SLA misses are violating contract terms" },
        { name: "Finance", concern: "Black segment margin is the highest — retention loss is disproportionate" },
      ],
      objectives: [
        "Diagnose the root cause of Black 90-day retention decline",
        "Identify whether the issue is supply, reliability, product, or value perception",
        "Propose a retention strategy for the highest-value rider segment",
        "Define the metrics for Black segment health",
        "Articulate the tradeoffs between Black investment and broader Rides priorities",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Uber One Subscribers", value: "19M", delta: "+22% YoY" },
          { label: "Eligible Base", value: "158M", delta: "12% conversion" },
          { label: "Uber One ARPU", value: "$9.99/mo", delta: "vs $14.99 list" },
          { label: "Uber One Payback Period", value: "8 months", delta: "vs 5 target" },
        ],
        metrics: [
          { label: "Uber One Conversion", value: "12%", status: "concern" },
          { label: "Uber One Retention (12mo)", value: "58%", status: "concern" },
          { label: "Rides per Member (Mo)", value: "6.2", status: "good" },
          { label: "Eats per Member (Mo)", value: "2.1", status: "flat" },
        ],
      },
      constraints: [
        "Uber One is discounted in most markets — full price conversion is low",
        "Eats integration into Uber One has not driven cross-sell as projected",
        "Cannot force drivers to prioritize Uber One members — supply neutral",
        "12-month payback vs 5-month target is a unit economics problem",
      ],
      stakeholders: [
        { name: "CFO", concern: "Uber One unit economics must improve — current payback is 8 months vs 5 target" },
        { name: "Growth Team", concern: "Discounting is driving conversion but at the wrong price point" },
        { name: "Eats Team", concern: "Uber One was supposed to drive Eats cross-sell — it hasn't" },
        { name: "Drivers", concern: "Member priority benefits create perceived fairness issues" },
      ],
      objectives: [
        "Diagnose why Uber One conversion is 12% of eligible base",
        "Identify the value proposition gap preventing conversion",
        "Propose a monetization strategy for the membership product",
        "Define the metrics for a healthy membership business",
        "Articulate what you would change about the current Uber One structure",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Suburban Market Revenue", value: "$1.8B", delta: "growing" },
          { label: "Driver Utilization (Suburban Peak)", value: "51%", delta: "slowing" },
          { label: "Surge Revenue (Suburban)", value: "+34% YoY", delta: "masking problem" },
          { label: "Rider Complaints (Surge)", value: "+41% YoY", delta: "trust risk" },
        ],
        metrics: [
          { label: "Driver Utilization (Peak)", value: "51%", status: "concern" },
          { label: "Surge Frequency", value: "+34% YoY", status: "concern" },
          { label: "Rider Surge Complaints", value: "+41% YoY", status: "concern" },
          { label: "Driver Earnings/Hr (Suburban)", value: "$18.20", status: "flat" },
        ],
      },
      constraints: [
        "Cannot mandate driver locations — independent contractor classification",
        "Incentive budget for suburban driver supply is $40M for next quarter",
        "Surge pricing is contractually disclosed but rider trust is eroding",
        "Scheduled rides feature exists but adoption is 8%",
      ],
      stakeholders: [
        { name: "Suburban Riders", concern: "Surge pricing during peak hours feels exploitative" },
        { name: "Drivers", concern: "Suburban deadhead miles reduce earnings — not worth relocating" },
        { name: "Finance", concern: "Surge revenue is high but rider churn from surge is growing" },
        { name: "Regulatory", concern: "Surge pricing during events is attracting political attention" },
      ],
      objectives: [
        "Diagnose why driver utilization in suburban markets is 51% at peak",
        "Identify the supply-demand imbalance drivers",
        "Propose a marketplace rebalancing strategy",
        "Define the metrics for a healthy suburban marketplace",
        "Articulate the tradeoffs between surge revenue and long-term rider trust",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Women Rider Safety Score", value: "61/100", delta: "-8 pts YoY" },
          { label: "Safety Feature Usage", value: "12%", delta: "of eligible rides" },
          { label: "Safety Incident Reports", value: "+14% YoY", delta: "reported, not verified" },
          { label: "Safety Investment (YTD)", value: "$180M", delta: "RideCheck, PIN etc." },
        ],
        metrics: [
          { label: "Women Rider Safety Score", value: "61/100", status: "concern" },
          { label: "Safety Feature Adoption", value: "12%", status: "concern" },
          { label: "Driver Background Check Lag", value: "18 days avg", status: "concern" },
          { label: "Safety Incident Resolution", value: "8 days avg", status: "concern" },
        ],
      },
      constraints: [
        "Driver classification as contractors limits mandatory safety training",
        "Background check speed limited by third-party vendors",
        "Cannot share rider location data with third parties for safety features",
        "Safety features are built but adoption is very low — discoverability problem",
      ],
      stakeholders: [
        { name: "Women Riders", concern: "Safety features exist but aren't surfaced at the right moment" },
        { name: "Driver Partners", concern: "Increased verification requirements feel like distrust" },
        { name: "Legal", concern: "Incident reports create liability — resolution speed is critical" },
        { name: "Regulatory", concern: "Safety score declines are attracting legislative attention in 4 states" },
      ],
      objectives: [
        "Diagnose why safety scores are declining despite $180M in safety investment",
        "Identify the gap between safety features built and safety outcomes delivered",
        "Propose a safety strategy that moves the score in 2 quarters",
        "Define the metrics for safety outcome measurement",
        "Articulate what you would prioritize and what you would stop doing",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "Uber Freight Revenue", value: "$1.4B", delta: "+40% YoY" },
          { label: "Freight Contribution Margin", value: "-8%", delta: "losing per load" },
          { label: "Freight Competitor (Convoy)", value: "Bankrupt", delta: "market opportunity" },
          { label: "Path to CM Positive", value: "18 months", delta: "per current plan" },
        ],
        metrics: [
          { label: "Freight GM per Load", value: "-8%", status: "concern" },
          { label: "Carrier Utilization", value: "61%", status: "concern" },
          { label: "Shipper Retention", value: "54%", status: "concern" },
          { label: "Automated Load Match Rate", value: "38%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot subsidize freight indefinitely — board has set 18-month CM positive deadline",
        "Carrier supply is fragmented — 90% are owner-operators",
        "Automated matching requires data density that takes 12+ months to build",
        "Competing on price alone against brokerages is not viable long-term",
      ],
      stakeholders: [
        { name: "CFO", concern: "Freight is burning cash — needs a credible path to unit economics positive" },
        { name: "Freight GM", concern: "Needs more runway to build the data density for automation" },
        { name: "Carriers", concern: "Load frequency is too unpredictable to make Uber Freight primary" },
        { name: "Shippers", concern: "Pricing is competitive but reliability lags traditional brokerages" },
      ],
      objectives: [
        "Diagnose why Uber Freight is losing money on every load",
        "Identify the path to contribution margin positive",
        "Propose a strategy to build sustainable unit economics",
        "Define the metrics for Freight business health",
        "Articulate whether Uber should stay in Freight or exit",
      ],
    },
  },

  // ─── DOORDASH ───────────────────────────────────────────────────────────────
  doordash: {
    growth: {
      context: {
        financials: [
          { label: "US Market Share", value: "67%", delta: "+2pts YoY" },
          { label: "Marketplace GOV", value: "$19B", delta: "+8% YoY" },
          { label: "International GOV", value: "$2.1B", delta: "+34% YoY" },
          { label: "DashPass Subscribers", value: "15M", delta: "+18% YoY" },
        ],
        metrics: [
          { label: "US GOV Growth", value: "8% YoY", status: "flat" },
          { label: "Intl GOV Growth", value: "34% YoY", status: "good" },
          { label: "Order Frequency (US)", value: "4.1x/mo", status: "flat" },
          { label: "Grocery Attach Rate", value: "9%", status: "concern" },
        ],
      },
      constraints: [
        "US market share is near ceiling at 67% — organic growth is limited",
        "International expansion requires local regulatory navigation",
        "Grocery vertical has not reached the order frequency of restaurant delivery",
        "DashPass unit economics are still maturing",
      ],
      stakeholders: [
        { name: "CEO", concern: "US growth is plateauing — international and adjacencies must carry next phase" },
        { name: "Finance", concern: "International expansion burn rate must have a clear payback model" },
        { name: "Merchant Partners", concern: "DoorDash take rate is high relative to volume they drive" },
        { name: "Dashers", concern: "Pay per delivery in US is under pressure as order density plateaus" },
      ],
      objectives: [
        "Identify the primary growth vector after US market share ceiling",
        "Diagnose whether international or adjacencies (grocery, convenience) is the right bet",
        "Propose a growth strategy with investment sequencing",
        "Define the metrics for growth strategy validation",
        "Articulate the risks of geographic vs. vertical expansion",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "DashPass Retention (12mo)", value: "62%", delta: "-8% YoY" },
          { label: "Non-DashPass Churn", value: "38% quarterly", delta: "high transactional" },
          { label: "DashPass ARPU Lift", value: "+34%", delta: "vs non-member" },
          { label: "Reactivation CAC", value: "$22", delta: "+12% YoY" },
        ],
        metrics: [
          { label: "DashPass 12mo Retention", value: "62%", status: "concern" },
          { label: "Order Frequency (Non-Member)", value: "1.8x/mo", status: "concern" },
          { label: "Lapsed User Reactivation", value: "11%", status: "concern" },
          { label: "Support CSAT", value: "68%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot lower delivery fees without DashPass margin impact",
        "Dasher reliability in non-peak hours affects order experience",
        "Refund and credit policies are already generous — increasing them is costly",
        "Personalization engine is underdeveloped vs. Instacart",
      ],
      stakeholders: [
        { name: "CFO", concern: "DashPass retention at 62% means the membership ROI model is under pressure" },
        { name: "Dashers", concern: "Order batching in off-peak affects delivery quality and speed" },
        { name: "Merchants", concern: "Refund policies are coming out of their pockets — creating friction" },
        { name: "Growth Team", concern: "Reactivation campaigns are expensive but churn rate is too high to stop" },
      ],
      objectives: [
        "Diagnose the primary drivers of DashPass churn at 12 months",
        "Identify what DashPass members value most and are not getting",
        "Propose a retention intervention with clear priority order",
        "Define the leading indicators of membership health",
        "Articulate what you would change about DashPass structure",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Take Rate (Blended)", value: "16%", delta: "flat 2 years" },
          { label: "Ads Revenue", value: "$1.1B", delta: "+41% YoY" },
          { label: "DashPass Revenue", value: "$900M", delta: "+18% YoY" },
          { label: "White Label (Drive)", value: "$400M", delta: "growing" },
        ],
        metrics: [
          { label: "Ads Attach Rate (Merchants)", value: "28%", status: "flat" },
          { label: "DashPass Conversion", value: "14%", status: "flat" },
          { label: "Drive Revenue Growth", value: "41% YoY", status: "good" },
          { label: "Merchant Fee Sensitivity", value: "High", status: "concern" },
        ],
      },
      constraints: [
        "Merchant take rate cannot increase without triggering partnership renegotiations",
        "Ads product is growing but requires merchant education investment",
        "DashPass conversion is limited by value proposition perception",
        "Drive (white label) requires dedicated sales and integration team",
      ],
      stakeholders: [
        { name: "CFO", concern: "Blended take rate flat for 2 years despite GMV growth" },
        { name: "Merchants", concern: "Total fees (commission + ads) feel like double-dipping" },
        { name: "Ads Team", concern: "Merchant adoption of ads requires better self-serve tooling" },
        { name: "Drive Team", concern: "Enterprise deals need longer sales cycles than current org supports" },
      ],
      objectives: [
        "Identify the highest-leverage monetization lever beyond take rate",
        "Diagnose why ads attach rate is flat at 28%",
        "Propose a monetization architecture for the next 2 years",
        "Define the metrics for each monetization stream",
        "Articulate the risks of ads-heavy vs. membership-heavy monetization",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Restaurant Partner Count", value: "700K+", delta: "+12% YoY" },
          { label: "Top 500 Chain GMV Share", value: "44%", delta: "concentrated" },
          { label: "Independent Restaurant GMV", value: "28%", delta: "declining share" },
          { label: "Ghost Kitchen Listings", value: "18K", delta: "+80% YoY" },
        ],
        metrics: [
          { label: "Independent GMV Share", value: "28%", status: "concern" },
          { label: "Ghost Kitchen Complaint Rate", value: "3.2x baseline", status: "concern" },
          { label: "Merchant NPS", value: "31", status: "concern" },
          { label: "New Merchant Activation Rate", value: "44%", status: "concern" },
        ],
      },
      constraints: [
        "Cannot remove ghost kitchen listings without supply impact",
        "Chain restaurant contracts include volume commitments",
        "Independent restaurant support is costly relative to revenue",
        "Quality enforcement mechanism is complaint-based — reactive not proactive",
      ],
      stakeholders: [
        { name: "Independent Merchants", concern: "Competing with ghost kitchens on same platform is unfair" },
        { name: "Consumers", concern: "Ghost kitchen quality is inconsistent and listing identity is opaque" },
        { name: "Chain Partners", concern: "Independent promotion features eat into their paid placement value" },
        { name: "Operations", concern: "Enforcement at 700K+ merchant scale is operationally complex" },
      ],
      objectives: [
        "Diagnose the marketplace health issues created by ghost kitchen growth",
        "Identify interventions to improve supply quality and merchant mix",
        "Propose a marketplace governance framework",
        "Define the metrics for a healthy restaurant marketplace",
        "Articulate the tradeoffs between supply volume and quality",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Dasher Injury Claims (YTD)", value: "2,400", delta: "+22% YoY" },
          { label: "Insurance Cost", value: "$180M", delta: "+18% YoY" },
          { label: "Regulatory Fines (YTD)", value: "$12M", delta: "3 cities" },
          { label: "PR Crisis Response Cost", value: "$8M", delta: "last 12 months" },
        ],
        metrics: [
          { label: "Dasher Safety Incident Rate", value: "0.8%", status: "concern" },
          { label: "Delivery Accuracy Rate", value: "93%", status: "flat" },
          { label: "Consumer Trust NPS", value: "44", status: "flat" },
          { label: "Regulatory Risk Score", value: "High", status: "concern" },
        ],
      },
      constraints: [
        "Dasher classification as contractors limits mandatory safety requirements",
        "Cannot mandate equipment (helmets, bags) without reclassification risk",
        "Regulatory requirements differ across 50+ markets",
        "Consumer trust issues are multi-dimensional — food safety, delivery accuracy, pricing transparency",
      ],
      stakeholders: [
        { name: "Dashers", concern: "Safety risks are real — injury support is inadequate" },
        { name: "Regulators", concern: "Contractor classification and safety are linked legislative issues" },
        { name: "Consumers", concern: "Food safety and delivery accuracy are the primary trust drivers" },
        { name: "Legal", concern: "Injury claims and regulatory fines are creating growing liability" },
      ],
      objectives: [
        "Diagnose the primary trust risks across consumer, Dasher, and regulatory dimensions",
        "Identify the highest-leverage trust interventions",
        "Propose a trust strategy that addresses all three stakeholder groups",
        "Define the metrics for trust health across dimensions",
        "Articulate what you would prioritize first and why",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "International GOV", value: "$2.1B", delta: "+34% YoY" },
          { label: "Japan Market Share", value: "18%", delta: "vs Uber Eats 61%" },
          { label: "International Burn Rate", value: "$400M/yr", delta: "3 markets" },
          { label: "Path to Intl Profitability", value: "3+ years", delta: "per current plan" },
        ],
        metrics: [
          { label: "Japan Market Share", value: "18%", status: "concern" },
          { label: "Intl CAC vs US", value: "2.8x higher", status: "concern" },
          { label: "Local Partnership Depth", value: "Low", status: "concern" },
          { label: "Localization Score", value: "Partial", status: "flat" },
        ],
      },
      constraints: [
        "Uber Eats is entrenched in Japan — price competition alone won't work",
        "Local restaurant partnerships require in-person sales teams",
        "US playbook (density-first) doesn't fit Japan's geography and culture",
        "International burn rate has a 24-month board-approved runway",
      ],
      stakeholders: [
        { name: "CEO", concern: "International must show a path to profitability within current runway" },
        { name: "Japan GM", concern: "Needs differentiated local strategy vs. US playbook" },
        { name: "Finance", concern: "International CAC at 2.8x US is not sustainable" },
        { name: "Local Restaurant Partners", concern: "Trust that DoorDash will invest in the market long-term" },
      ],
      objectives: [
        "Diagnose why DoorDash is at 18% market share in Japan despite investment",
        "Identify the structural barriers specific to Japan",
        "Propose a market strategy that can win against Uber Eats",
        "Define the metrics for Japan expansion success",
        "Articulate whether to double down or reallocate the international budget",
      ],
    },
  },

  // ─── STRIPE ─────────────────────────────────────────────────────────────────
  stripe: {
    growth: {
      context: {
        financials: [
          { label: "TPV (Total Payment Volume)", value: "$1.4T", delta: "+18% YoY" },
          { label: "SMB New Customers (QoQ)", value: "-12%", delta: "slowdown" },
          { label: "Revenue", value: "$14B", delta: "+21% YoY" },
          { label: "Competitor Price Undercut", value: "0.1-0.2%", delta: "Braintree, Square" },
        ],
        metrics: [
          { label: "SMB Acquisition QoQ", value: "-12%", status: "concern" },
          { label: "Developer NPS", value: "72", status: "good" },
          { label: "Enterprise Win Rate", value: "41%", status: "flat" },
          { label: "Self-Serve Activation Rate", value: "68%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot match Braintree pricing in SMB without margin impact at current scale",
        "Developer-first GTM is less effective in SMB than in enterprise",
        "Self-serve activation is 68% — 32% who sign up don't go live",
        "Sales team is enterprise-focused and not optimized for SMB volume",
      ],
      stakeholders: [
        { name: "CEO/Founders", concern: "SMB slowdown is a leading indicator of platform health" },
        { name: "Sales", concern: "Price undercutting by Braintree is causing lost deals at bottom of market" },
        { name: "Developer Relations", concern: "SMB developers care about price more than DX now" },
        { name: "Finance", concern: "SMB CAC is rising as organic developer-led growth slows" },
      ],
      objectives: [
        "Diagnose whether the SMB slowdown is price, product, or distribution",
        "Identify the defensive and offensive strategies available",
        "Propose a growth plan that doesn't compromise enterprise positioning",
        "Define the metrics for SMB segment health",
        "Articulate what you are explicitly not doing and why",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Enterprise Retention (>$1B TPV)", value: "94%", delta: "strong" },
          { label: "SMB Retention (<$10M TPV)", value: "67%", delta: "gap" },
          { label: "Churn Cost (SMB)", value: "$800M TPV/yr", delta: "annualized" },
          { label: "SMB Support Cost", value: "$180/customer/yr", delta: "vs $40 enterprise" },
        ],
        metrics: [
          { label: "Enterprise Retention", value: "94%", status: "good" },
          { label: "SMB Retention", value: "67%", status: "concern" },
          { label: "SMB Time-to-First-Charge", value: "4.2 days", status: "concern" },
          { label: "SMB Activation Rate", value: "68%", status: "concern" },
        ],
      },
      constraints: [
        "SMB support model (self-serve) is creating activation gaps",
        "Cannot assign dedicated support to all SMB customers — economics don't work",
        "Stripe's product complexity is high — SMBs are using 20% of capabilities",
        "Churn analysis shows 60% of SMB churn happens in the first 90 days",
      ],
      stakeholders: [
        { name: "CFO", concern: "SMB retention gap represents $800M in annualized TPV loss" },
        { name: "SMB Customers", concern: "Onboarding is too complex — took 4+ days to process first charge" },
        { name: "Support Team", concern: "SMB support volume is disproportionate relative to revenue" },
        { name: "Product", concern: "Product is built for developers — SMBs without dev resources are underserved" },
      ],
      objectives: [
        "Diagnose the root cause of the enterprise vs. SMB retention gap",
        "Identify the highest-leverage retention interventions for SMB",
        "Propose a retention strategy that works within SMB economics",
        "Define the leading indicators of SMB retention health",
        "Articulate what you would change about how Stripe serves SMBs",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Stripe Capital Attach Rate", value: "8%", delta: "of eligible merchants" },
          { label: "Stripe Issuing Revenue", value: "$220M", delta: "+28% YoY" },
          { label: "Radar (Fraud) Revenue", value: "$180M", delta: "+22% YoY" },
          { label: "Financial Products as % Rev", value: "11%", delta: "vs 30% target" },
        ],
        metrics: [
          { label: "Capital Attach Rate", value: "8%", status: "concern" },
          { label: "Issuing Merchant Adoption", value: "12%", status: "concern" },
          { label: "Cross-sell Conversion", value: "14%", status: "concern" },
          { label: "Financial Product NPS", value: "58", status: "flat" },
        ],
      },
      constraints: [
        "Financial products require regulatory compliance in each market",
        "Cross-sell motion is unclear — not embedded in payment flow",
        "Merchants don't know Stripe Capital exists — discoverability is low",
        "Issuing product is strong but requires banking partner in each market",
      ],
      stakeholders: [
        { name: "CEO", concern: "Financial products are the margin story — attach rate must improve" },
        { name: "Merchants", concern: "Don't know about Capital or Issuing — not discovering them organically" },
        { name: "Finance", concern: "Capital loss rate in economic downturn is a risk to model" },
        { name: "Product", concern: "Cross-sell UX is not integrated into the core dashboard" },
      ],
      objectives: [
        "Diagnose why financial product attach rates are below target",
        "Identify the cross-sell motion that would improve adoption",
        "Propose a monetization architecture for financial products",
        "Define the metrics for financial product health",
        "Articulate the risks of financial product expansion",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "App Marketplace Integrations", value: "450+", delta: "+80 YoY" },
          { label: "Marketplace Revenue", value: "$12M", delta: "minimal" },
          { label: "Partner-Referred TPV", value: "$28B", delta: "+22% YoY" },
          { label: "Platform Fee Revenue", value: "$0", delta: "currently free" },
        ],
        metrics: [
          { label: "App Marketplace Revenue", value: "$12M", status: "concern" },
          { label: "Partner-Referred TPV", value: "$28B", status: "good" },
          { label: "Integration Depth Score", value: "Low", status: "concern" },
          { label: "Partner Retention", value: "78%", status: "flat" },
        ],
      },
      constraints: [
        "Charging for marketplace listings risks partner exodus",
        "Stripe's value is infrastructure — platform business model is different muscle",
        "450 integrations but most are shallow — single API endpoint only",
        "Enterprise customers want certified partner integrations, not a free-for-all directory",
      ],
      stakeholders: [
        { name: "CEO", concern: "The marketplace is strategic but not yet a revenue driver" },
        { name: "Partners", concern: "Any monetization of the marketplace will be resisted initially" },
        { name: "Enterprise Customers", concern: "Want quality-certified integrations, not volume" },
        { name: "BD Team", concern: "Partner relationships are the most valuable asset — cannot damage them" },
      ],
      objectives: [
        "Assess the opportunity to build a platform business on top of payments",
        "Identify the revenue model that works for both Stripe and partners",
        "Propose a marketplace strategy with clear sequencing",
        "Define the metrics for a healthy partner ecosystem",
        "Articulate what Stripe must not do in building the marketplace",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Enterprise RFPs Lost (Q3)", value: "3", delta: "citing security" },
          { label: "Fraud Loss Rate", value: "0.08%", delta: "vs 0.06% target" },
          { label: "Security Incident Response Cost", value: "$22M", delta: "YTD" },
          { label: "Enterprise Pipeline at Risk", value: "$180M TPV", delta: "due to security concerns" },
        ],
        metrics: [
          { label: "Enterprise RFP Win Rate", value: "41%", status: "concern" },
          { label: "Fraud Loss Rate", value: "0.08%", status: "concern" },
          { label: "Security Audit Completion", value: "71%", status: "flat" },
          { label: "SOC 2 Compliance Score", value: "Passing", status: "good" },
        ],
      },
      constraints: [
        "Cannot disclose internal fraud model details — competitive and security reasons",
        "Enterprise security reviews take 3–6 months — cannot accelerate without resources",
        "Recent fraud incident cannot be fully discussed publicly — legal hold",
        "Trust is rebuilt through actions, not communications — takes 12+ months",
      ],
      stakeholders: [
        { name: "Enterprise Prospects", concern: "Security incident raises questions about Stripe's readiness for their volume" },
        { name: "Existing Enterprise Customers", concern: "Want reassurance and direct communication from leadership" },
        { name: "Legal / Compliance", concern: "Public statements about the incident are constrained" },
        { name: "Sales", concern: "3 lost RFPs is a leading indicator of a larger pipeline problem" },
      ],
      objectives: [
        "Diagnose the root cause of the enterprise trust decline",
        "Identify the interventions that rebuild trust with prospects and customers",
        "Propose a trust strategy that works within legal constraints",
        "Define the metrics for enterprise trust health",
        "Articulate what you would do differently in the next 90 days",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "Japan Market Entry Cost", value: "$40M", delta: "estimated year 1" },
          { label: "Japan Fintech Market", value: "$180B TPV", delta: "addressable" },
          { label: "PayPay Market Share (Japan)", value: "41%", delta: "dominant" },
          { label: "Regulatory Timeline (Japan)", value: "12–18 months", delta: "for license" },
        ],
        metrics: [
          { label: "Japan Developer Interest", value: "High", status: "good" },
          { label: "Local Banking Partner Secured", value: "No", status: "concern" },
          { label: "Regulatory License Status", value: "Pending", status: "concern" },
          { label: "Local Competitor Entrenchment", value: "High", status: "concern" },
        ],
      },
      constraints: [
        "PayPay and Square are deeply entrenched with local merchants",
        "Japanese regulatory environment requires local banking partner",
        "Developer-first GTM works in Japan but enterprise sales is different",
        "Local language support and Yen settlement required from day one",
      ],
      stakeholders: [
        { name: "CEO", concern: "Japan is a strategic market but timeline and cost are both longer than modeled" },
        { name: "Regulatory Affairs", concern: "Banking license timeline is 12–18 months minimum" },
        { name: "Japan Developer Community", concern: "High interest in Stripe but local trust requires local presence" },
        { name: "Finance", concern: "Year 1 investment at $40M requires clear payback model" },
      ],
      objectives: [
        "Assess the opportunity and barriers in Japan specifically",
        "Identify the right entry strategy given local competitor entrenchment",
        "Propose a Japan market plan with realistic timeline and investment",
        "Define the metrics for Japan expansion success",
        "Articulate whether Japan is the right international priority now",
      ],
    },
  },

  // ─── GOOGLE ─────────────────────────────────────────────────────────────────
  google: {
    growth: {
      context: {
        financials: [
          { label: "Search Revenue", value: "$175B", delta: "+8% YoY" },
          { label: "Search Query Growth", value: "+2% YoY", delta: "flat" },
          { label: "AI Overview Adoption", value: "1B+ users", delta: "6 months post-launch" },
          { label: "Bing AI Market Share", value: "4%", delta: "+1.5pts post-ChatGPT" },
        ],
        metrics: [
          { label: "Search Query Growth", value: "2% YoY", status: "concern" },
          { label: "Click-Through Rate", value: "-8% YoY", status: "concern" },
          { label: "AI Overview CTR", value: "Lower than standard", status: "concern" },
          { label: "Advertiser CPM Trend", value: "+6% YoY", status: "good" },
        ],
      },
      constraints: [
        "AI Overviews reduce click-through to advertisers — direct revenue tension",
        "Cannot remove AI Overviews without user experience regression",
        "Antitrust scrutiny limits exclusivity deals for default search placement",
        "LLM competitors (Perplexity, ChatGPT) are taking query share in specific categories",
      ],
      stakeholders: [
        { name: "Advertisers", concern: "AI Overviews are reducing clicks to their sites — ROI is declining" },
        { name: "Sundar / Board", concern: "AI investment must protect search revenue, not cannibalize it" },
        { name: "Regulatory", concern: "Antitrust case outcome may force changes to default search deals" },
        { name: "Publishers", concern: "AI Overviews are reducing traffic to their content" },
      ],
      objectives: [
        "Diagnose whether AI Overviews are a net positive or negative for Search's long-term position",
        "Identify the growth levers that protect revenue while embracing AI",
        "Propose a search evolution strategy for the next 3 years",
        "Define the metrics that balance AI adoption with advertiser health",
        "Articulate what Google must not do in the AI search transition",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Google Workspace Seats", value: "9M businesses", delta: "+12% YoY" },
          { label: "Workspace Churn (SMB)", value: "18% annual", delta: "+4% YoY" },
          { label: "Microsoft 365 Conversion", value: "28% of churned", delta: "go to M365" },
          { label: "Workspace ARPU", value: "$14/seat/mo", delta: "flat 2 years" },
        ],
        metrics: [
          { label: "SMB Workspace Churn", value: "18%", status: "concern" },
          { label: "Enterprise Retention", value: "91%", status: "good" },
          { label: "Feature Adoption (non-Gmail)", value: "34%", status: "concern" },
          { label: "AI Features Adoption", value: "21%", status: "flat" },
        ],
      },
      constraints: [
        "Microsoft 365 + Copilot integration is a strong enterprise retention tool for Microsoft",
        "Google AI features (Gemini in Workspace) have limited adoption",
        "SMB support is primarily self-serve — hard to intervene before churn",
        "Cannot bundle with consumer Google products for enterprise due to regulatory risk",
      ],
      stakeholders: [
        { name: "SMB Customers", concern: "Microsoft 365 feels more feature-complete for enterprise workflows" },
        { name: "Google Cloud Sales", concern: "Workspace churn affects Cloud cross-sell" },
        { name: "Product", concern: "Gemini adoption in Workspace is not driving retention as modeled" },
        { name: "Finance", concern: "SMB churn at 18% means ARPU must increase to maintain revenue" },
      ],
      objectives: [
        "Diagnose the primary drivers of SMB Workspace churn",
        "Identify the product and service gaps vs. Microsoft 365",
        "Propose a retention strategy that uses Google's AI advantage",
        "Define the leading indicators of Workspace retention health",
        "Articulate what Google must invest in vs. what is table stakes",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Search Ad Revenue", value: "$175B", delta: "+8% YoY" },
          { label: "YouTube Ad Revenue", value: "$31B", delta: "+12% YoY" },
          { label: "Google Cloud Revenue", value: "$33B", delta: "+28% YoY" },
          { label: "Other Bets Revenue", value: "$1.7B", delta: "minimal" },
        ],
        metrics: [
          { label: "Search Revenue Growth", value: "8% YoY", status: "flat" },
          { label: "Cloud Revenue Growth", value: "28% YoY", status: "good" },
          { label: "AI Monetization", value: "Early stage", status: "concern" },
          { label: "Advertiser Diversification", value: "Low — 80% from Search", status: "concern" },
        ],
      },
      constraints: [
        "Revenue is 80% dependent on Search advertising — concentration risk",
        "AI products (Gemini API, AI Studio) are growing but not yet significant",
        "YouTube Shorts monetization lags long-form — CPM gap persists",
        "Cannot raise Search ad prices without advertiser pushback",
      ],
      stakeholders: [
        { name: "CFO", concern: "80% revenue concentration in Search is a risk if AI disrupts the model" },
        { name: "Advertisers", concern: "AI Overviews reducing CTR means lower ROI from same spend" },
        { name: "Cloud Team", concern: "Cloud is growing fast but needs enterprise AI to sustain 28% growth" },
        { name: "YouTube", concern: "Shorts CPM gap vs. long-form is limiting creator monetization" },
      ],
      objectives: [
        "Assess the monetization risk from AI disruption to Search",
        "Identify the diversification levers available at Google's scale",
        "Propose a monetization strategy for the AI transition period",
        "Define the metrics for revenue diversification health",
        "Articulate what Google must monetize in the next 2 years",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Play Store Revenue", value: "$12B", delta: "+4% YoY" },
          { label: "Play Store Take Rate", value: "15–30%", delta: "post-regulation" },
          { label: "Developer Disputes (Active)", value: "12 major", delta: "antitrust related" },
          { label: "App Store Market Share (Mobile)", value: "72% Android", delta: "good" },
        ],
        metrics: [
          { label: "Play Store Take Rate", value: "15-30%", status: "concern" },
          { label: "Developer NPS", value: "38", status: "concern" },
          { label: "Sideloading Rate (Android)", value: "8%", status: "flat" },
          { label: "Regulatory Pressure", value: "High", status: "concern" },
        ],
      },
      constraints: [
        "Antitrust rulings in EU and US are forcing take rate reductions",
        "Cannot block sideloading on Android — open ecosystem by design",
        "Developer relationships are under strain from Epic lawsuit fallout",
        "Take rate reduction directly impacts Google's Other Revenues line",
      ],
      stakeholders: [
        { name: "Developers", concern: "Take rate is too high — antitrust cases have validated this" },
        { name: "Regulatory", concern: "Court orders requiring marketplace openness are binding" },
        { name: "Finance", concern: "Take rate reductions could reduce Play Store revenue by $2-3B" },
        { name: "Android Team", concern: "Sideloading security risks could damage Android's safety reputation" },
      ],
      objectives: [
        "Assess the long-term marketplace health under regulatory pressure",
        "Identify the right take rate strategy given antitrust constraints",
        "Propose a developer relationship strategy that rebuilds trust",
        "Define the metrics for Play Store ecosystem health",
        "Articulate what Google must concede vs. defend in the marketplace",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Antitrust Fine Exposure", value: "$10B+", delta: "multiple jurisdictions" },
          { label: "Trust Score (US Adults)", value: "62/100", delta: "-11 pts in 3 years" },
          { label: "Privacy-Related Churn (Workspace)", value: "8%", delta: "of churned cite privacy" },
          { label: "Regulatory Compliance Cost", value: "$2B/yr", delta: "and growing" },
        ],
        metrics: [
          { label: "Public Trust Score", value: "62/100", status: "concern" },
          { label: "Antitrust Risk", value: "High", status: "concern" },
          { label: "Privacy Regulatory Actions", value: "8 active", status: "concern" },
          { label: "AI Safety Perception", value: "Mixed", status: "flat" },
        ],
      },
      constraints: [
        "Antitrust litigation constrains product decisions (cannot enter exclusivity deals)",
        "Privacy commitments (Privacy Sandbox) are multi-year commitments under regulatory watch",
        "AI Overviews trust issues require balance between helpful AI and publisher relationships",
        "Cannot make unilateral product changes that regulators could interpret as anticompetitive",
      ],
      stakeholders: [
        { name: "Regulators (US, EU)", concern: "Antitrust behavior in Search, Play Store, and AdTech" },
        { name: "Publishers", concern: "AI Overviews and traffic decline are existential for many" },
        { name: "Users", concern: "Data privacy concerns and AI accuracy concerns are both growing" },
        { name: "Advertisers", concern: "Privacy Sandbox changes are disrupting targeting capabilities" },
      ],
      objectives: [
        "Diagnose the primary trust threats Google faces across stakeholder groups",
        "Identify the interventions that rebuild trust without worsening regulatory position",
        "Propose a trust strategy that addresses publishers, users, and regulators",
        "Define the metrics for trust health across stakeholder groups",
        "Articulate what Google must do proactively vs. reactively",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "India Search Revenue", value: "$3.2B", delta: "+18% YoY" },
          { label: "India Cloud Revenue", value: "$800M", delta: "+34% YoY" },
          { label: "India Regulatory Actions", value: "3 active", delta: "CCI antitrust" },
          { label: "India AI Market Investment", value: "$1B committed", delta: "over 2 years" },
        ],
        metrics: [
          { label: "India Search Share", value: "97%", status: "good" },
          { label: "India Cloud Market Share", value: "28%", status: "flat" },
          { label: "India Regulatory Risk", value: "High", status: "concern" },
          { label: "India AI Product Adoption", value: "Early", status: "flat" },
        ],
      },
      constraints: [
        "CCI (India antitrust) has issued multiple findings against Google",
        "India data localization requirements add infrastructure cost",
        "Local AI players (Sarvam, Krutrim) are gaining government support",
        "Android dominance in India is creating regulatory similarity to EU case",
      ],
      stakeholders: [
        { name: "India Regulatory (CCI)", concern: "Google's dominance in Search and Android is anti-competitive" },
        { name: "India Government", concern: "AI sovereignty — wants local AI capability, not US dependence" },
        { name: "India Cloud Customers", concern: "Data residency and sovereignty requirements" },
        { name: "Google India Team", concern: "Regulatory constraints are limiting product decisions locally" },
      ],
      objectives: [
        "Assess the opportunity and regulatory risk in India specifically",
        "Identify the right strategy to grow Cloud in India while managing Search regulatory risk",
        "Propose an India strategy that addresses both growth and regulatory compliance",
        "Define the metrics for India market health",
        "Articulate how India strategy should differ from the global playbook",
      ],
    },
  },

  // ─── META ───────────────────────────────────────────────────────────────────
  meta: {
    growth: {
      context: {
        financials: [
          { label: "DAU (Family of Apps)", value: "3.27B", delta: "+6% YoY" },
          { label: "Ad Revenue", value: "$134B", delta: "+16% YoY" },
          { label: "Reels Revenue", value: "$10B+", delta: "run rate" },
          { label: "Reality Labs Loss", value: "$16B/yr", delta: "ongoing" },
        ],
        metrics: [
          { label: "DAU Growth", value: "6% YoY", status: "good" },
          { label: "18–24 US DAU Trend", value: "Flat", status: "concern" },
          { label: "Reels Engagement Share", value: "28%", status: "good" },
          { label: "Threads MAU", value: "130M", status: "flat" },
        ],
      },
      constraints: [
        "18–24 demographic engagement on Facebook is flat — Instagram carrying growth",
        "Reality Labs losses constrain investment in other areas",
        "Regulatory pressure (EU DMA) limits data usage for personalization",
        "TikTok potential ban in US creates opportunity but also uncertainty",
      ],
      stakeholders: [
        { name: "Zuckerberg / Board", concern: "Next decade growth requires winning the AI and mixed reality bet" },
        { name: "Advertisers", concern: "Reels CPM is growing but attribution vs. TikTok is unclear" },
        { name: "Regulatory (EU/US)", concern: "Data practices and market dominance are under scrutiny" },
        { name: "Creators", concern: "Monetization on Reels lags TikTok and YouTube" },
      ],
      objectives: [
        "Identify the primary growth driver for Meta's next 3 years",
        "Diagnose whether AI, Reels, or WhatsApp monetization is the right bet",
        "Propose a growth strategy that addresses the 18–24 demographic",
        "Define the metrics for growth strategy health",
        "Articulate the risks of Reality Labs investment vs. reallocation",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Facebook DAU/MAU", value: "0.68", delta: "stable" },
          { label: "Instagram DAU/MAU", value: "0.72", delta: "strong" },
          { label: "WhatsApp DAU/MAU", value: "0.81", delta: "strongest app" },
          { label: "Feed Time Spent (18-24)", value: "-12% YoY", delta: "declining" },
        ],
        metrics: [
          { label: "18–24 Feed Time Spent", value: "-12% YoY", status: "concern" },
          { label: "Reels Completion Rate", value: "41%", status: "flat" },
          { label: "Stories Daily Active", value: "500M+", status: "good" },
          { label: "Threads Weekly Retention", value: "28%", status: "concern" },
        ],
      },
      constraints: [
        "Cannot force users to stay on platform without engagement quality degrading",
        "Algorithmic changes have political consequences — past experience with News Feed",
        "Reels is growing but at the expense of other feed formats",
        "EU DMA requires interoperability — potential for user migration between platforms",
      ],
      stakeholders: [
        { name: "18–24 Users", concern: "Facebook feels for older people — Instagram Reels vs TikTok is close" },
        { name: "Advertisers", concern: "Time spent declining in key demo reduces ad inventory quality" },
        { name: "Content Creators", concern: "Reels monetization lags TikTok — content goes there first" },
        { name: "Regulatory", concern: "Engagement manipulation concerns are a political lightning rod" },
      ],
      objectives: [
        "Diagnose why 18–24 feed time spent is declining",
        "Identify the retention interventions that work for this demographic",
        "Propose a content and product strategy to stabilize this cohort",
        "Define the metrics for 18–24 demographic health",
        "Articulate the tradeoffs between engagement optimization and wellbeing",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Ad Revenue Per User", value: "$41/yr", delta: "+14% YoY" },
          { label: "WhatsApp Business Revenue", value: "$2B", delta: "early stage" },
          { label: "Messenger Revenue", value: "$0", delta: "not monetized" },
          { label: "Creator Payments", value: "$1B+", delta: "annual payout" },
        ],
        metrics: [
          { label: "WhatsApp Business Adoption", value: "200M businesses", status: "flat" },
          { label: "Click-to-WhatsApp Ad CTR", value: "+28% YoY", status: "good" },
          { label: "Messenger Monetization", value: "0%", status: "concern" },
          { label: "AI Ad Tool Adoption", value: "Early", status: "flat" },
        ],
      },
      constraints: [
        "WhatsApp monetization must not degrade the user experience — key constraint",
        "Messenger has 600M users but no monetization model defined",
        "Creator payouts are growing costs without proportional revenue",
        "EU regulation limits behavioral targeting for ads in Europe",
      ],
      stakeholders: [
        { name: "CFO", concern: "WhatsApp has 2B+ users and $2B revenue — massive undermonetization" },
        { name: "WhatsApp Users", concern: "Any ads on WhatsApp would feel like a betrayal of the product" },
        { name: "Advertisers", concern: "Want WhatsApp as a direct-to-consumer channel, not display ads" },
        { name: "Product", concern: "Monetization must be native to messaging — not banner ads" },
      ],
      objectives: [
        "Identify the right monetization model for WhatsApp",
        "Diagnose the gap between WhatsApp's scale and its revenue",
        "Propose a monetization architecture that preserves user trust",
        "Define the metrics for WhatsApp monetization health",
        "Articulate what Meta must not do in monetizing WhatsApp",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Facebook Marketplace GMV", value: "$40B+", delta: "estimated" },
          { label: "Marketplace Take Rate", value: "0%", delta: "no fee charged" },
          { label: "Commerce Ad Revenue", value: "$18B", delta: "related to Marketplace" },
          { label: "Shops Revenue", value: "$0 direct", delta: "ad-subsidized" },
        ],
        metrics: [
          { label: "Marketplace MAU", value: "1B+", status: "good" },
          { label: "Marketplace Take Rate", value: "0%", status: "concern" },
          { label: "Shops Conversion Rate", value: "2.8%", status: "flat" },
          { label: "Checkout Completion", value: "38%", status: "concern" },
        ],
      },
      constraints: [
        "Charging a take rate could reduce GMV on a platform with strong alternatives (eBay, Craigslist)",
        "C2C transactions create fraud and trust risks at scale",
        "Payments infrastructure for Marketplace requires regulatory approval in each market",
        "Meta's trust issues create headwinds for financial transaction expansion",
      ],
      stakeholders: [
        { name: "Sellers", concern: "Any take rate will drive them to eBay — they currently pay $0" },
        { name: "Buyers", concern: "Fraud protection is inconsistent — trust in large transactions is low" },
        { name: "CFO", concern: "$40B+ GMV with $0 direct revenue is a missed opportunity" },
        { name: "Regulatory", concern: "Marketplace dominance + payments expansion is antitrust risk" },
      ],
      objectives: [
        "Assess the opportunity to monetize Facebook Marketplace directly",
        "Identify the right model — take rate, ads, payments, or services",
        "Propose a marketplace monetization strategy with sequencing",
        "Define the metrics for Marketplace monetization health",
        "Articulate the risks of take rate introduction",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Regulatory Fines (Cumulative)", value: "$7B+", delta: "across markets" },
          { label: "Trust Score (US Adults)", value: "38/100", delta: "lowest in big tech" },
          { label: "Advertiser Brand Safety Pullbacks", value: "14 brands", delta: "last 18 months" },
          { label: "Reputation Recovery Investment", value: "$4B/yr", delta: "safety, policy, PR" },
        ],
        metrics: [
          { label: "Public Trust Score", value: "38/100", status: "concern" },
          { label: "Misinformation Rate (Facebook)", value: "High", status: "concern" },
          { label: "Teen Safety Score", value: "Low", status: "concern" },
          { label: "Advertiser Brand Safety", value: "Declining", status: "concern" },
        ],
      },
      constraints: [
        "Content moderation at 3.27B DAU scale is structurally difficult",
        "Political content suppression decisions have both-sides backlash",
        "Teen safety regulations are incoming in US and EU",
        "Third-party fact-checking removal (2025) creates new trust risks",
      ],
      stakeholders: [
        { name: "Teen Users / Parents", concern: "Instagram's effect on teen mental health is well-documented" },
        { name: "Advertisers", concern: "Brand safety — don't want ads next to misinformation or harmful content" },
        { name: "Regulators", concern: "Teen safety, misinformation, and market dominance are all active issues" },
        { name: "General Public", concern: "Privacy violations and political manipulation have damaged reputation" },
      ],
      objectives: [
        "Diagnose the primary trust deficits Meta faces by stakeholder group",
        "Identify the highest-leverage trust interventions given scale constraints",
        "Propose a trust strategy for teen users specifically",
        "Define the metrics for trust health across stakeholder groups",
        "Articulate what Meta must do vs. what it cannot credibly do given history",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "India DAU", value: "400M+", delta: "largest market" },
          { label: "India Ad Revenue", value: "$4B", delta: "+22% YoY" },
          { label: "WhatsApp India Payments TPV", value: "$2B", delta: "early stage" },
          { label: "India Regulatory Actions", value: "2 active", delta: "data localization" },
        ],
        metrics: [
          { label: "India DAU Growth", value: "8% YoY", status: "flat" },
          { label: "India ARPU", value: "$10/yr", status: "concern" },
          { label: "WhatsApp Pay Adoption", value: "4%", status: "concern" },
          { label: "India Regulatory Risk", value: "Medium", status: "flat" },
        ],
      },
      constraints: [
        "India ARPU at $10/yr vs global $41/yr — monetization is far behind engagement",
        "WhatsApp Pay faces UPI competition from PhonePe and Google Pay",
        "Data localization requirements add infrastructure cost",
        "Government relations require significant investment and sensitivity",
      ],
      stakeholders: [
        { name: "India Government", concern: "Data localization and sovereignty requirements" },
        { name: "India Users", concern: "WhatsApp is deeply embedded — payments trust is the next frontier" },
        { name: "UPI Competitors (PhonePe, GPay)", concern: "Defending market share from WhatsApp Pay" },
        { name: "CFO", concern: "India has 400M DAU and $10 ARPU — monetization gap is the largest globally" },
      ],
      objectives: [
        "Diagnose why India ARPU is 4x below the global average despite scale",
        "Identify the monetization levers specific to India",
        "Propose an India monetization strategy with clear sequencing",
        "Define the metrics for India market maturation",
        "Articulate the WhatsApp Pay strategy vs. UPI incumbents",
      ],
    },
  },

  // ─── AMAZON ─────────────────────────────────────────────────────────────────
  amazon: {
    growth: {
      context: {
        financials: [
          { label: "AWS Revenue", value: "$91B", delta: "+17% YoY" },
          { label: "Advertising Revenue", value: "$47B", delta: "+20% YoY" },
          { label: "Retail GMV", value: "$600B+", delta: "+8% YoY" },
          { label: "Prime Members", value: "200M+", delta: "flat YoY" },
        ],
        metrics: [
          { label: "Prime Member Growth", value: "Flat", status: "concern" },
          { label: "AWS Growth", value: "17% YoY", status: "good" },
          { label: "Ad Revenue Growth", value: "20% YoY", status: "good" },
          { label: "Retail Operating Margin", value: "5.4%", status: "flat" },
        ],
      },
      constraints: [
        "Prime member growth is flat — US market near saturation",
        "International retail is still unprofitable in most markets",
        "AWS faces increasing competition from Azure and GCP in AI workloads",
        "Healthcare and grocery expansion have not scaled as expected",
      ],
      stakeholders: [
        { name: "CEO (Jassy)", concern: "AWS AI leadership must be defended against Microsoft Azure's OpenAI advantage" },
        { name: "Retail Team", concern: "Prime saturation means growth must come from basket size, not new members" },
        { name: "Advertisers", concern: "Amazon Ads is growing fast but measurement vs. Google is less mature" },
        { name: "Finance", concern: "International retail losses must narrow — cross-subsidization has limits" },
      ],
      objectives: [
        "Identify the primary growth vector for Amazon's next phase",
        "Diagnose the AWS AI opportunity and competitive threat from Azure",
        "Propose a growth strategy that addresses Prime saturation",
        "Define the metrics for growth diversification",
        "Articulate the risks of the current investment portfolio",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Prime Renewal Rate", value: "93%", delta: "strong" },
          { label: "Prime Fee", value: "$139/yr", delta: "+17% vs 2 yrs ago" },
          { label: "Prime Lapsed Members", value: "12M", delta: "in last 2 years" },
          { label: "Prime Video Engagement", value: "61% of members", delta: "watch monthly" },
        ],
        metrics: [
          { label: "Prime Renewal Rate", value: "93%", status: "good" },
          { label: "Post-Price-Hike Churn", value: "+2.1pts", status: "concern" },
          { label: "Prime Video Engagement", value: "61%", status: "flat" },
          { label: "Same-Day Delivery Usage", value: "34%", status: "flat" },
        ],
      },
      constraints: [
        "Price hike to $139 triggered 2.1pt churn increase — limited room for another hike",
        "Prime Video sports rights (NFL Thursday Night) are expensive — ROI unclear",
        "Same-day delivery is the #1 retention driver but infrastructure cost is high",
        "Cannot reduce Prime benefits without triggering churn among heavy users",
      ],
      stakeholders: [
        { name: "Prime Members", concern: "Price hike didn't come with visible new benefits" },
        { name: "CFO", concern: "Prime Video sports rights cost must be justified by retention data" },
        { name: "Retail", concern: "Prime members spend 4x non-Prime — retention is core to retail economics" },
        { name: "Content Team", concern: "Needs clearer signal on which Prime Video content drives retention" },
      ],
      objectives: [
        "Diagnose the post-price-hike churn increase by segment",
        "Identify which Prime benefits drive retention vs. which are table stakes",
        "Propose a retention strategy for the 12M lapsed member segment",
        "Define the metrics for Prime health",
        "Articulate what benefits Amazon should add vs. cut",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Advertising Revenue", value: "$47B", delta: "+20% YoY" },
          { label: "Seller Services Revenue", value: "$140B", delta: "+12% YoY" },
          { label: "AWS Margin", value: "37%", delta: "highest segment" },
          { label: "Retail Margin", value: "5.4%", delta: "improving" },
        ],
        metrics: [
          { label: "Ad Revenue Growth", value: "20% YoY", status: "good" },
          { label: "Sponsored Product CTR", value: "8.2%", status: "good" },
          { label: "Seller Take Rate", value: "34%", status: "flat" },
          { label: "Ad Measurement Maturity", value: "Below Google", status: "concern" },
        ],
      },
      constraints: [
        "Seller take rate is already high — further increases risk third-party seller exodus",
        "Advertising measurement and attribution lags Google — enterprise advertisers notice",
        "AWS pricing pressure from Azure is compressing cloud margins",
        "Subscription (Prime) price increases have diminishing returns after recent hike",
      ],
      stakeholders: [
        { name: "Third-Party Sellers", concern: "Total fee burden (commission + ads + fulfillment) is 34% of revenue" },
        { name: "Advertisers", concern: "Amazon Ads measurement is less mature than Google — hard to justify spend" },
        { name: "AWS Customers", concern: "Azure and GCP are offering aggressive discounts to win workloads" },
        { name: "CFO", concern: "Advertising is the highest-margin revenue — protecting its growth is priority 1" },
      ],
      objectives: [
        "Identify the highest-margin monetization levers beyond advertising",
        "Diagnose the advertising measurement gap vs. Google",
        "Propose a monetization architecture that diversifies beyond ads",
        "Define the metrics for monetization health",
        "Articulate what Amazon must not do in pursuing higher monetization",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Third-Party Seller GMV", value: "60% of total", delta: "+2pts YoY" },
          { label: "Counterfeit Removal Rate", value: "99%+", delta: "claimed" },
          { label: "Seller Suspensions (YTD)", value: "14K accounts", delta: "disputes ongoing" },
          { label: "Marketplace Trust Score", value: "68/100", delta: "-6 pts in 2 years" },
        ],
        metrics: [
          { label: "Third-Party GMV Share", value: "60%", status: "good" },
          { label: "Counterfeit Complaints", value: "High volume", status: "concern" },
          { label: "Seller Dispute Resolution", value: "18 days avg", status: "concern" },
          { label: "Buy Box Fairness Score", value: "Contested", status: "concern" },
        ],
      },
      constraints: [
        "Cannot verify all third-party sellers manually at current scale",
        "Buy Box algorithm is under FTC scrutiny for favoring Amazon's own products",
        "Seller appeals process is overwhelmed — 18-day average resolution",
        "Counterfeit issue requires brand partnership and ML investment",
      ],
      stakeholders: [
        { name: "Third-Party Sellers", concern: "Buy Box favoritism and suspension process feel unfair" },
        { name: "Consumers", concern: "Counterfeit products erode trust — hard to distinguish from authentic" },
        { name: "Brand Partners", concern: "Amazon's marketplace makes brand control nearly impossible" },
        { name: "FTC / Regulators", concern: "Buy Box, fees, and self-preferencing are active antitrust focus areas" },
      ],
      objectives: [
        "Diagnose the primary marketplace health issues across seller and buyer dimensions",
        "Identify the interventions that improve trust without reducing GMV",
        "Propose a marketplace governance framework",
        "Define the metrics for marketplace health",
        "Articulate what Amazon must change to address regulatory concerns",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Worker Injury Rate", value: "6.5 per 100", delta: "2x industry avg" },
          { label: "Regulatory Fines (OSHA)", value: "$145M", delta: "last 3 years" },
          { label: "Union Organizing Costs", value: "$14M", delta: "in prevention" },
          { label: "Brand Trust Score", value: "61/100", delta: "-9 pts in 3 years" },
        ],
        metrics: [
          { label: "Warehouse Injury Rate", value: "2x industry avg", status: "concern" },
          { label: "Driver Satisfaction Score", value: "52/100", status: "concern" },
          { label: "Brand Trust Score", value: "61/100", status: "concern" },
          { label: "OSHA Citations Active", value: "28", status: "concern" },
        ],
      },
      constraints: [
        "Speed metrics (packages per hour) create structural injury incentives",
        "Delivery partner (DSP) network creates arms-length labor accountability",
        "Union organizing in warehouses creates legal constraints on communication",
        "Trust issues are multi-dimensional — labor, counterfeits, seller treatment, data privacy",
      ],
      stakeholders: [
        { name: "Warehouse Workers", concern: "Injury rates are too high — pace requirements are unsafe" },
        { name: "Regulators (OSHA, FTC)", concern: "Labor safety, antitrust, and marketplace fairness are all active" },
        { name: "Consumers", concern: "Labor and counterfeit issues are creating brand trust decline" },
        { name: "Institutional Investors", concern: "ESG concerns are growing — labor practices are a headline risk" },
      ],
      objectives: [
        "Diagnose the primary trust deficits across labor, product quality, and seller treatment",
        "Identify the highest-leverage trust interventions",
        "Propose a trust strategy that addresses the injury rate specifically",
        "Define the metrics for trust health across dimensions",
        "Articulate what Amazon must do proactively vs. what it is forced to do reactively",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "India Retail Investment", value: "$6.5B committed", delta: "through 2030" },
          { label: "India Retail Revenue", value: "$5B", delta: "+28% YoY" },
          { label: "Flipkart Market Share (India)", value: "48%", delta: "vs Amazon 26%" },
          { label: "India AWS Revenue", value: "$1.2B", delta: "+34% YoY" },
        ],
        metrics: [
          { label: "India Retail Market Share", value: "26%", status: "concern" },
          { label: "India Seller Count", value: "1.3M", status: "good" },
          { label: "India Prime Members", value: "12M", status: "flat" },
          { label: "Regulatory Risk (India)", value: "High", status: "concern" },
        ],
      },
      constraints: [
        "India FDI rules restrict Amazon from selling its own inventory directly",
        "Flipkart (Walmart-backed) has deeper local relationships and logistics",
        "India government has shown willingness to protect local players",
        "AWS India growth is strong but retail India is still unprofitable",
      ],
      stakeholders: [
        { name: "India Government", concern: "FDI violations and impact on local small business" },
        { name: "India Sellers", concern: "Amazon's preferred seller structure feels like unfair competition" },
        { name: "CFO", concern: "India retail is unprofitable — $6.5B investment needs a payback plan" },
        { name: "India Customers", concern: "Flipkart has stronger vernacular language and rural reach" },
      ],
      objectives: [
        "Diagnose why Amazon India has 26% market share despite $6.5B investment",
        "Identify the structural barriers — regulatory, product, or logistics",
        "Propose a strategy to close the gap with Flipkart",
        "Define the metrics for India market success",
        "Articulate whether the India retail bet is still worth the investment",
      ],
    },
  },

  // ─── LINKEDIN ───────────────────────────────────────────────────────────────
  linkedin: {
    growth: {
      context: {
        financials: [
          { label: "Revenue", value: "$15B", delta: "+10% YoY" },
          { label: "Professional Segment MAU Growth", value: "+2% YoY", delta: "slowing" },
          { label: "Student Segment MAU Growth", value: "+18% YoY", delta: "growing" },
          { label: "Student Engagement (Session Length)", value: "-34% vs Pro", delta: "below professional" },
        ],
        metrics: [
          { label: "Professional MAU Growth", value: "2% YoY", status: "concern" },
          { label: "Student MAU Growth", value: "18% YoY", status: "flat" },
          { label: "Student → Pro Conversion (3yr)", value: "28%", status: "concern" },
          { label: "Feed Engagement (Students)", value: "Low", status: "concern" },
        ],
      },
      constraints: [
        "Student growth is not converting to professional engagement at the expected rate",
        "Professional segment growth is near ceiling in US and Western Europe",
        "LinkedIn Learning is the primary student value prop but retention is low",
        "Cannot use Facebook-style social features without damaging professional brand",
      ],
      stakeholders: [
        { name: "CEO (Ryan Roslansky)", concern: "Student growth not converting — need a path to professional engagement" },
        { name: "Microsoft (Parent)", concern: "LinkedIn must show growth to justify $26B acquisition price" },
        { name: "Talent Solutions Customers", concern: "Student profiles are lower quality than professional profiles" },
        { name: "Students", concern: "LinkedIn feels formal and intimidating for early-career users" },
      ],
      objectives: [
        "Diagnose why student growth is not converting to professional engagement",
        "Identify the product interventions that bridge student to professional",
        "Propose a growth strategy for the professional segment beyond saturation markets",
        "Define the metrics for student-to-professional conversion",
        "Articulate what LinkedIn must not do to serve students",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Premium Retention (12mo)", value: "61%", delta: "-8% YoY" },
          { label: "Job Seeker Churn (90d, no job)", value: "78%", delta: "high" },
          { label: "Premium ARPU", value: "$39/mo", delta: "Career tier" },
          { label: "Job Seeker → Hired Rate", value: "22%", delta: "within 90 days" },
        ],
        metrics: [
          { label: "Premium 12mo Retention", value: "61%", status: "concern" },
          { label: "Job Seeker Churn (no role)", value: "78%", status: "concern" },
          { label: "InMail Response Rate", value: "18%", status: "concern" },
          { label: "Job Match Quality Score", value: "Moderate", status: "flat" },
        ],
      },
      constraints: [
        "Job market conditions (hiring slowdown) are affecting product NPS — external factor",
        "InMail system is spammy — response rates are declining",
        "Cannot guarantee job placement without fundamentally changing the product",
        "AI job matching is improving but not differentiated enough from free tier",
      ],
      stakeholders: [
        { name: "Job Seeker Premium Users", concern: "Paying $39/mo but not getting a job — not seeing Premium value" },
        { name: "Recruiters", concern: "InMail quality has declined — too many templates and spam" },
        { name: "Finance", concern: "61% retention at $39/mo is below the model — ARPU must offset churn" },
        { name: "Product", concern: "Premium value prop is unclear vs. free tier for non-job-seekers" },
      ],
      objectives: [
        "Diagnose why Premium retention is 61% and job seeker churn is 78%",
        "Identify the Premium value exchange that is broken",
        "Propose a retention strategy that works even in a slow hiring market",
        "Define the leading indicators of Premium health",
        "Articulate what LinkedIn must change about the Premium proposition",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Talent Solutions Revenue", value: "$7B", delta: "+6% YoY" },
          { label: "Marketing Solutions Revenue", value: "$5B", delta: "+12% YoY" },
          { label: "Premium Subscriptions", value: "$2B", delta: "+8% YoY" },
          { label: "Greenhouse/Lever Market Share", value: "+8pts", delta: "last 2 years" },
        ],
        metrics: [
          { label: "Talent Solutions Growth", value: "6% YoY", status: "concern" },
          { label: "Mid-Market Win Rate", value: "-12pts vs Greenhouse", status: "concern" },
          { label: "Job Posting Fill Rate", value: "34%", status: "flat" },
          { label: "Recruiter Seat Renewal", value: "78%", status: "flat" },
        ],
      },
      constraints: [
        "Talent Solutions product has not had a major update in 3 years",
        "Greenhouse and Lever are winning mid-market with better ATS integration",
        "Cannot bundle with Microsoft 365 for enterprise without regulatory scrutiny",
        "Hiring slowdown in tech sector is directly reducing Recruiter seat demand",
      ],
      stakeholders: [
        { name: "HR / Talent Buyers", concern: "LinkedIn Recruiter is expensive vs. Greenhouse — ROI is unclear" },
        { name: "Finance", concern: "Talent Solutions is largest revenue segment — share loss is existential" },
        { name: "Microsoft (Parent)", concern: "LinkedIn monetization must grow to justify enterprise integration investment" },
        { name: "Product", concern: "Talent Solutions needs a major product refresh to compete" },
      ],
      objectives: [
        "Diagnose the competitive threat from Greenhouse and Lever in mid-market",
        "Identify the product gaps that are driving share loss",
        "Propose a Talent Solutions refresh strategy",
        "Define the metrics for Talent Solutions competitiveness",
        "Articulate what LinkedIn must invest in to defend its core business",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Feed Ad Revenue", value: "$4.2B", delta: "+10% YoY" },
          { label: "Feed Content Engagement", value: "-12pts NPS", delta: "declining" },
          { label: "Viral/Engagement-Bait Posts", value: "+41% QoQ", delta: "rising" },
          { label: "Expert Content Engagement", value: "-8% QoQ", delta: "falling" },
        ],
        metrics: [
          { label: "Feed Quality NPS", value: "-12 pts QoQ", status: "concern" },
          { label: "Engagement-Bait Share", value: "+41% QoQ", status: "concern" },
          { label: "Expert Content Share", value: "-8% QoQ", status: "concern" },
          { label: "Creator Posting Frequency", value: "Declining (experts)", status: "concern" },
        ],
      },
      constraints: [
        "Engagement-bait content drives DAU metrics — suppressing it hurts short-term engagement",
        "Expert creators are posting less because personal posts outperform professional ones",
        "Algorithm changes are politically sensitive — past changes caused creator backlash",
        "Ad revenue is tied to engagement — reducing engagement has direct revenue impact",
      ],
      stakeholders: [
        { name: "Professional Users", concern: "Feed is full of motivational posts and polls — not professional insights" },
        { name: "Expert Creators", concern: "Their expertise content gets lower reach than viral personal stories" },
        { name: "Advertisers", concern: "Ad adjacency to low-quality content is a brand safety concern" },
        { name: "LinkedIn Product Team", concern: "Any algorithm change affecting engagement triggers executive review" },
      ],
      objectives: [
        "Diagnose why feed quality is declining despite strong engagement metrics",
        "Identify the algorithm and incentive changes that would improve quality",
        "Propose a feed strategy that balances quality and engagement",
        "Define the metrics for feed health that go beyond raw engagement",
        "Articulate the tradeoffs between engagement metrics and professional value",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Fake Profile Reports (YTD)", value: "12M+", delta: "flagged" },
          { label: "Recruiter Spam Volume", value: "+28% YoY", delta: "rising" },
          { label: "Platform Manipulation Cases", value: "Active regulatory review", delta: "ongoing" },
          { label: "User Trust NPS", value: "44", delta: "-11 pts in 2 years" },
        ],
        metrics: [
          { label: "Fake Profile Rate", value: "Est. 4-6% of MAU", status: "concern" },
          { label: "Spam InMail Rate", value: "38%", status: "concern" },
          { label: "User Trust NPS", value: "44", status: "concern" },
          { label: "Content Authenticity Score", value: "Low", status: "concern" },
        ],
      },
      constraints: [
        "Fake profile detection at 900M+ member scale is an ML problem with high false positives",
        "Cannot remove profiles without appeal process — legal exposure",
        "Recruiter spam comes from paying customers — blocking them has revenue impact",
        "AI-generated content is flooding the feed — authenticity detection is immature",
      ],
      stakeholders: [
        { name: "Professional Users", concern: "Spam and fake connection requests are degrading the experience" },
        { name: "Recruiters (Paying)", concern: "Spam classification is incorrectly flagging legitimate outreach" },
        { name: "Microsoft (Parent)", concern: "LinkedIn trust issues affect Microsoft's enterprise reputation" },
        { name: "Regulatory", concern: "Profile authenticity and data practices are under review in EU" },
      ],
      objectives: [
        "Diagnose the primary trust issues — fake profiles, spam, or content authenticity",
        "Identify the interventions that reduce spam without penalizing legitimate outreach",
        "Propose a trust strategy for the professional network context",
        "Define the metrics for platform trust health",
        "Articulate what LinkedIn must do about AI-generated content specifically",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "LinkedIn Learning Revenue", value: "$1.5B", delta: "+12% YoY" },
          { label: "Coursera Revenue (Competitor)", value: "$635M", delta: "+14% YoY" },
          { label: "Enterprise Learning TAM", value: "$50B", delta: "addressable" },
          { label: "Learning Completion Rate", value: "18%", delta: "low engagement" },
        ],
        metrics: [
          { label: "Learning Completion Rate", value: "18%", status: "concern" },
          { label: "Enterprise Learning Win Rate", value: "34%", status: "flat" },
          { label: "Job Outcome Attribution", value: "Low", status: "concern" },
          { label: "Course Freshness Score", value: "Aging catalog", status: "concern" },
        ],
      },
      constraints: [
        "Course completion rates (18%) are well below industry standards",
        "LinkedIn's advantage is job market data — not being used to personalize learning",
        "Coursera has stronger academic credentials and university partnerships",
        "Cannot match Coursera on breadth without significant content investment",
      ],
      stakeholders: [
        { name: "Enterprise L&D Buyers", concern: "Completion rates are too low to justify LinkedIn Learning investment" },
        { name: "Individual Learners", concern: "Courses don't feel connected to actual job outcomes" },
        { name: "Finance", concern: "Learning revenue must grow to diversify beyond Talent Solutions" },
        { name: "Content Team", concern: "Catalog is aging — update velocity lags Coursera and Udemy" },
      ],
      objectives: [
        "Diagnose why LinkedIn Learning completion rates are 18%",
        "Identify how LinkedIn's job market data can differentiate the product",
        "Propose a Learning strategy that uses LinkedIn's unique assets",
        "Define the metrics for Learning product health",
        "Articulate the competitive strategy vs. Coursera specifically",
      ],
    },
  },

  // ─── SHOPIFY ────────────────────────────────────────────────────────────────
  shopify: {
    growth: {
      context: {
        financials: [
          { label: "Revenue", value: "$7.1B", delta: "+25% YoY" },
          { label: "GMV", value: "$235B", delta: "+22% YoY" },
          { label: "Merchant Count", value: "2M+", delta: "+18% YoY" },
          { label: "Enterprise (Plus) Revenue Share", value: "28%", delta: "+4pts YoY" },
        ],
        metrics: [
          { label: "SMB Merchant Growth", value: "18% YoY", status: "good" },
          { label: "Enterprise Plus Growth", value: "+4pts share", status: "good" },
          { label: "Merchant Churn (Year 1)", value: "38%", status: "concern" },
          { label: "GMV per Merchant", value: "+3% YoY", status: "flat" },
        ],
      },
      constraints: [
        "Year 1 merchant churn at 38% means acquisition cost is not recouped quickly",
        "Enterprise Plus growth requires a different sales motion than self-serve SMB",
        "Cannot compete with Amazon's fulfillment network in cost or speed",
        "International expansion requires local payment and regulatory support",
      ],
      stakeholders: [
        { name: "CEO (Tobi)", concern: "Year 1 churn is the biggest lever on LTV — must improve activation" },
        { name: "Enterprise Sales", concern: "Plus deals require longer cycles than current org supports" },
        { name: "Merchants", concern: "First-time merchants struggle with marketing after launch" },
        { name: "Finance", concern: "SMB CAC payback is 18 months — churn is too high" },
      ],
      objectives: [
        "Diagnose the primary driver of 38% year 1 merchant churn",
        "Identify the growth levers that improve GMV per merchant",
        "Propose a growth strategy that addresses both SMB and enterprise",
        "Define the metrics for merchant health",
        "Articulate the right balance of SMB vs. enterprise investment",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Year 1 Merchant Churn", value: "38%", delta: "high" },
          { label: "Year 2+ Merchant Churn", value: "8%", delta: "strong" },
          { label: "Merchant LTV (Year 1 Survivor)", value: "$8,400", delta: "+22% vs churned" },
          { label: "First Sale Conversion", value: "61%", delta: "of new merchants" },
        ],
        metrics: [
          { label: "Year 1 Churn", value: "38%", status: "concern" },
          { label: "First Sale Rate", value: "61%", status: "flat" },
          { label: "30-Day Activation Rate", value: "44%", status: "concern" },
          { label: "Marketing App Adoption", value: "28%", status: "concern" },
        ],
      },
      constraints: [
        "39% of new merchants never make their first sale — activation is broken",
        "Marketing tools exist in the app ecosystem but discovery is low",
        "Cannot assign success managers to all SMB accounts — economics don't work",
        "Product complexity is high — merchants are overwhelmed in first 30 days",
      ],
      stakeholders: [
        { name: "New Merchants", concern: "Store is set up but getting first customer is too hard" },
        { name: "Finance", concern: "38% year 1 churn makes SMB CAC payback model fragile" },
        { name: "Partner Ecosystem", concern: "App partners want merchant success but referral motion is broken" },
        { name: "Product", concern: "Onboarding is feature-focused, not outcome-focused" },
      ],
      objectives: [
        "Diagnose why 38% of year 1 merchants churn and 39% never make a first sale",
        "Identify the highest-leverage activation interventions",
        "Propose a retention strategy that works at SMB scale without human touch",
        "Define the metrics for merchant activation health",
        "Articulate what Shopify must do in the first 30 days to change outcomes",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Subscription Revenue", value: "$1.8B", delta: "+12% YoY" },
          { label: "Merchant Solutions Revenue", value: "$5.3B", delta: "+30% YoY" },
          { label: "Shopify Payments Attach Rate", value: "61%", delta: "+4pts YoY" },
          { label: "Shopify Capital Deployed", value: "$4.5B", delta: "+40% YoY" },
        ],
        metrics: [
          { label: "Merchant Solutions % of Rev", value: "75%", status: "good" },
          { label: "Payments Attach Rate", value: "61%", status: "good" },
          { label: "Capital Attach Rate", value: "18%", status: "flat" },
          { label: "App Ecosystem Revenue", value: "$1.4B", status: "good" },
        ],
      },
      constraints: [
        "Subscription revenue growth is slowing as market matures — merchant solutions must carry growth",
        "Payments attach in markets where Shopify Payments isn't available (EU, LatAm) is 0%",
        "Capital loss rates in economic downturn are a risk to the model",
        "Enterprise Plus pricing is being challenged by BigCommerce and Adobe Commerce",
      ],
      stakeholders: [
        { name: "CFO", concern: "Merchant solutions at 75% of revenue is good but Capital loss rate is a risk" },
        { name: "Enterprise Merchants", concern: "Plus pricing has increased but feature velocity vs BigCommerce is unclear" },
        { name: "International Merchants", concern: "Shopify Payments unavailability in their markets reduces value" },
        { name: "App Partners", concern: "App store take rate changes affect their business models" },
      ],
      objectives: [
        "Identify the monetization levers beyond Shopify Payments",
        "Diagnose the international payments gap and its revenue impact",
        "Propose a monetization architecture for the next 2 years",
        "Define the metrics for monetization health",
        "Articulate the risks of the current Merchant Solutions concentration",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "App Store Revenue", value: "$1.4B", delta: "+28% YoY" },
          { label: "App Partner Count", value: "8,000+", delta: "+22% YoY" },
          { label: "App Store Take Rate", value: "20%", delta: "recently reduced from 30%" },
          { label: "Top 10 Apps GMV Contribution", value: "34%", delta: "concentrated" },
        ],
        metrics: [
          { label: "App Adoption Rate", value: "3.2 apps/merchant avg", status: "flat" },
          { label: "App Quality Score", value: "Mixed", status: "concern" },
          { label: "Partner Retention", value: "78%", status: "flat" },
          { label: "Merchant App Satisfaction", value: "62/100", status: "concern" },
        ],
      },
      constraints: [
        "8,000+ apps creates quality and discoverability problems for merchants",
        "Take rate reduction from 30% to 20% was necessary but reduces platform revenue",
        "Top apps have significant leverage — threatening to leave if economics worsen",
        "Native Shopify features compete with app partners — tension in the ecosystem",
      ],
      stakeholders: [
        { name: "App Partners", concern: "Shopify builds features that compete with their apps" },
        { name: "Merchants", concern: "App ecosystem is overwhelming — hard to find the right apps" },
        { name: "Finance", concern: "Take rate reduction means platform revenue must be recouped elsewhere" },
        { name: "Top App Partners", concern: "Platform dependency risk — Shopify could native-ize their feature" },
      ],
      objectives: [
        "Diagnose the health of the Shopify app ecosystem",
        "Identify the tension between native features and app partner territory",
        "Propose an ecosystem strategy that grows partner value and Shopify revenue",
        "Define the metrics for marketplace health",
        "Articulate the boundary between what Shopify should build vs. leave to partners",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Fraud-Related Chargebacks", value: "$180M/yr", delta: "+18% YoY" },
          { label: "Merchant Fraud Disputes", value: "12K/mo", delta: "growing" },
          { label: "Consumer Trust (Shopify Stores)", value: "61/100", delta: "-8 pts" },
          { label: "Brand Impersonation Cases", value: "4,400/mo", delta: "+34% YoY" },
        ],
        metrics: [
          { label: "Chargeback Rate", value: "0.8%", status: "concern" },
          { label: "Brand Impersonation Rate", value: "+34% YoY", status: "concern" },
          { label: "Consumer Trust Score", value: "61/100", status: "concern" },
          { label: "Fraud Detection Accuracy", value: "88%", status: "flat" },
        ],
      },
      constraints: [
        "Cannot verify all 2M+ merchants manually — scale constraint",
        "Fraud detection false positives hurt legitimate merchants",
        "Brand impersonation requires takedown process that takes 3–7 days",
        "Consumer trust in Shopify stores is indirect — they trust the merchant, not Shopify",
      ],
      stakeholders: [
        { name: "Consumers", concern: "Difficulty distinguishing legitimate Shopify stores from scam sites" },
        { name: "Legitimate Merchants", concern: "Fraud from bad actors damages trust in all Shopify stores" },
        { name: "Brand Partners", concern: "Impersonation stores are stealing their customers and damaging brand" },
        { name: "Finance", concern: "Chargeback costs are rising — Shopify absorbs some as platform risk" },
      ],
      objectives: [
        "Diagnose the primary trust risks in the Shopify merchant ecosystem",
        "Identify the interventions that improve consumer trust at scale",
        "Propose a trust strategy for brand impersonation specifically",
        "Define the metrics for platform trust health",
        "Articulate the tradeoffs between merchant acquisition and quality thresholds",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "International Revenue Share", value: "28%", delta: "of total" },
          { label: "EU Merchant Growth", value: "+34% YoY", delta: "good" },
          { label: "SEA Merchant Growth", value: "+41% YoY", delta: "good" },
          { label: "International Payments Support", value: "Limited", delta: "gap vs US" },
        ],
        metrics: [
          { label: "International Revenue Share", value: "28%", status: "concern" },
          { label: "Cross-border Payment Success", value: "81%", status: "concern" },
          { label: "Local Payment Method Support", value: "Partial", status: "concern" },
          { label: "Localization Completeness", value: "60%", status: "concern" },
        ],
      },
      constraints: [
        "Shopify Payments unavailable in most SEA and LatAm markets — forces third-party gateways",
        "Local payment methods (GoPay, OVO in Indonesia; PIX in Brazil) require local partnerships",
        "GDPR and local data regulations add compliance overhead",
        "English-first platform disadvantages non-English speaking markets",
      ],
      stakeholders: [
        { name: "International Merchants", concern: "Payment options are limited — losing sales to local platforms" },
        { name: "Finance", concern: "International expansion requires local infrastructure investment" },
        { name: "Regulatory (EU)", concern: "GDPR compliance requirements are stricter than US standards" },
        { name: "Payments Team", concern: "Local payment partnerships require dedicated BD and engineering" },
      ],
      objectives: [
        "Diagnose the primary barriers to Shopify's international growth",
        "Identify the right market prioritization for international expansion",
        "Propose an internationalization strategy with clear sequencing",
        "Define the metrics for international market success",
        "Articulate the payments strategy for markets where Shopify Payments is unavailable",
      ],
    },
  },

  // ─── FIGMA ──────────────────────────────────────────────────────────────────
  figma: {
    growth: {
      context: {
        financials: [
          { label: "ARR", value: "$600M+", delta: "+40% YoY" },
          { label: "Enterprise Customer Count", value: "500+", delta: "+30% YoY" },
          { label: "Dev Mode Revenue", value: "New", delta: "launched 2023" },
          { label: "Adobe Acquisition (Blocked)", value: "$20B", delta: "regulatory block" },
        ],
        metrics: [
          { label: "ARR Growth", value: "40% YoY", status: "good" },
          { label: "Enterprise Expansion Rate", value: "+22% seats", status: "good" },
          { label: "Developer Adoption (Dev Mode)", value: "Early", status: "flat" },
          { label: "Competitive Win Rate vs Sketch", value: "78%", status: "good" },
        ],
      },
      constraints: [
        "Adobe acquisition blocked — must grow independently",
        "Sketch and Framer are still credible alternatives in specific segments",
        "Dev Mode is new — developer workflows are different from designer workflows",
        "Enterprise sales motion is maturing but requires significant investment",
      ],
      stakeholders: [
        { name: "CEO (Dylan Field)", concern: "Post-Adobe block — must accelerate independent growth path" },
        { name: "Design Teams", concern: "Figma AI features must not compromise design quality" },
        { name: "Developer Teams", concern: "Dev Mode must integrate with existing code workflows" },
        { name: "Enterprise IT", concern: "Security and compliance requirements for design files with sensitive data" },
      ],
      objectives: [
        "Identify the primary growth vector post-Adobe acquisition block",
        "Diagnose the developer workflow opportunity with Dev Mode",
        "Propose a growth strategy that expands beyond design teams",
        "Define the metrics for growth into the developer segment",
        "Articulate the competitive threats and how to defend against them",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Net Revenue Retention", value: "140%+", delta: "strong" },
          { label: "Enterprise Churn", value: "4%", delta: "low" },
          { label: "Starter Plan Conversion to Pro", value: "28%", delta: "of free users" },
          { label: "Designer Churn to Framer", value: "8% of at-risk", delta: "declining" },
        ],
        metrics: [
          { label: "Net Revenue Retention", value: "140%+", status: "good" },
          { label: "Enterprise Churn", value: "4%", status: "good" },
          { label: "Free-to-Pro Conversion", value: "28%", status: "flat" },
          { label: "Design System Adoption", value: "54%", status: "flat" },
        ],
      },
      constraints: [
        "Framer is winning on motion design and developer handoff in some segments",
        "Canva is growing in non-professional design — potential bottom-up threat",
        "AI design tools (Galileo, Uizard) are emerging as faster prototyping alternatives",
        "Enterprise accounts are strong but mid-market expansion is slower than expected",
      ],
      stakeholders: [
        { name: "Design Teams", concern: "AI tools threatening to commoditize early-stage design" },
        { name: "Enterprise IT", concern: "Design system governance and version control are friction points" },
        { name: "Finance", concern: "140% NRR is exceptional — must understand what drives it and protect it" },
        { name: "Product", concern: "Framer's motion capabilities are creating departure risk in animation-heavy teams" },
      ],
      objectives: [
        "Diagnose what drives Figma's 140% NRR and what threatens it",
        "Identify the retention risks from Framer and AI tools",
        "Propose a retention strategy that protects the enterprise base",
        "Define the metrics for retention health",
        "Articulate what Figma must build to prevent Framer from taking the motion design segment",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "ARR", value: "$600M+", delta: "+40% YoY" },
          { label: "Enterprise Plan ARPU", value: "$45/seat/mo", delta: "flat" },
          { label: "Dev Mode Revenue", value: "Early", delta: "+$5/seat/mo" },
          { label: "FigJam Revenue", value: "$3/seat/mo", delta: "low attach" },
        ],
        metrics: [
          { label: "Dev Mode Attach Rate", value: "18%", status: "concern" },
          { label: "FigJam Attach Rate", value: "28%", status: "flat" },
          { label: "Enterprise ARPU Growth", value: "Flat", status: "concern" },
          { label: "Plugin Revenue Share", value: "0%", status: "concern" },
        ],
      },
      constraints: [
        "Developer pricing must not be perceived as a tax on existing enterprise deals",
        "FigJam is competing with Miro and Mural at lower price points",
        "Plugin ecosystem generates no revenue for Figma currently",
        "Raising enterprise ARPU requires demonstrable new value delivery",
      ],
      stakeholders: [
        { name: "CFO", concern: "ARR growth is strong but ARPU is flat — must expand per-seat revenue" },
        { name: "Enterprise Design Teams", concern: "Any per-seat price increase requires demonstrable new value" },
        { name: "Developers", concern: "Dev Mode pricing must fit within engineering team budget cycles" },
        { name: "Plugin Developers", concern: "Would support a revenue share model if fair" },
      ],
      objectives: [
        "Identify the monetization levers beyond base seat pricing",
        "Diagnose the Dev Mode and FigJam attach rate gaps",
        "Propose a monetization architecture for the design-to-development workflow",
        "Define the metrics for monetization health",
        "Articulate how to increase ARPU without triggering enterprise pushback",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Plugin/Template Installs", value: "20M+", delta: "cumulative" },
          { label: "Figma Community Files", value: "2M+", delta: "+40% YoY" },
          { label: "Plugin Marketplace Revenue", value: "$0", delta: "free currently" },
          { label: "Enterprise Plugin Usage", value: "61%", delta: "use at least one plugin" },
        ],
        metrics: [
          { label: "Plugin Marketplace Revenue", value: "$0", status: "concern" },
          { label: "Community File Downloads", value: "+40% YoY", status: "good" },
          { label: "Plugin Developer Count", value: "4,000+", status: "good" },
          { label: "Enterprise Plugin Approval Rate", value: "28%", status: "concern" },
        ],
      },
      constraints: [
        "Plugin marketplace currently generates no revenue — strategic decision not yet made",
        "Enterprise plugin approval process is too slow — IT gatekeeping delays adoption",
        "Community content quality varies — enterprise clients want curated libraries",
        "Plugin developers have no monetization path — sustainability risk",
      ],
      stakeholders: [
        { name: "Plugin Developers", concern: "No monetization path — building plugins is charity work" },
        { name: "Enterprise IT", concern: "Plugin security review process is too slow and manual" },
        { name: "Design Teams", concern: "Community file quality is inconsistent — need curation" },
        { name: "Finance", concern: "Marketplace with 20M+ installs generates $0 — significant missed opportunity" },
      ],
      objectives: [
        "Assess the opportunity to monetize the Figma plugin marketplace",
        "Identify the right revenue model for plugins and community content",
        "Propose a marketplace strategy that incentivizes quality",
        "Define the metrics for a healthy design marketplace",
        "Articulate what Figma must not do when monetizing the marketplace",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Design File Security Incidents", value: "3 reported", delta: "last 18 months" },
          { label: "Enterprise Security Reviews Failed", value: "8%", delta: "of new enterprise deals" },
          { label: "SOC 2 Type II", value: "Certified", delta: "current" },
          { label: "Data Residency Requests", value: "+34% YoY", delta: "concern" },
        ],
        metrics: [
          { label: "Enterprise Security Win Rate", value: "91%", status: "good" },
          { label: "Data Residency Compliance", value: "Partial", status: "concern" },
          { label: "Plugin Security Incidents", value: "2 reported", status: "concern" },
          { label: "Admin Control Satisfaction", value: "68/100", status: "flat" },
        ],
      },
      constraints: [
        "Cloud-native architecture creates data residency challenges for EU clients",
        "Plugin ecosystem creates a security surface area Figma doesn't fully control",
        "Design files contain unreleased product IP — sensitivity is high for enterprise",
        "GDPR compliance requires data processing agreements with all enterprise clients",
      ],
      stakeholders: [
        { name: "Enterprise IT / Security", concern: "Design files contain sensitive IP — cloud-only storage is a risk" },
        { name: "EU Enterprise Clients", concern: "GDPR and data residency requirements are not fully met" },
        { name: "Design Teams", concern: "Plugin security incidents create concern about third-party access" },
        { name: "Legal", concern: "Data processing agreements are complex at enterprise scale" },
      ],
      objectives: [
        "Diagnose the primary security and trust barriers to enterprise expansion",
        "Identify the data residency solutions that would unblock EU deals",
        "Propose a trust strategy for the enterprise segment",
        "Define the metrics for enterprise security health",
        "Articulate the tradeoffs between cloud-native architecture and enterprise security requirements",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "APAC Revenue Share", value: "12%", delta: "of total ARR" },
          { label: "APAC Growth Rate", value: "+48% YoY", delta: "fastest region" },
          { label: "Japan Enterprise Deals", value: "18 closed", delta: "last 12 months" },
          { label: "India Design Team Growth", value: "+61% YoY", delta: "strongest organic" },
        ],
        metrics: [
          { label: "APAC Revenue Share", value: "12%", status: "concern" },
          { label: "APAC Sales Team Size", value: "Small", status: "concern" },
          { label: "Japan Enterprise Win Rate", value: "34%", status: "concern" },
          { label: "India PLG Conversion", value: "18%", status: "flat" },
        ],
      },
      constraints: [
        "APAC enterprise sales requires local language support and presence",
        "Japan enterprise procurement is formal and slow — mismatched with Figma's PLG motion",
        "India has large design talent pool but enterprise budgets are smaller",
        "APAC timezone support is a gap — customer success is US/EU focused",
      ],
      stakeholders: [
        { name: "APAC Design Teams", concern: "Support quality and timezone coverage are lagging US/EU" },
        { name: "Japan Enterprise IT", concern: "Japanese-language interface and support are required for procurement" },
        { name: "Finance", concern: "APAC requires local office investment — payback timeline unclear" },
        { name: "CEO", concern: "APAC is a significant growth opportunity but requires different GTM" },
      ],
      objectives: [
        "Diagnose the primary barriers to APAC expansion",
        "Identify the right market prioritization — Japan, India, or SEA",
        "Propose an APAC expansion strategy with clear sequencing",
        "Define the metrics for APAC market success",
        "Articulate how the GTM motion must change from PLG to enterprise in Japan",
      ],
    },
  },

  // ─── NOTION ─────────────────────────────────────────────────────────────────
  notion: {
    growth: {
      context: {
        financials: [
          { label: "ARR", value: "$250M+", delta: "+50% YoY" },
          { label: "Paying Users", value: "4M+", delta: "+40% YoY" },
          { label: "Enterprise Customer Count", value: "200+", delta: "+60% YoY" },
          { label: "Free User Base", value: "20M+", delta: "+35% YoY" },
        ],
        metrics: [
          { label: "ARR Growth", value: "50% YoY", status: "good" },
          { label: "Free-to-Paid Conversion", value: "20%", status: "flat" },
          { label: "Enterprise NRR", value: "130%+", status: "good" },
          { label: "Solo User Churn", value: "28% annual", status: "concern" },
        ],
      },
      constraints: [
        "Solo user churn is high — free tier is sticky but paid solo conversion is weak",
        "Competing with Microsoft 365 and Google Workspace in enterprise requires deep IT integration",
        "Notion AI is a differentiator but monetization is still maturing",
        "International growth requires localization investment",
      ],
      stakeholders: [
        { name: "CEO (Ivan Zhao)", concern: "Enterprise is growing fast — must build the sales and CS muscle" },
        { name: "Individual Users", concern: "Notion AI pricing adds cost on top of existing subscription" },
        { name: "Enterprise IT", concern: "Security and admin controls are maturing but still behind Confluence" },
        { name: "Finance", concern: "Solo user churn is a drag on ARR — enterprise must compensate" },
      ],
      objectives: [
        "Identify the primary growth driver — enterprise expansion vs. free-to-paid conversion",
        "Diagnose the solo user churn problem",
        "Propose a growth strategy that leverages Notion AI",
        "Define the metrics for growth health",
        "Articulate the right balance of enterprise vs. individual investment",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Solo User Annual Churn", value: "28%", delta: "high" },
          { label: "Team Plan Churn", value: "12%", delta: "moderate" },
          { label: "Enterprise Churn", value: "4%", delta: "low" },
          { label: "Notion AI Retention Lift", value: "+8%", delta: "for AI users" },
        ],
        metrics: [
          { label: "Solo User Churn", value: "28%", status: "concern" },
          { label: "Team Plan Churn", value: "12%", status: "flat" },
          { label: "Weekly Active Rate (Solo)", value: "44%", status: "concern" },
          { label: "Database Usage (Solo)", value: "22%", status: "concern" },
        ],
      },
      constraints: [
        "Solo users who don't use databases rarely stay past 3 months",
        "Notion is powerful but complex — cognitive overhead drives churn",
        "Notion AI adds $8/mo — felt as expensive by solo users",
        "Competitor Obsidian is winning solo users who want local-first, privacy-focused notes",
      ],
      stakeholders: [
        { name: "Solo Users", concern: "Notion is too complex for simple note-taking — feeling overwhelmed" },
        { name: "Finance", concern: "28% solo churn means the free-to-paid investment has a leaky bucket" },
        { name: "Product", concern: "Reducing complexity might compromise the power that enterprise users need" },
        { name: "Notion AI Team", concern: "AI should be driving retention but adoption among solo users is low" },
      ],
      objectives: [
        "Diagnose the root cause of 28% solo user annual churn",
        "Identify the activation behaviors that predict retention",
        "Propose a retention strategy for solo users specifically",
        "Define the leading indicators of solo user health",
        "Articulate the tradeoff between product simplicity and power",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Notion AI Revenue", value: "$40M ARR", delta: "year 1" },
          { label: "AI Add-on Price", value: "$8/mo/user", delta: "on top of subscription" },
          { label: "AI Attach Rate", value: "18%", delta: "of paid users" },
          { label: "Competitor Bundled AI", value: "MS Copilot $30/mo", delta: "all-in" },
        ],
        metrics: [
          { label: "AI Add-on Attach Rate", value: "18%", status: "concern" },
          { label: "AI Feature Usage (Attached)", value: "41%", status: "concern" },
          { label: "Enterprise AI Adoption", value: "34%", status: "flat" },
          { label: "AI Churn Rate", value: "22%", status: "concern" },
        ],
      },
      constraints: [
        "AI is sold as an add-on — creates friction vs. Microsoft's bundled Copilot",
        "18% attach rate means 82% of paid users don't see AI value or the price is too high",
        "AI feature usage among attached users is only 41% — discovery problem",
        "Enterprise buyers compare Notion AI cost to Microsoft 365 Copilot all-in pricing",
      ],
      stakeholders: [
        { name: "CFO", concern: "AI is the margin story — 18% attach rate is below target" },
        { name: "Individual Users", concern: "$8/mo add-on on top of $8-16/mo subscription feels expensive" },
        { name: "Enterprise Buyers", concern: "Notion AI vs. Copilot — Microsoft bundle is easier to justify" },
        { name: "Product", concern: "AI features need to be embedded in the core workflow to drive attach" },
      ],
      objectives: [
        "Diagnose why AI attach rate is 18% and feature usage is only 41%",
        "Identify the right monetization model for AI — add-on vs. bundled",
        "Propose an AI monetization strategy that improves attach rate",
        "Define the metrics for AI monetization health",
        "Articulate the tradeoffs between AI pricing and competitive positioning vs. Microsoft",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Template Gallery Downloads", value: "5M+", delta: "cumulative" },
          { label: "Creator Revenue Share", value: "$0", delta: "no monetization" },
          { label: "Integration Count", value: "80+", delta: "+20 YoY" },
          { label: "API Calls per Month", value: "1B+", delta: "growing" },
        ],
        metrics: [
          { label: "Template Gallery Revenue", value: "$0", status: "concern" },
          { label: "Integration Depth Score", value: "Surface", status: "concern" },
          { label: "Creator Retention", value: "Declining", status: "concern" },
          { label: "API Partner Satisfaction", value: "62/100", status: "flat" },
        ],
      },
      constraints: [
        "Template gallery has 5M+ downloads but generates $0 for Notion or creators",
        "Integrations are shallow — most are read-only, not two-way sync",
        "Creator community is building templates for free — sustainability risk",
        "Competing with Confluence's integration ecosystem in enterprise is difficult",
      ],
      stakeholders: [
        { name: "Template Creators", concern: "Building valuable templates for $0 — need a revenue path" },
        { name: "Enterprise IT", concern: "Integrations with Jira, Salesforce, etc. are too shallow for enterprise use" },
        { name: "Finance", concern: "Template gallery with 5M+ downloads and $0 revenue is a missed opportunity" },
        { name: "Product", concern: "Deep integrations require significant engineering investment" },
      ],
      objectives: [
        "Assess the opportunity to build a monetized Notion marketplace",
        "Identify the right model for template and integration monetization",
        "Propose a marketplace strategy that incentivizes quality creation",
        "Define the metrics for marketplace health",
        "Articulate the integration depth strategy vs. Confluence",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Data Breach Incidents", value: "0 major", delta: "clean record" },
          { label: "Enterprise Security Certifications", value: "SOC 2 Type II", delta: "current" },
          { label: "EU Data Residency Requests", value: "+40% YoY", delta: "growing" },
          { label: "Enterprise Deal Blocks (Security)", value: "12%", delta: "of enterprise deals" },
        ],
        metrics: [
          { label: "Enterprise Security Win Rate", value: "88%", status: "good" },
          { label: "EU Data Residency Compliance", value: "Partial", status: "concern" },
          { label: "Admin Control Maturity", value: "Improving", status: "flat" },
          { label: "Uptime SLA", value: "99.8%", status: "good" },
        ],
      },
      constraints: [
        "EU data residency is the #1 enterprise deal blocker in Europe",
        "Notion AI uses OpenAI — third-party data processing raises enterprise concerns",
        "Admin controls are maturing but lag Confluence for large org governance",
        "Cannot build EU data residency quickly without significant infrastructure investment",
      ],
      stakeholders: [
        { name: "EU Enterprise Clients", concern: "GDPR compliance and data residency are blocking procurement" },
        { name: "Enterprise IT", concern: "Admin controls and audit logs are not mature enough for large orgs" },
        { name: "Legal", concern: "Notion AI data processing agreements must be reviewed for every enterprise deal" },
        { name: "Finance", concern: "12% deal block rate on security means $30M+ ARR at risk annually" },
      ],
      objectives: [
        "Diagnose the primary trust and security barriers to enterprise expansion",
        "Identify the EU data residency solution path and timeline",
        "Propose a trust strategy for the enterprise segment",
        "Define the metrics for enterprise trust health",
        "Articulate the investment required to close the Confluence admin control gap",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "Japan ARR", value: "$12M", delta: "+80% YoY" },
          { label: "Japan User Count", value: "500K+", delta: "strong organic" },
          { label: "Japan Enterprise Deals", value: "8 closed", delta: "last 12 months" },
          { label: "Japan Localization Investment", value: "$2M", delta: "YTD" },
        ],
        metrics: [
          { label: "Japan ARR Growth", value: "80% YoY", status: "good" },
          { label: "Japan Enterprise Win Rate", value: "22%", status: "concern" },
          { label: "Japan Localization Score", value: "Partial", status: "concern" },
          { label: "Japan Customer Support", value: "English-only", status: "concern" },
        ],
      },
      constraints: [
        "Japanese interface and customer support require significant localization investment",
        "Japan enterprise procurement requires Japanese-language contracts",
        "Competitors (Confluence, Backlog) have established Japan enterprise presence",
        "PLG motion works for individual Japan users but not for enterprise deals",
      ],
      stakeholders: [
        { name: "Japan Individual Users", concern: "Product is great but full Japanese localization is incomplete" },
        { name: "Japan Enterprise IT", concern: "Japanese-language support and contracts are required for procurement" },
        { name: "Finance", concern: "Japan has strong organic growth but enterprise conversion is low" },
        { name: "CEO", concern: "Japan is the highest-potential non-English market — must get the GTM right" },
      ],
      objectives: [
        "Diagnose the gap between Japan's organic user growth and enterprise conversion",
        "Identify the localization investments that would unlock enterprise deals",
        "Propose a Japan expansion strategy with clear sequencing",
        "Define the metrics for Japan market success",
        "Articulate the right GTM motion for Japan vs. the global PLG model",
      ],
    },
  },

  // ─── DUOLINGO ───────────────────────────────────────────────────────────────
  duolingo: {
    growth: {
      context: {
        financials: [
          { label: "DAU", value: "26M", delta: "+62% YoY" },
          { label: "Revenue", value: "$531M", delta: "+44% YoY" },
          { label: "Duolingo Max Subscribers", value: "Early stage", delta: "GPT-4 powered" },
          { label: "Math/Music Apps", value: "Launched", delta: "small user base" },
        ],
        metrics: [
          { label: "DAU Growth", value: "62% YoY", status: "good" },
          { label: "Streak DAU/MAU", value: "0.68", status: "good" },
          { label: "Max Subscriber Attach Rate", value: "4%", status: "concern" },
          { label: "Math App DAU", value: "Low", status: "concern" },
        ],
      },
      constraints: [
        "Math and Music apps have small user bases — adjacency bet not yet validated",
        "Duolingo Max (AI tutoring) is premium but attach rate is 4%",
        "Core language app is growing but faces engagement plateau in mature markets",
        "Cannot allocate significant engineering to adjacencies while core is still growing",
      ],
      stakeholders: [
        { name: "CEO (Luis von Ahn)", concern: "Next growth surface beyond language is critical to justify valuation" },
        { name: "Product", concern: "Max AI tutoring is the differentiated bet — but adoption is low" },
        { name: "Finance", concern: "Math and Music apps require investment — unclear if they will reach language scale" },
        { name: "Users", concern: "Duolingo for Math and Music feel like distractions from the core product" },
      ],
      objectives: [
        "Identify the right growth vector beyond language learning",
        "Diagnose why Duolingo Max attach rate is only 4%",
        "Propose a growth strategy for the next 3 years",
        "Define the metrics for new vertical success",
        "Articulate the risks of diversification vs. doubling down on language",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Streak Users (7+ days)", value: "68% of DAU", delta: "high" },
          { label: "Streak Freeze Usage", value: "28% of users/week", delta: "high" },
          { label: "D30 Retention", value: "41%", delta: "after streak break" },
          { label: "Super Duolingo Churn", value: "18%", delta: "annual" },
        ],
        metrics: [
          { label: "D30 Retention (Post-Streak Break)", value: "41%", status: "concern" },
          { label: "Streak Freeze Usage", value: "28%/week", status: "concern" },
          { label: "Lesson Completion Rate", value: "64%", status: "flat" },
          { label: "Super Churn", value: "18%", status: "flat" },
        ],
      },
      constraints: [
        "Streak mechanic is the core retention driver — changing it has massive risk",
        "Streak Freeze is a crutch — heavy users are maintaining streaks without learning",
        "Language learning outcomes are hard to measure — NPS is based on streaks, not fluency",
        "Super Duolingo churn accelerates after users hit a language milestone",
      ],
      stakeholders: [
        { name: "Long-streak Users", concern: "Streak break feels catastrophic — anxiety around losing the streak" },
        { name: "Educators", concern: "Streak optimization is gamification, not learning — poor pedagogy" },
        { name: "Finance", concern: "Super churn post-milestone means the product doesn't have a long-term retention hook" },
        { name: "Product", concern: "Retention is strong by engagement metrics but fragile at the milestone moment" },
      ],
      objectives: [
        "Diagnose the retention cliff after streak break and language milestone",
        "Identify the interventions that create retention beyond streak mechanics",
        "Propose a retention strategy that ties engagement to actual learning outcomes",
        "Define the metrics for sustainable retention",
        "Articulate the tradeoffs between gamification and educational outcomes",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "Super Duolingo Revenue", value: "$380M", delta: "+40% YoY" },
          { label: "Duolingo Max Revenue", value: "$20M", delta: "year 1" },
          { label: "Ad Revenue", value: "$80M", delta: "+18% YoY" },
          { label: "Max Pricing", value: "$29.99/mo", delta: "vs Super $6.99/mo" },
        ],
        metrics: [
          { label: "Super Conversion Rate", value: "8%", status: "flat" },
          { label: "Max Attach Rate", value: "4%", status: "concern" },
          { label: "Ad Revenue per Free User", value: "$4.20/yr", status: "flat" },
          { label: "Free-to-Super Conversion", value: "8%", status: "flat" },
        ],
      },
      constraints: [
        "Max at $29.99/mo is 4x the price of Super — price sensitivity is high",
        "Super conversion at 8% has been flat for 3 quarters despite DAU growth",
        "Ad revenue per free user is low — free tier is not generating meaningful ad revenue",
        "Cannot raise Super price without risking churn in price-sensitive markets",
      ],
      stakeholders: [
        { name: "CFO", concern: "DAU is growing 62% but Super conversion is flat — something is broken" },
        { name: "Free Users", concern: "Super value prop is not compelling enough vs. free experience" },
        { name: "Max Users", concern: "Max AI tutoring is good but not differentiated enough at $29.99" },
        { name: "Ad Team", concern: "Free user ad experience is poorly optimized — revenue is below potential" },
      ],
      objectives: [
        "Diagnose why Super conversion is flat despite strong DAU growth",
        "Identify the value proposition gap in Super and Max",
        "Propose a monetization strategy that improves conversion",
        "Define the metrics for monetization health",
        "Articulate the right pricing architecture across free, Super, and Max",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Creator Course Revenue", value: "$0", delta: "no marketplace" },
          { label: "Language Expert Educators", value: "Large pool", delta: "unmonetized" },
          { label: "Duolingo for Schools Users", value: "500K teachers", delta: "+28% YoY" },
          { label: "Educator Marketplace TAM", value: "$10B", delta: "estimated" },
        ],
        metrics: [
          { label: "Educator Engagement", value: "500K teachers", status: "good" },
          { label: "Creator Course Count", value: "0", status: "concern" },
          { label: "Duolingo for Schools NPS", value: "72", status: "good" },
          { label: "Educator Monetization", value: "$0", status: "concern" },
        ],
      },
      constraints: [
        "Opening to creator courses risks diluting the Duolingo quality and brand",
        "Content moderation for language education content requires linguistic expertise",
        "Duolingo's pedagogy is specific — creator content may not match the methodology",
        "Competitors (italki) already operate the marketplace model for language tutors",
      ],
      stakeholders: [
        { name: "Language Educators", concern: "No way to monetize their expertise within Duolingo" },
        { name: "Learners", concern: "Want more structured, human-taught options alongside gamified learning" },
        { name: "Finance", concern: "500K teachers using the free school product — monetization path unclear" },
        { name: "Brand / Product", concern: "Creator content quality could damage Duolingo's brand if quality varies" },
      ],
      objectives: [
        "Assess the opportunity to build an educator or creator marketplace",
        "Identify the right model — tutoring marketplace, course creation, or certification",
        "Propose a marketplace strategy with clear quality controls",
        "Define the metrics for marketplace health",
        "Articulate how Duolingo's marketplace would differ from italki",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Duolingo English Test Revenue", value: "$50M", delta: "+28% YoY" },
          { label: "Cheating Incident Rate (DET)", value: "Est. 3-5%", delta: "reported" },
          { label: "University DET Acceptance", value: "4,000+", delta: "growing" },
          { label: "IELTS/TOEFL Market Share", value: "8%", delta: "DET share" },
        ],
        metrics: [
          { label: "DET Cheating Rate (Est.)", value: "3-5%", status: "concern" },
          { label: "University Acceptance Rate", value: "Growing", status: "good" },
          { label: "App Learning Outcome NPS", value: "64", status: "flat" },
          { label: "Fluency Claim Validation", value: "Low", status: "concern" },
        ],
      },
      constraints: [
        "Cannot over-restrict DET proctoring without reducing accessibility advantage",
        "Gamification approach creates perception that Duolingo is not serious education",
        "Fluency claims from streak completion are not validated by independent studies",
        "App learning outcomes are hard to measure rigorously without longitudinal studies",
      ],
      stakeholders: [
        { name: "Universities", concern: "DET cheating incidents are creating doubt about test validity" },
        { name: "Test Takers", concern: "Accessibility and low cost are valued — strict proctoring would hurt" },
        { name: "Language Education Community", concern: "Duolingo's gamification approach is criticized as superficial" },
        { name: "Regulators", concern: "DET credentials are being scrutinized in some markets" },
      ],
      objectives: [
        "Diagnose the trust issues with Duolingo English Test integrity",
        "Identify the interventions that improve test validity without reducing accessibility",
        "Propose a trust strategy for the DET product",
        "Define the metrics for test integrity health",
        "Articulate the tradeoffs between accessibility and rigor",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "India DAU", value: "3.2M", delta: "+88% YoY" },
          { label: "India Revenue", value: "$8M", delta: "low ARPU" },
          { label: "India ARPU", value: "$2.50/yr", delta: "vs $20 global avg" },
          { label: "Duolingo for Schools India", value: "120K teachers", delta: "+60% YoY" },
        ],
        metrics: [
          { label: "India DAU Growth", value: "88% YoY", status: "good" },
          { label: "India ARPU", value: "$2.50/yr", status: "concern" },
          { label: "India Super Conversion", value: "2%", status: "concern" },
          { label: "India English Learning Demand", value: "Very High", status: "good" },
        ],
      },
      constraints: [
        "India Super conversion at 2% vs 8% global — extreme price sensitivity",
        "Local competitors (BYJU's, Unacademy) have deeper educational credibility in India",
        "English learning demand in India is massive but willingness to pay is low",
        "Duolingo's gamification approach may not match India's exam-oriented learning culture",
      ],
      stakeholders: [
        { name: "India Learners", concern: "Want English learning for career outcomes — not just casual practice" },
        { name: "India Educators", concern: "Duolingo's approach is too casual for serious English preparation" },
        { name: "Finance", concern: "India DAU is growing fast but ARPU is too low to justify investment" },
        { name: "Product", concern: "India market may need a different product approach — more structured, exam-focused" },
      ],
      objectives: [
        "Diagnose the India ARPU problem — is it price sensitivity or product-market fit?",
        "Identify the monetization approach that works for India's market context",
        "Propose an India expansion strategy with clear sequencing",
        "Define the metrics for India market success",
        "Articulate whether Duolingo needs a different product for India",
      ],
    },
  },

  // ─── TESLA ──────────────────────────────────────────────────────────────────
  tesla: {
    growth: {
      context: {
        financials: [
          { label: "Vehicle Revenue", value: "$78B", delta: "+8% YoY" },
          { label: "Gross Margin (Auto)", value: "18.2%", delta: "-6pts YoY (price cuts)" },
          { label: "Energy Business Revenue", value: "$6B", delta: "+54% YoY" },
          { label: "Services Revenue", value: "$8.3B", delta: "+27% YoY" },
        ],
        metrics: [
          { label: "Vehicle Volume Growth", value: "8% YoY", status: "concern" },
          { label: "Auto Gross Margin", value: "18.2%", status: "concern" },
          { label: "China Market Share", value: "-4pts YoY", status: "concern" },
          { label: "FSD Subscription Rate", value: "19%", status: "concern" },
        ],
      },
      constraints: [
        "Price cuts to defend volume are compressing margins — unsustainable",
        "BYD and Chinese EVs are winning on price in China and emerging markets",
        "No mass-market (<$30K) vehicle in the product lineup",
        "Robotaxi launch timeline uncertainty is creating investor concern",
      ],
      stakeholders: [
        { name: "Elon Musk / Board", concern: "Margin compression from price cuts is the primary financial risk" },
        { name: "Investors", concern: "Growth thesis requires robotaxi and FSD — both are delayed" },
        { name: "China Sales Team", concern: "BYD price advantage is extremely difficult to overcome" },
        { name: "Energy Team", concern: "Energy is growing 54% YoY — needs more investment and attention" },
      ],
      objectives: [
        "Identify the growth thesis beyond volume growth in an intensifying EV market",
        "Diagnose the China market share loss and strategic response",
        "Propose a growth strategy that addresses margin compression",
        "Define the metrics for Tesla's next phase of growth",
        "Articulate the role of Energy, FSD, and Robotaxi in the growth story",
      ],
    },
    retention: {
      context: {
        financials: [
          { label: "Service NPS", value: "42", delta: "lowest in history" },
          { label: "Avg Repair Wait Time", value: "23 days", delta: "+8 days YoY" },
          { label: "Service Center Count", value: "850", delta: "+12% YoY" },
          { label: "Mobile Service Coverage", value: "34% of repairs", delta: "growing" },
        ],
        metrics: [
          { label: "Service NPS", value: "42", status: "concern" },
          { label: "Repair Wait Time", value: "23 days avg", status: "concern" },
          { label: "Parts Availability", value: "68%", status: "concern" },
          { label: "Repeat Service Issues", value: "18% of visits", status: "concern" },
        ],
      },
      constraints: [
        "Service center expansion is slower than vehicle fleet growth",
        "Parts supply chain is constrained — common parts on 4–6 week backorder",
        "Mobile service can handle 34% of repairs but complex repairs require service center",
        "Cannot mandate third-party service without software unlock — preserves monopoly but limits scale",
      ],
      stakeholders: [
        { name: "Tesla Owners", concern: "23-day wait for repairs is affecting resale value and daily usability" },
        { name: "Elon / Board", concern: "Service NPS is dragging overall brand satisfaction" },
        { name: "Service Operations", concern: "Parts supply is the binding constraint — not technician capacity" },
        { name: "Finance", concern: "Service is a high-margin business — poor NPS is a lost revenue opportunity" },
      ],
      objectives: [
        "Diagnose the root cause of the 23-day average repair wait time",
        "Identify the highest-leverage service improvements available within 2 quarters",
        "Propose a service strategy that improves NPS without massive infrastructure spend",
        "Define the metrics for service health",
        "Articulate what Tesla must do about third-party service access",
      ],
    },
    monetization: {
      context: {
        financials: [
          { label: "FSD Revenue (Subscription)", value: "$800M ARR", delta: "est." },
          { label: "FSD Eligible Fleet", value: "4.2M vehicles", delta: "with hardware" },
          { label: "FSD Subscription Rate", value: "19%", delta: "of eligible" },
          { label: "FSD One-Time Purchase", value: "$12,000", delta: "vs $99/mo sub" },
        ],
        metrics: [
          { label: "FSD Subscription Attach Rate", value: "19%", status: "concern" },
          { label: "FSD One-Time vs Sub Split", value: "30/70", status: "flat" },
          { label: "FSD Retention (12mo)", value: "44%", status: "concern" },
          { label: "FSD NPS", value: "48", status: "concern" },
        ],
      },
      constraints: [
        "FSD capability improvements are inconsistent — some users cancel after poor experiences",
        "19% attach rate means 81% of eligible owners don't see value at current pricing",
        "One-time $12K purchase locks in revenue but discourages trial",
        "Regulatory approval for full autonomy is required before robotaxi monetization",
      ],
      stakeholders: [
        { name: "Tesla Owners", concern: "FSD at $99/mo is expensive for capability that's not yet fully autonomous" },
        { name: "Elon / Board", concern: "FSD monetization is central to the software revenue thesis" },
        { name: "Finance", concern: "19% attach rate on 4.2M eligible vehicles = massive revenue gap" },
        { name: "Engineering", concern: "Feature improvements must translate to perceivable value for users" },
      ],
      objectives: [
        "Diagnose why FSD attach rate is 19% among eligible owners",
        "Identify the value proposition and pricing gaps",
        "Propose an FSD monetization strategy that improves attach rate",
        "Define the metrics for FSD business health",
        "Articulate the path from FSD subscription to Robotaxi monetization",
      ],
    },
    marketplace: {
      context: {
        financials: [
          { label: "Robotaxi Fleet Size", value: "Pilot", delta: "Austin TX only" },
          { label: "Fleet Utilization Target", value: "65%", delta: "actual: 34%" },
          { label: "Robotaxi Revenue (Pilot)", value: "Early", delta: "not disclosed" },
          { label: "Waymo Utilization (SF)", value: "71%", delta: "benchmark" },
        ],
        metrics: [
          { label: "Fleet Utilization", value: "34%", status: "concern" },
          { label: "Utilization Target Gap", value: "-31pts vs target", status: "concern" },
          { label: "Rider Demand (Austin)", value: "Below forecast", status: "concern" },
          { label: "Safety Intervention Rate", value: "Not disclosed", status: "flat" },
        ],
      },
      constraints: [
        "Regulatory approval for driverless operation is city-by-city — limits scale",
        "Consumer trust in autonomous vehicles is still developing post-Cruise incident",
        "Fleet management and vehicle maintenance at scale is a new operational capability",
        "Cannot subsidize rides long-term to build demand — unit economics must work",
      ],
      stakeholders: [
        { name: "Riders (Austin)", concern: "Autonomous ride trust is low — prefer Uber/Lyft for reliability" },
        { name: "Elon / Board", concern: "Robotaxi must demonstrate viable unit economics to justify valuation" },
        { name: "Regulatory (NHTSA, City)", concern: "Safety incident reporting and approval for expansion" },
        { name: "Fleet Operations", concern: "34% utilization means vehicles are idle 2/3 of the time — costly" },
      ],
      objectives: [
        "Diagnose why Robotaxi fleet utilization is 34% vs. 65% target",
        "Identify the supply and demand interventions required",
        "Propose a marketplace strategy for Robotaxi scale-up",
        "Define the metrics for a healthy autonomous ride marketplace",
        "Articulate what Tesla must do to close the gap with Waymo",
      ],
    },
    trust: {
      context: {
        financials: [
          { label: "Autopilot-Related Incidents", value: "3 major", delta: "last 6 months" },
          { label: "Consumer Confidence Drop", value: "-14% YoY", delta: "survey data" },
          { label: "NHTSA Investigations", value: "2 active", delta: "Autopilot focused" },
          { label: "PR Response Cost", value: "$12M", delta: "YTD" },
        ],
        metrics: [
          { label: "Consumer Confidence", value: "-14% YoY", status: "concern" },
          { label: "Autopilot Incident Rate", value: "Under review", status: "concern" },
          { label: "FSD Safety Score (Internal)", value: "Not public", status: "flat" },
          { label: "Media Sentiment (Autopilot)", value: "Very Negative", status: "concern" },
        ],
      },
      constraints: [
        "Cannot disclose full Autopilot incident data without legal exposure",
        "NHTSA investigations constrain public communication about safety",
        "Elon's public statements about FSD capability have raised expectations beyond reality",
        "Recall responses are legally required but PR impact is hard to manage",
      ],
      stakeholders: [
        { name: "Tesla Owners", concern: "Autopilot incidents create uncertainty about safety of their vehicle" },
        { name: "Regulators (NHTSA)", concern: "Investigating whether Tesla's safety claims are accurate" },
        { name: "Investors", concern: "Safety incidents threaten the FSD and Robotaxi revenue thesis" },
        { name: "Legal Team", concern: "Public communications about safety must not admit liability" },
      ],
      objectives: [
        "Diagnose the gap between Tesla's safety communication and public perception",
        "Identify the interventions that rebuild consumer confidence within legal constraints",
        "Propose a trust strategy for Autopilot and FSD specifically",
        "Define the metrics for safety trust recovery",
        "Articulate what Tesla can and cannot say, and the cost of each position",
      ],
    },
    expansion: {
      context: {
        financials: [
          { label: "Gigafactory Options", value: "India, Germany, Mexico", delta: "under evaluation" },
          { label: "India EV Market Size", value: "$8B", delta: "+34% YoY" },
          { label: "Mexico Tariff Risk", value: "High", delta: "US policy uncertainty" },
          { label: "Germany Giga Capacity", value: "500K/yr", delta: "underutilized at 60%" },
        ],
        metrics: [
          { label: "Germany Giga Utilization", value: "60%", status: "concern" },
          { label: "India Market Entry Barrier", value: "High tariffs", status: "concern" },
          { label: "Mexico Policy Risk", value: "High", status: "concern" },
          { label: "India Government Negotiations", value: "Active", status: "flat" },
        ],
      },
      constraints: [
        "India has 100% import tariffs on EVs — local manufacturing is required for viability",
        "Mexico facility faces US tariff risk under current trade policy",
        "Germany Giga is underutilized — adding India capacity without filling Germany first is risky",
        "India charging infrastructure is nascent — EV adoption requires ecosystem investment",
      ],
      stakeholders: [
        { name: "Elon / Board", concern: "India is a $1T long-term market — but entry cost and risk are high" },
        { name: "India Government", concern: "Want local manufacturing commitment before reducing import tariffs" },
        { name: "Finance", concern: "Gigafactory capital cost ($3-5B) requires 10-year payback model" },
        { name: "Supply Chain", concern: "Local battery supply chain in India doesn't exist at required scale" },
      ],
      objectives: [
        "Evaluate the India, Germany expansion, and Mexico options against each other",
        "Identify the decision framework for Gigafactory site selection",
        "Propose a recommendation with clear investment and risk analysis",
        "Define the metrics for Gigafactory site success",
        "Articulate the conditions under which each option becomes or stops being viable",
      ],
    },
  },
};

export function getScenarioContext(company: string, objective: string): ScenarioContext {
  const companyKey = company.toLowerCase();
  const objectiveKey = objective.toLowerCase() as ObjectiveId;

  const companyData = scenarioContexts[companyKey];
  if (!companyData) {
    return { context: { financials: [], metrics: [] }, constraints: [], stakeholders: [], objectives: [] };
  }

  const scenarioData = companyData[objectiveKey];
  if (!scenarioData) {
    return { context: { financials: [], metrics: [] }, constraints: [], stakeholders: [], objectives: [] };
  }

  return scenarioData;
}