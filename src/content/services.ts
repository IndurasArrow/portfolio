/**
 * A page for each kind of project a client can bring, written for someone
 * who is searching for that kind of work and has never seen this site.
 *
 * Each page opens with a short answer that stands on its own, then what the
 * work covers, how it runs, the case studies that show it done, and the
 * questions people ask about it. Every figure here is repeated from
 * `work.ts`; when a case study changes, change it here too.
 */

export type Question = { q: string; a: string };

export type Service = {
  /** The address: /services/<id>. */
  id: string;
  /** The offer in `engage.ts` this page expands, where there is one. */
  offer?: string;
  /** The form the particle swarm takes beside the title. */
  shape: string;
  /** Short name, for links and for search engines. */
  name: string;
  /** The page's heading. */
  title: string;
  /** The browser-tab and search-result title, before the site name. */
  metaTitle: string;
  /** The search-result description: 155 characters at most. */
  description: string;
  /** The opening paragraph: the whole answer, in two or three sentences. */
  answer: string;
  coversTitle: string;
  covers: { title: string; text: string }[];
  stepsTitle: string;
  stepsIntro?: string;
  steps: { title: string; text: string }[];
  /**
   * The figures the page leads with, each taken from a case study: the
   * project's id and the figure's place in its `metrics`. Nothing is typed
   * twice, so a number here can never disagree with its case study.
   */
  numbers: [project: string, metric: number][];
  /**
   * Diagrams shown with the case studies, again taken from them: the
   * project's id and the diagram's title there, or "latency" for its
   * before-and-after bars.
   */
  diagrams?: { project: string; figure: string }[];
  /** Ids of the projects in `work.ts` that show this done. */
  proof: string[];
  faq: Question[];
};

