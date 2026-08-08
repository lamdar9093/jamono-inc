import type { Translations } from "./fr";

export const en: Translations = {
  meta: {
    title: "Jamono Inc. — Applied AI, self-hosted.",
    description:
      "Jamono deploys self-hosted AI modules and integrates AI into your existing tools — for organizations that cannot hand their data to a third party.",
  },
  nav: {
    services: "Services",
    approach: "Approach",
    faq: "FAQ",
    contact: "Contact",
    cta: "Book a call",
  },
  hero: {
    badge: "Applied AI · Québec",
    hooks: [
      {
        setup: "Everyone's talking about AI.",
        payoff: "We integrate it for you.",
      },
      {
        setup: "AI is on everyone's lips.",
        payoff: "We bring it to life.",
      },
      {
        setup: "Demos impress.",
        payoff: "We ship to production. On your servers.",
      },
    ],
    subtitle:
      "Jamono deploys self-hosted AI modules and integrates AI into your existing tools — for organizations that cannot hand their data to a third party.",
    cta_primary: "Book a call",
    cta_secondary: "See the services",
    meta: [
      "Open models, deployed on your side",
      "Built with Québec's Law 25 in mind",
      "Service in French and English",
    ],
    status: [
      { k: "models", v: "open · on-premise" },
      { k: "data", v: "zero egress" },
      { k: "service", v: "FR · EN" },
    ],
  },
  sovereignty: {
    kicker: "Why self-hosted",
    title: "Other people's clouds are no place for your files.",
    points: [
      {
        icon: "shield",
        title: "Data sovereignty",
        description:
          "Client files, contracts, clinical records: everything is processed on your server. Professional secrecy is upheld by design, not by promise.",
      },
      {
        icon: "meter",
        title: "Predictable costs",
        description:
          "No usage-based billing that explodes with adoption. Your hardware, your models, a cost that stays put when your teams actually use it.",
      },
      {
        icon: "unlock",
        title: "No lock-in",
        description:
          "Open models, open standards. If we part ways tomorrow, everything keeps running — and everything belongs to you.",
      },
    ],
    diagram: {
      boundary: "Your infrastructure",
      docs: "Your documents",
      model: "AI model",
      server: "Your server",
      cloud: "Third-party cloud",
      blocked: "No data leaves",
    },
  },
  services: {
    kicker: "Services",
    title: "Six ways to put AI to work. On your premises.",
    subtitle: "From audit to long-term care. Quoted per project, no jargon.",
    deliverables_label: "Deliverables",
    items: [
      {
        title: "AI audit & roadmap",
        description:
          "We map your processes, identify the highest-return use cases, and make the call: self-hosted or cloud, and in what order.",
        deliverables:
          "Audit report · 3 prioritized use cases · recommended architecture",
      },
      {
        title: "Self-hosted AI deployment",
        description:
          "A private AI stack on your server or private cloud: open models, hardware sizing, security, backups.",
        deliverables: "Working LLM stack · documentation · backup plan",
      },
      {
        title: "Document assistant (RAG)",
        description:
          "Query your contracts, procedures and case files in plain language. Private index, sourced answers, nothing sent outside.",
        deliverables: "Assistant connected to your documents · cited answers",
      },
      {
        title: "Process automation",
        description:
          "Invoice and form extraction, email triage, meeting summaries, recurring report generation.",
        deliverables: "Automated workflows · gains measured on your real volumes",
      },
      {
        title: "AI API integration",
        description:
          "When the cloud is acceptable, we connect hosted models to your existing applications — cleanly, with guardrails.",
        deliverables: "Production integration · cost and usage monitoring",
      },
      {
        title: "Training & managed care",
        description:
          "Your teams trained on their new tools, your models maintained and kept up to date. For the long run.",
        deliverables: "Tailored training · maintenance · model updates",
      },
    ],
  },
  approach: {
    kicker: "Approach",
    title: "Small in size, precise by method.",
    steps: [
      {
        title: "Scoping",
        description:
          "A call to understand your business, your constraints, and what AI can — and cannot — do for you.",
      },
      {
        title: "Audit & proof of concept",
        description:
          "We validate the use case on your real data, at small scale, before any major commitment.",
      },
      {
        title: "Deployment",
        description:
          "Installation inside your infrastructure, integration with your tools, testing with your teams.",
      },
      {
        title: "Handover & support",
        description:
          "Documentation, training, then ongoing care that keeps the system current. You own everything.",
      },
    ],
  },
  faq: {
    kicker: "FAQ",
    title: "The questions we get asked.",
    items: [
      {
        q: "Do I need to buy a GPU?",
        a: "Not always. Many use cases run perfectly well on a decent server without a dedicated GPU. When one is needed, we size it precisely — that is exactly what the audit is for.",
      },
      {
        q: "Is it as good as ChatGPT?",
        a: "For general-purpose use, the big commercial models keep the edge. For your specific tasks — your documents, your processes, your vocabulary — a well-configured open model does the job, and your data stays home.",
      },
      {
        q: "I don't have a server. Is that a blocker?",
        a: "No. We can install a server on your premises, or deploy on a Canadian private cloud. \"Self-hosted\" means under your control — not necessarily in your closet.",
      },
      {
        q: "What about Québec's Law 25?",
        a: "Self-hosting greatly simplifies the question: your personal information is not communicated to an external AI provider. We document the architecture to support your compliance file — without replacing legal advice.",
      },
      {
        q: "How long before a first result?",
        a: "The audit takes a few weeks. A proof of concept on your data usually follows within weeks — we aim for a demonstrable result quickly, not an eighteen-month project.",
      },
    ],
  },
  contact: {
    kicker: "Contact",
    title: "Let's talk about your use case.",
    subtitle:
      "A project, a question, a doubt about feasibility — write to us, we reply quickly. Every engagement is quoted per project, with no commitment.",
    email: "info@jamono.io",
    cta: "Book a call",
    cards: [
      { icon: "home", label: "Data stays with you" },
      { icon: "lang", label: "French & English" },
      { icon: "open", label: "Open models" },
      { icon: "hand", label: "Human support" },
    ],
  },
  notFound: {
    title: "Page not found",
    text: "This page does not exist, or no longer does.",
    back: "Back to home",
  },
  footer: {
    tagline: "Applied AI, self-hosted.",
    values: ["Simplicity first", "Uncompromising quality", "Client proximity"],
    rights: "All rights reserved.",
  },
};
