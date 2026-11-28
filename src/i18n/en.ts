import type { Translations } from "./fr";
import { enTypo } from "./typo";

export const en: Translations = enTypo({
  meta: {
    title: "Jamono · AI for Québec small businesses, one task at a time",
    description:
      "I help Québec small businesses hand off the tasks that eat most of their time to AI: appointments, emails, quotes, paperwork. A free visit first, then one task at a time, at a fixed price.",
  },
  nav: {
    offers: "Where to start",
    rules: "My rules",
    about: "About me",
    faq: "Questions",
    cta: "Email me",
  },
  hero: {
    kicker: "AI for Québec small businesses",
    title_a: "Everyone's telling you about AI.",
    title_b: "Nobody's telling you what to do with it on Monday morning.",
    subtitle:
      "I'm an AI engineer. I come see how your team actually works, find the task that eats up the most hours, and take it off your hands. One task at a time, at a fixed price.",
    cta_primary: "Email me",
    cta_secondary: "See how it works",
    note: "You'll hear back from me. Not a bot, despite the topic.",
    notebook: {
      title: "What I ask on my first visit",
      questions: [
        "Walk me through a normal day.",
        "What do you do ten times a day?",
        "How many people do that job?",
        "Can you show me how you book an appointment?",
        "What bugs you most about the paperwork?",
      ],
    },
  },
  scenes: {
    title: "Sound familiar?",
    items: [
      {
        label: "Clinic",
        text: "It's 8:15. The receptionist is on the phone confirming tomorrow's appointments. Three patients are waiting at the desk. Email will have to wait until noon.",
      },
      {
        label: "Contractor",
        text: "The day on site is over. Quotes get written at night, at the kitchen table. A quote sent three days late is often a job that goes to someone else.",
      },
      {
        label: "Accounting firm",
        text: "In April, half the office is chasing missing receipts and tax slips photographed at an angle. There's more chasing than accounting.",
      },
    ],
    closing:
      "None of this calls for a “digital transformation project.” It just takes one specific task off someone's plate. That's where AI is genuinely good today.",
  },
  offers: {
    title: "Where we start",
    subtitle:
      "Four steps. You can stop after any of them and still walk away with something useful.",
    duration_label: "Time",
    price_label: "Price",
    items: [
      {
        name: "The visit",
        duration: "45 minutes, at your place",
        price: "Free",
        text: "You show me how things really work: the phone, the emails, the Excel files nobody dares touch. I leave with notes. You keep two or three ideas you can apply yourself, even if we never work together.",
      },
      {
        name: "The workshop",
        duration: "Half a day",
        price: "Fixed price",
        text: "I train your team on their own emails and documents. No slides about the future of AI. Everyone leaves with ready-made prompts for their role, and knows when not to trust the answer.",
      },
      {
        name: "The project",
        duration: "2 to 4 weeks",
        price: "Fixed price, quoted after the visit",
        text: "We pick one task and I automate it end to end: appointment confirmations, answers to the questions that keep coming back, quotes, document sorting. We time it before. We time it after. The numbers decide what happens next.",
      },
      {
        name: "Ongoing support",
        duration: "Monthly",
        price: "Monthly flat fee",
        text: "The tools change every three months. I stay responsible for what I set up, I train new staff, and we take on the next task when you're ready.",
      },
    ],
  },
  rules: {
    title: "A few rules I hold myself to",
    items: [
      {
        title: "I look before I suggest anything.",
        text: "A tool picked before anyone has seen the work ends up as one more subscription nobody uses. First I want to see who does what, and how often.",
      },
      {
        title: "One task at a time.",
        text: "Very few small businesses need an 18-month overhaul. We fix one problem, make sure it holds, then move on to the next.",
      },
      {
        title: "If we don't measure it, it doesn't count.",
        text: "If nobody knows how long a task took before, nobody will ever know whether it worked. I write down the starting point in the first week.",
      },
      {
        title: "I know where your data goes.",
        text: "Patient files, personal information, social insurance numbers: I choose tools with Québec's Law 25 in mind. When it's needed, the AI runs on your own server and nothing leaves. I put all of it in writing.",
      },
      {
        title: "If AI isn't the answer, I'll tell you.",
        text: "It happens more often than people think. Sometimes a good online form or a well-written auto-reply does the job. It costs less, and I'd rather tell you right away.",
      },
      {
        title: "Everything stays in your name.",
        text: "Accounts, access, files: it all belongs to you. If we stop working together tomorrow, everything keeps running.",
      },
    ],
  },
  about: {
    title: "Who's behind Jamono",
    paragraphs: [
      "Just one person. I'm an AI engineer, and I learned the trade where mistakes are expensive and confidentiality isn't up for debate.",
      "The idea for Jamono came from talking to business owners around me. They all told me roughly the same thing: “We know AI exists. We just don't know what to do with it.” That, I know how to fix.",
      "I take on a few clients at a time. When you write, I'm the one who answers, the one who shows up, and the one who does the work.",
    ],
    pilot: {
      label: "Right now",
      title: "I'm looking for three small businesses for pilot projects.",
      text: "Reduced price. In return, I ask for the right to share the results, with your real numbers. You review everything before it's published, and you can stay anonymous.",
      cta: "I'm interested",
      subject: "Pilot project",
    },
  },
  faq: {
    title: "Questions that keep coming up",
    items: [
      {
        q: "I already use ChatGPT. Why would I need you?",
        a: "Good, you're ahead of most. ChatGPT is great at answering the questions you ask it. But it doesn't know where your files are, it doesn't talk to your booking software, and it doesn't know your rules. Connecting the tool to the way you actually work is my job.",
      },
      {
        q: "How much does it cost?",
        a: "The visit is free. The workshop and projects have a fixed price, agreed before we start, so no hourly rate that creeps up along the way. For a project, I give you the number after the visit, once I've seen what needs doing.",
      },
      {
        q: "Will my data end up in the United States?",
        a: "That's the first thing I check. For sensitive data, like patient files, we use options hosted in Canada, or the AI runs directly on your server. Before connecting anything, I explain in writing where each piece of data goes. It doesn't replace legal advice, but your Law 25 file will be much easier to put together.",
      },
      {
        q: "My team isn't very tech-savvy.",
        a: "Same as most small businesses. If your assistant can send an email, they'll be able to use what I set up. If not, I set it up wrong, and it's on me to fix it.",
      },
      {
        q: "What if it doesn't work?",
        a: "We'll know fast, because we start small: one task, a few weeks, a measured before and after. If the gain isn't there, we stop. You won't have signed up for a year.",
      },
      {
        q: "Are you going to replace my staff?",
        a: "That's not the point. The point is that your receptionist stops spending the morning confirming appointments, and finally has time for the people standing in front of them.",
      },
    ],
  },
  contact: {
    title: "Tell me what's eating your time.",
    subtitle:
      "Two or three lines is plenty. I'll answer myself and, if I think I can help, I'll come by. If it's not a fit, I'll tell you that too.",
    cta: "Email me",
    email: "info@jamono.io",
    subject: "A task that takes us too long",
    example_label: "A good first message, for example",
    example_to: "To",
    example_subject_label: "Subject",
    example:
      "Hi, we're a four-dentist clinic in Laval. Our front desk spends every morning on the phone. Can you do something about it?",
    example_after: "That's enough to get started.",
  },
  notFound: {
    title: "This page doesn't exist.",
    text: "Or it doesn't anymore. It happens.",
    back: "Back to home",
  },
  footer: {
    tagline: "AI for small businesses, one task at a time.",
    name_note: "Jamono means “the era” in Wolof.",
    rights: "All rights reserved.",
  },
});