export const services: Service[] = [
  {
    id: "custom-software-development",
    shape: "stack",
    name: "Custom software development",
    title: "Custom software development, from the first spec to production",
    metaTitle: "Custom software development: web, mobile and AI",
    description:
      "Custom software from one forward-deployed engineer in New Delhi: web and mobile apps, APIs, admin panels and AI features, from written spec to production.",
    answer:
      "I build custom software for teams that need a product made around their own process: the mobile and web apps, the API and admin panel behind them, the AI features inside them, and the cloud they run on. I work inside your project, from a written spec to production.",
    coversTitle: "What I build",
    covers: [
      {
        title: "Mobile and web apps",
        text: "Apps in Flutter and web front ends in Next.js and React. On the food-delivery platform that is three apps: one for customers, one for restaurants and one for riders.",
      },
      {
        title: "APIs, data and admin panels",
        text: "Backends in NestJS, Spring Boot and FastAPI, on PostgreSQL or MongoDB. On one platform the admin side has role-based access control across 132 pages and six actions, with a signed audit log.",
      },
      {
        title: "AI features",
        text: "Answers with citations from your own documents, agents that use tools, live speech translation and camera analytics, built into the product, tested and deployed.",
      },
      {
        title: "Cloud and deployment",
        text: "Azure Container Apps with Bicep, Docker, GitHub Actions CI and deploy runbooks, so the software runs where your customers can use it.",
      },
    ],
    stepsTitle: "How a project runs",
    steps: [
      {
        title: "A written spec",
        text: "What is being built, in writing, before any code.",
      },
      {
        title: "A task-by-task plan",
        text: "The spec, broken down into tasks that can be built and checked one at a time.",
      },
      {
        title: "Built test-first, reviewed twice",
        text: "A coding sub-agent builds each task test-first in its own copy of the codebase. Review sub-agents then check it for spec compliance and for code quality before it is accepted.",
      },
      {
        title: "Merged by me",
        text: "The whole branch is reviewed before the pull request, and the merge decision stays with me.",
      },
    ],
    numbers: [
      ["food-delivery", 0],
      ["food-delivery", 2],
      ["crm", 0],
      ["speech-translation", 0],
    ],
    diagrams: [{ project: "food-delivery", figure: "Admin permissions" }],
    proof: ["food-delivery", "crm", "speech-translation"],
    faq: [
      {
        q: "What kinds of custom software do you build?",
        a: "Mobile apps, web apps, the APIs and admin panels behind them, and AI features such as document Q&A, tool-using agents, speech translation and camera analytics. Recent work includes a multi-vendor food-delivery platform with customer, restaurant and rider apps, and a finance CRM moved to Azure.",
      },
      {
        q: "Do you work alone or as an agency?",
        a: "I take on freelance and consulting projects directly, as one engineer working inside your project. I work with AI coding agents: each is given a single task and works only in its own copy of the codebase, and I approve every merge myself.",
      },
      {
        q: "How does a custom software project start?",
        a: "With a written spec and a task-by-task plan. To begin, tell me what you are building, where it stands today and when it is due.",
      },
      {
        q: "Which technologies do you use?",
        a: "Flutter, Next.js and React on the front end; NestJS, Spring Boot and FastAPI on the back end; PostgreSQL and MongoDB for data; Azure, Docker and GitHub Actions for deployment. For AI: the Claude API, OpenAI, Azure OpenAI and Gemini, with pgvector, FAISS or ChromaDB for retrieval.",
      },
    ],
  },
  {
    id: "ai-development",
    offer: "ai",
    shape: "llm",
    name: "AI development",
    title: "AI development: LLM, agent, speech and vision features in a real product",
    metaTitle: "AI development: LLM, RAG, agents, speech and vision",
    description:
      "LLM and RAG answers with citations, tool-using agents, live speech translation and camera analytics, built into your product, tested and deployed.",
    answer:
      "I build AI into real products: answers with citations from your own documents, agents that use tools, live speech translation and camera analytics. Each feature is built into the product, tested and deployed.",
    coversTitle: "What I build",
    covers: [
      {
        title: "LLM apps and RAG",
        text: "Hybrid-ranked retrieval, cited answers and schema-bound extraction, on the Claude API, OpenAI, Azure OpenAI or Gemini, with pgvector, FAISS or ChromaDB.",
      },
      {
        title: "Agentic AI",
        text: "Agents that call tools, MCP tool servers, and multi-agent tool calling with AutoGen.",
      },
      {
        title: "Speech AI",
        text: "Real-time Hindi–English speech translation at a 0.85 s median delay, on Azure Speech and WebRTC.",
      },
      {
        title: "Vision AI",
        text: "Camera analytics on YOLO and ArcFace over live RTSP feeds, OCR pipelines, and Gemini vision.",
      },
    ],
    stepsTitle: "One feature, start to finish",
    stepsIntro: "The live speech-translation work, as an example.",
    steps: [
      {
        title: "Find the real constraint",
        text: "The client reported a 5–6 s lag between speech and its translation. I traced it to the batch speech pipeline.",
      },
      {
        title: "Rebuild the path",
        text: "Recognition moved from batch to streaming, then to a direct speech-translation path.",
      },
      {
        title: "Measure it",
        text: "0.85 s at the median and 1.4 s at the 90th percentile, over 26 test phrases.",
      },
      {
        title: "Deploy it",
        text: "Azure Container Apps with Bicep, GitHub Actions CI and deploy runbooks.",
      },
    ],
    numbers: [
      ["speech-translation", 0],
      ["speech-translation", 1],
      ["vision", 0],
    ],
    diagrams: [
      { project: "speech-translation", figure: "latency" },
      { project: "rag-assistant", figure: "From question to answer" },
    ],
    proof: ["speech-translation", "lc-checker", "vision", "education", "rag-assistant"],
    faq: [
      {
        q: "Can you add AI to a product that already exists?",
        a: "Yes. On a customer-support app with live speech translation, the client reported a 5–6 s lag. I traced it to the batch speech pipeline and rebuilt the path; the median delay is now 0.85 s.",
      },
      {
        q: "What is RAG, and when is it the right choice?",
        a: "Retrieval-augmented generation answers a question from your own documents: the system finds the relevant passages first, then the model writes an answer that cites them. It fits when answers must come from your content and be checkable.",
      },
      {
        q: "How do you keep an LLM's output reliable?",
        a: "By binding it. On a letter-of-credit checker an LLM extracts the fields against a strict JSON schema, and deterministic UCP 600 rules, not the model, flag each discrepancy and cite the article.",
      },
      {
        q: "Which AI models do you work with?",
        a: "The Claude API, OpenAI, Azure OpenAI and Gemini for language; Azure Speech for speech; YOLO and ArcFace for vision; FLUX.1 for image generation. I have moved a RAG assistant's generation from Gemini to GPT-4o-mini without re-embedding.",
      },
    ],
  },
  {
    id: "mvp-development",
    offer: "poc",
    shape: "agentic",
    name: "Proof of concept and MVP development",
    title: "Proof-of-concept and MVP development, in days rather than months",
    metaTitle: "Proof-of-concept and MVP development",
    description:
      "A working demo to test an idea or support a pitch, in days rather than months. A banking proof of concept here was prototyped in about a day, with 59 tests.",
    answer:
      "I build working proofs of concept quickly: a demo to test an idea or support a pitch, in days rather than months. A letter-of-credit checker for a banking demo was prototyped in about a day, with 59 tests.",
    coversTitle: "What a proof of concept can be",
    covers: [
      {
        title: "Document Q&A",
        text: "Answers from a set of documents, as built for a state mining corporation on LangChain and ChromaDB.",
      },
      {
        title: "Extraction and verification",
        text: "Marksheet verification on Gemini structured output, and letter-of-credit fields extracted against a strict JSON schema.",
      },
      {
        title: "Assistants that act",
        text: "A procurement assistant that answers from a spreadsheet and emails confirmed requests through the Gmail API.",
      },
      {
        title: "Voice and image",
        text: "A LiveKit web client for a real-time voice agent, and a pipeline where Gemini writes a prompt from a webcam photo and FLUX.1 renders it.",
      },
    ],
    stepsTitle: "A one-day example",
    stepsIntro: "How the letter-of-credit checker handles a document.",
    steps: [
      { title: "Letter of credit", text: "The document comes in." },
      {
        title: "LLM extraction",
        text: "An LLM extracts the fields against a strict JSON schema.",
      },
      {
        title: "UCP 600 rules",
        text: "Deterministic rules check the extracted fields.",
      },
      {
        title: "Discrepancies",
        text: "Each discrepancy is flagged and cites its article.",
      },
    ],
    numbers: [
      ["lc-checker", 1],
      ["lc-checker", 0],
    ],
    proof: ["lc-checker", "demos", "rag-assistant"],
    faq: [
      {
        q: "How fast can a proof of concept be ready?",
        a: "In days rather than months. The letter-of-credit checker for a banking demo was prototyped in about a day and has 59 tests.",
      },
      {
        q: "What is the difference between a proof of concept and an MVP?",
        a: "A proof of concept shows that an idea works, usually for a small audience and on sample data. A minimum viable product is the smallest version real users can rely on, so it also needs accounts, error handling, tests and a deployment.",
      },
      {
        q: "What happens after the demo?",
        a: "If the idea holds, it goes on the way every feature here does: a written spec, a task-by-task plan, then the build. I work inside the project from the first demo to production.",
      },
    ],
  },
  {
    id: "software-project-rescue",
    offer: "takeover",
    shape: "platforms",
    name: "Software project takeover",
    title: "Take over a stalled software project and ship it",
    metaTitle: "Software project takeover and rescue",
    description:
      "Built but not live, or stalled part-way? I take over the code, find what is broken and carry it to launch. 438 pull requests merged in ten weeks.",
    answer:
      "If your product is built but not live, or stalled part-way, I take over the code, find what is broken, and carry it to the point of launch. On a pre-launch food-delivery platform I have been the sole engineer since the takeover, with 438 pull requests merged in ten weeks.",
    coversTitle: "What the food-delivery takeover involved",
    covers: [
      {
        title: "Money that reconciles",
        text: "Order money made to reconcile to the paisa: per-unit GST rounding, commission and tax charged exactly once, and reports that foot to wallet movements.",
      },
      {
        title: "Refunds and dispatch",
        text: "A refund engine extended with a review queue, and zone-wide rider broadcast replaced with expanding-radius dispatch and live order tracking.",
      },
      {
        title: "Access and audit",
        text: "Per-page, per-action admin permissions across 132 pages and six actions, with a server-side write gate and an HMAC-signed, insert-only staff audit log.",
      },
      {
        title: "A test suite to stand on",
        text: "314 test files added on the backend and 193 on the apps, for 8,200+ and 8,800+ test cases.",
      },
    ],
    stepsTitle: "How a takeover runs",
    steps: [
      {
        title: "Take over the code",
        text: "I work inside your project: your code, your team, your deadline.",
      },
      {
        title: "Find what is broken",
        text: "A review of what exists: what is wrong, and how serious each finding is.",
      },
      {
        title: "Spec, plan, build",
        text: "Each fix and feature gets a written spec and a task-by-task plan. The food-delivery API alone has 23 specs and 18 plans.",
      },
      {
        title: "Carry it to launch",
        text: "A change joins your main code only after review against its spec, and I approve every merge myself.",
      },
    ],
    numbers: [
      ["food-delivery", 0],
      ["food-delivery", 1],
      ["food-delivery", 2],
      ["food-delivery", 3],
    ],
    diagrams: [{ project: "food-delivery", figure: "438 merged pull requests" }],
    proof: ["food-delivery", "crm", "ops"],
    faq: [
      {
        q: "Can you take over code written by another developer or vendor?",
        a: "Yes. The food-delivery platform was taken over before launch, and the finance CRM was vendor-built before I re-platformed it onto Azure.",
      },
      {
        q: "How do you work safely in a codebase you did not write?",
        a: "Every piece of work is built in a separate working copy of your codebase, so one change cannot disturb another or the version your customers are using. A change joins your main code only after it has passed review against the written spec.",
      },
      {
        q: "Can one engineer carry a whole platform?",
        a: "On the food-delivery platform I have carried all of the engineering since September 2026: the customer, restaurant and rider apps, the API and the admin panel. That came to 438 merged pull requests and 1,090 commits in ten weeks, AI-assisted and test-first.",
      },
    ],
  },
  {
    id: "cloud-migration",
    offer: "cutover",
    shape: "cutover",
    name: "Cloud migration and cut-over",
    title: "Cloud migration and production cut-over, with a way back at every step",
    metaTitle: "Cloud migration and production cut-over to Azure",
    description:
      "A live system moved to new infrastructure in planned steps, data checked and rollback kept. 140k+ quotations cut over to Azure for 5,300+ clients.",
    answer:
      "I move live systems to new infrastructure in planned steps, with the data checked and a way back kept at each one. For an education-services client I re-platformed a vendor-built finance CRM onto Azure and ran the production cut-over for 5,300+ clients and 140k+ quotations.",
    coversTitle: "What gets moved",
    covers: [
      {
        title: "The database",
        text: "A staged restore, a schema migration, then a database swap with rollback kept. On another project, a MySQL-to-PostgreSQL migration.",
      },
      {
        title: "The document store",
        text: "242k objects (52 GiB) copied from S3 to Azure Blob in 12.4 minutes, then verified by recount and hash checks.",
      },
      {
        title: "The application",
        text: "Deployment to Azure Container Apps with Bicep, GitHub Actions CI and deploy runbooks.",
      },
      {
        title: "The checks",
        text: "287 of 287 end-to-end checks passed on the voucher-replacement workflow.",
      },
    ],
    stepsTitle: "The cut-over, in order",
    stepsIntro: "As run for the finance CRM.",
    steps: [
      {
        title: "Staged restore",
        text: "The data is restored on the new infrastructure ahead of the switch.",
      },
      {
        title: "Schema migration",
        text: "The schema is brought to what the re-platformed application expects.",
      },
      {
        title: "Database swap",
        text: "The application is pointed at the new database.",
      },
      {
        title: "Rollback kept",
        text: "The way back stays open throughout.",
      },
    ],
    numbers: [
      ["crm", 0],
      ["crm", 1],
      ["crm", 3],
    ],
    diagrams: [
      { project: "crm", figure: "Document store, S3 to Azure Blob" },
    ],
    proof: ["crm", "speech-translation"],
    faq: [
      {
        q: "How do you make sure no data is lost in a migration?",
        a: "By checking it at each step. On the CRM cut-over the document store was verified by recount and hash checks after it was copied: 242k objects, 52 GiB.",
      },
      {
        q: "What if the cut-over goes wrong?",
        a: "Every step keeps a way back. The CRM cut-over ran as a staged restore, a schema migration and then a database swap, with rollback kept.",
      },
      {
        q: "Which cloud platforms have you migrated to?",
        a: "Azure: Azure Container Apps, Azure Blob, and Bicep for the infrastructure. The CRM's document store moved from Amazon S3 to Azure Blob, and a speech-translation app moved from MySQL to PostgreSQL on the way to Azure Container Apps.",
      },
    ],
  },
  {
    id: "code-audit",
    offer: "audit",
    shape: "pipeline",
    name: "Code audit and repair",
    title: "Code audit and repair: what is wrong, how serious, and the fixes",
    metaTitle: "Code audit and repair for an existing codebase",
    description:
      "A review of an existing codebase: what is wrong, how serious each finding is, and then the fixes. One audit found about 150 issues, 18 of them critical.",
    answer:
      "I review an existing codebase and report what is wrong and how serious each finding is, and then I fix it. An audit of a five-app internal bundle confirmed about 150 issues, 18 of them critical; I fixed the critical, high and medium findings, bar those the owner deferred.",
    coversTitle: "What audits here have found and fixed",
    covers: [
      {
        title: "Findings ranked by severity",
        text: "About 150 confirmed issues across a five-app bundle, 18 of them critical.",
      },
      {
        title: "Money logic",
        text: "Split wallet balances, missing commission credits and tax-deduction corrections, fixed in a production finance CRM.",
      },
      {
        title: "Data against its proof",
        text: "A read-only OCR pipeline checked 352k payment records against their proof documents and flagged 5,440 for review, about 1.5%.",
      },
      {
        title: "Access control",
        text: "Per-page, per-action admin permissions with a server-side write gate and a signed, insert-only audit log.",
      },
    ],
    stepsTitle: "How an audit runs",
    steps: [
      { title: "Review", text: "The existing codebase, as it stands." },
      {
        title: "Findings, by severity",
        text: "What is wrong, and how serious each confirmed finding is.",
      },
      {
        title: "Your call",
        text: "You decide what is fixed now and what is deferred.",
      },
      {
        title: "The fixes",
        text: "Each fix is built in its own copy of the codebase and reviewed before it merges.",
      },
    ],
    numbers: [
      ["ops", 0],
      ["ops", 1],
      ["crm", 2],
    ],
    diagrams: [
      { project: "ops", figure: "The audit" },
      { project: "crm", figure: "OCR check of payment records" },
    ],
    proof: ["ops", "crm", "food-delivery"],
    faq: [
      {
        q: "What do I get from a code audit?",
        a: "A list of confirmed issues with the severity of each, and then the fixes. On the internal operations platform that was about 150 confirmed issues, 18 of them critical, with the critical, high and medium ones fixed, bar those the owner deferred.",
      },
      {
        q: "Can you audit data as well as code?",
        a: "Yes. For a finance CRM I built a read-only OCR pipeline that checked 352k payment records against their proof documents and flagged 5,440 for review.",
      },
      {
        q: "Will an audit disturb the running system?",
        a: "Nothing reaches your main code unreviewed. Fixes are built in separate working copies of the codebase, and the data check on the CRM was read-only.",
      },
    ],
  },
];

/** The page that covers every kind of project; linked from "Work with me". */
export const hub = services[0]!;
