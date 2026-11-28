/**
 * Working with me: what a client can ask for, in plain words, and the case
 * study that shows each one done. Shown in "Work with me", in the contact
 * section and in the enquiry email.
 */
export const engage = {
  /** The short line beside the live marker, in the hero and in contact. */
  status: "Open to freelance and consulting projects",
  intro:
    "I take on freelance and consulting projects directly. Forward-deployed means I work inside your project: your code, your team, your deadline, from the first demo to production.",
  /** `proof` is the id of the project that shows the offer done. */
  offers: [
    {
      id: "takeover",
      title: "Take over and ship",
      text: "A product that is built but not live, or stalled part-way. I take over the code, find what is broken, and carry it to the point of launch.",
      proof: "food-delivery",
    },
    {
      id: "ai",
      title: "AI in a real product",
      text: "Answers with citations from your own documents, agents that use tools, live speech translation, camera analytics: built into the product, tested and deployed.",
      proof: "speech-translation",
    },
    {
      id: "cutover",
      title: "Migrations and cut-overs",
      text: "Moving a live system to new infrastructure in planned steps, with the data checked and a way back kept at each one.",
      proof: "crm",
    },
    {
      id: "poc",
      title: "A proof of concept, fast",
      text: "A working demo to test an idea or support a pitch, in days rather than months.",
      proof: "lc-checker",
    },
    {
      id: "audit",
      title: "Audit and repair",
      text: "A review of an existing codebase: what is wrong, how serious each finding is, and then the fixes.",
      proof: "ops",
    },
  ],
  start:
    "I start a project the way every feature here starts: with a written spec and a task-by-task plan.",
  /**
   * How a client's code is looked after. This describes the working method
   * (a separate Git worktree per change, review before merge, the merge
   * decision kept by me) in words that need no engineering background.
   */
  handling: {
    title: "How your code is handled",
    points: [
      {
        title: "Each change in its own copy",
        text: "Every piece of work is built in a separate working copy of your codebase. Work on one change cannot disturb another, or the version your customers are using.",
      },
      {
        title: "AI agents stay inside that copy",
        text: "I work with AI coding agents. Each one is given a single task and works only inside the copy set up for it, not across your whole system.",
      },
      {
        title: "Nothing goes in unreviewed",
        text: "A change joins your main code only after it has passed review against the written spec, and I approve every merge myself.",
      },
    ],
  },
  /** What to put in a first message. */
  ask: "Tell me what you are building, where it stands today and when it is due.",
  mail: {
    subject: "Project enquiry",
    body: [
      "Hi Divyansh,",
      "",
      "What we are building:",
      "",
      "Where it stands today:",
      "",
      "What we need help with:",
      "",
      "When it is due:",
      "",
    ].join("\n"),
  },
} as const;

/** A mailto link that opens with the enquiry already laid out. */
export const enquiryHref = (email: string, about?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(
    about ? `${engage.mail.subject}: ${about}` : engage.mail.subject,
  )}&body=${encodeURIComponent(engage.mail.body)}`;
