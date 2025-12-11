import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUpSlow = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardHover = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 0 0 rgba(15,23,42,0)",
    borderColor: "rgba(51,65,85,1)",
  },
  hover: {
    y: -4,
    scale: 1.01,
    boxShadow: "0 18px 40px rgba(15,23,42,0.8)",
    borderColor: "rgba(74,222,128,0.8)",
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const year = new Date().getFullYear();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      {/* scroll progress bar */}
      <motion.div
        style={{ scaleX: scrollScaleX }}
        className="fixed left-0 right-0 top-0 z-30 h-1 origin-left bg-gradient-to-r from-emerald-400 via-sky-400 to-fuchsia-500"
      />

      {/* background glows */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <motion.div
          className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -top-10 right-0 h-72 w-72 rounded-full bg-emerald-400/25 blur-3xl"
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-pink-500/18 blur-3xl"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* small global styles */}
      <style>{`
        html { scroll-behavior: smooth; }
        .btn-gradient {
          background-size: 200% 200%;
          background-image: linear-gradient(135deg, #22c55e, #a3e635, #22c55e);
        }
        .btn-gradient-hover {
          animation: btnGradientMove 2.2s ease-in-out infinite;
        }
        @keyframes btnGradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <header className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pb-10 pt-4 sm:px-6 lg:px-0 lg:pt-6">
        {/* nav */}
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="sticky top-3 z-20 flex items-center justify-between rounded-full border border-slate-600/40 bg-slate-900/90 px-4 py-2.5 shadow-[0_18px_40px_rgba(15,23,42,0.9)] backdrop-blur-xl"
        >
          <div className="rounded-full border border-slate-500/70 bg-slate-900/80 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.18em] text-slate-200">
            UTSAV VASOYA
          </div>
          <ul className="flex gap-4 text-xs text-slate-300 sm:gap-6 sm:text-[0.8rem]">
            {["about", "skills", "experience", "projects", "contact"].map(
              (id, idx) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.18 + idx * 0.05 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleNavClick(e, id)}
                    className="group relative pb-0.5 text-slate-400 transition-colors hover:text-slate-50"
                  >
                    <span className="capitalize">{id}</span>
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-transform duration-200 group-hover:scale-x-100" />
                  </a>
                </motion.li>
              )
            )}
          </ul>
        </motion.nav>

        {/* hero */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-slate-700/60 bg-slate-950/80 px-5 py-6 shadow-[0_24px_80px_rgba(15,23,42,0.9)] backdrop-blur-2xl sm:px-8 sm:py-8"
        >
          <div className="grid gap-8 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1.1fr)] md:items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-600/60 bg-slate-900/80 px-2.5 py-1 text-[0.7rem] text-slate-300"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                Node.js Backend Developer · Surat, India
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18 }}
                className="mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                Hi, I’m{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                  Utsav Vasoya
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.26 }}
                className="mb-5 max-w-xl text-sm text-slate-300 sm:text-base"
              >
                Backend-focused engineer with 3+ years of experience building
                scalable services, campaign platforms and medical/analytics
                tools using Node.js, Express.js, MongoDB, MySQL and Redis. I
                enjoy turning real business workflows into reliable backend
                systems.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="mb-5 flex flex-wrap gap-2 text-[0.72rem] text-slate-300"
              >
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-600/60 bg-slate-900/80 px-2.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  3+ years professional experience
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-600/60 bg-slate-900/80 px-2.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  Node.js · Express.js · MongoDB · MySQL · Redis
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-slate-600/60 bg-slate-900/80 px-2.5 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  Lead management · Ad platforms · APIs
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.38 }}
                className="flex flex-wrap gap-3"
              >
                <motion.a
                  whileHover={{
                    y: -3,
                    scale: 1.04,
                    boxShadow: "0 22px 45px rgba(16,185,129,0.7)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  href="#projects"
                  onClick={(e) => handleNavClick(e, "projects")}
                  className="btn-gradient btn-gradient-hover inline-flex items-center gap-2 rounded-full border border-emerald-300/90 px-5 py-2.5 text-sm font-semibold text-emerald-950 shadow-[0_16px_32px_rgba(16,185,129,0.45)]"
                >
                  View projects
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 3 }}
                    className="translate-y-[1px]"
                  >
                    →
                  </motion.span>
                </motion.a>
                <motion.a
                  whileHover={{
                    y: -3,
                    scale: 1.03,
                    boxShadow: "0 18px 34px rgba(15,23,42,0.9)",
                    backgroundColor: "rgba(15,23,42,0.95)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "contact")}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-600/80 bg-slate-900/90 px-5 py-2.5 text-sm text-slate-200 shadow-sm"
                >
                  Contact me
                  <motion.span
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: -8 }}
                    className="translate-y-[1px] text-base"
                  >
                    ✉
                  </motion.span>
                </motion.a>
              </motion.div>
            </div>

            <motion.aside
              variants={fadeUpSlow}
              initial="hidden"
              animate="visible"
              className="rounded-2xl border border-slate-600/70 bg-gradient-to-br from-slate-900/90 via-slate-900/90 to-slate-900/60 p-4 shadow-inner sm:p-5"
            >
              <h3 className="text-sm font-semibold">Quick snapshot</h3>
              <p className="mt-1 text-xs text-slate-300">
                Node.js developer working on medical and advertising platforms,
                background jobs and campaign automation. Comfortable owning
                features end-to-end from API to database.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-[0.72rem]">
                {[
                  "Core stack",
                  "Data layer",
                  "Infrastructure",
                  "Integrations",
                ].map((title, index) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.45 + index * 0.06,
                    }}
                    className="rounded-xl border border-dashed border-slate-600/70 bg-slate-950/70 p-2.5"
                  >
                    <p className="text-[0.75rem] font-semibold">{title}</p>
                    <p className="mt-0.5 text-slate-300">
                      {title === "Core stack" &&
                        "Node.js · Express.js · Next.js · JavaScript · TypeScript"}
                      {title === "Data layer" && "MongoDB · MySQL · Redis"}
                      {title === "Infrastructure" &&
                        "Git/GitHub · Bitbucket · Docker (basic) · Linux · VS Code"}
                      {title === "Integrations" &&
                        "Facebook, Google, Amazon Ads, Seller Central, YouTube, Twitter, LinkedIn, Twilio, Firebase"}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.aside>
          </div>
        </motion.div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-10 sm:px-6 lg:px-0">
        {/* About */}
        <motion.section
          id="about"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10"
        >
          <div className="mb-3">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-slate-300">
                ABOUT ME
              </p>
            </div>
            <h2 className="text-lg font-semibold">A bit about how I work</h2>
          </div>
          <p className="max-w-3xl text-sm text-slate-300 sm:text-[0.95rem]">
            I’ve worked on both product and client projects — from AI-powered
            medical platforms to ad campaign managers. I like to understand the
            business workflow first, then design APIs, data models and
            background processes that keep things reliable and observable. I’m
            comfortable debugging production issues, improving query performance
            and collaborating with frontend teams.
          </p>
        </motion.section>

        {/* Skills */}
        <motion.section
          id="skills"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10"
        >
          <div className="mb-3">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-slate-300">
                TECH STACK
              </p>
            </div>
            <h2 className="text-lg font-semibold">Tech I use regularly</h2>
            <p className="text-xs text-slate-400 sm:text-[0.8rem]">
              Focused on Node.js backend, databases and integrations, with
              enough frontend to collaborate smoothly.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Languages & runtime",
              "Backend & APIs",
              "Data & storage",
              "Tools & workflow",
            ].map((title) => (
              <motion.article
                key={title}
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="rounded-2xl border border-slate-700 bg-slate-950/80 p-4"
              >
                <h3 className="text-sm font-semibold">{title}</h3>
                <div className="mt-2 flex flex-wrap gap-2 text-[0.8rem]">
                  {title === "Languages & runtime" && (
                    <>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        JavaScript (ES6+)
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        TypeScript
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Node.js
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        HTML · CSS
                      </span>
                    </>
                  )}
                  {title === "Backend & APIs" && (
                    <>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Express.js
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Next.js (basic)
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        REST API design
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Socket.io
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        EJS · jQuery
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Microservices
                      </span>
                    </>
                  )}
                  {title === "Data & storage" && (
                    <>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        MongoDB
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        MySQL
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Redis (cache & queues)
                      </span>
                    </>
                  )}
                  {title === "Tools & workflow" && (
                    <>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        VS Code · Postman · Firecamp
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Git/GitHub · Bitbucket
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Redis Bull queues
                      </span>
                      <span className="rounded-full border border-slate-600 bg-slate-900/80 px-2.5 py-1">
                        Cron scheduling · Firebase
                      </span>
                    </>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          id="experience"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10"
        >
          <div className="mb-3">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-slate-300">
                WORK EXPERIENCE
              </p>
            </div>
            <h2 className="text-lg font-semibold">What I’ve worked on</h2>
          </div>
          <div className="space-y-4">
            {[
              "Node.js Developer · Artoon Solutions, Surat",
              "Jr. Software Engineer · Vision InfoTech, Surat",
            ].map((role, index) => (
              <motion.article
                key={role}
                variants={cardHover}
                initial="rest"
                whileHover="hover"
                className="rounded-2xl border border-slate-700 bg-slate-950/85 p-4"
              >
                <div className="flex flex-col justify-between gap-1 text-xs text-slate-400 sm:flex-row">
                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      {role}
                    </p>
                    {/* <p>
                      {index === 0
                        ? "May 2024 – Present · Node.js backend"
                        : "Dec 2021 – Apr 2024 · Full stack / Node.js"}
                    </p> */}
                  </div>
                  <p>Surat, India</p>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[0.84rem] text-slate-300">
                  {index === 0 ? (
                    <>
                      <li>
                        Building and maintaining scalable backend services using
                        Node.js, Express.js and MongoDB for medical and lead
                        management workflows.
                      </li>
                      <li>
                        Implemented Redis Bull queues for background job
                        processing, scheduling and automation of time-consuming
                        tasks.
                      </li>
                      <li>
                        Helped improve new patient conversion by optimizing lead
                        flows, cleaning data and tightening API contracts
                        between services.
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        Involved in end-to-end development of multiple company
                        products and client projects using Node.js and related
                        technologies.
                      </li>
                      <li>
                        Optimized database queries and indexes, achieving around
                        30% reduction in response time on key endpoints.
                      </li>
                      <li>
                        Collaborated with frontend teams, handled API
                        integrations and contributed to code quality via
                        refactoring and reviews.
                      </li>
                    </>
                  )}
                </ul>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section
          id="projects"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10"
        >
          <div className="mb-3">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-slate-300">
                PROJECTS
              </p>
            </div>
            <h2 className="text-lg font-semibold">Recent backend work</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <motion.article
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="rounded-2xl border border-slate-700 bg-slate-950/85 p-4"
            >
              <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-slate-600/70 bg-slate-900/80 px-2.5 py-1 text-[0.7rem] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                Hive Medical · Patient engagement & lead management
              </div>
              <h3 className="text-sm font-semibold text-slate-100">
                Hive Medical Platform
              </h3>
              <p className="mt-1 text-[0.82rem] text-slate-300">
                AI-powered medical software suite focused on patient engagement,
                lead management and operational efficiency for clinics and
                medical practices.
              </p>
              <p className="mt-2 text-[0.75rem] text-slate-400">
                <span className="font-semibold text-slate-300">Stack:</span>{" "}
                Node.js, Express.js, React.js, MongoDB, MySQL, PHP
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[0.82rem] text-slate-300">
                <li>
                  Helped automate patient intake, lead routing and follow-up
                  workflows to increase conversion and reduce manual work.
                </li>
                <li>
                  Worked on services that integrate with different medical
                  specialties while keeping the core platform reusable.
                </li>
                <li>
                  Contributed to APIs and background jobs that support
                  revenue-focused reporting for clinic owners.
                </li>
              </ul>
            </motion.article>

            <motion.article
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="rounded-2xl border border-slate-700 bg-slate-950/85 p-4"
            >
              <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-slate-600/70 bg-slate-900/80 px-2.5 py-1 text-[0.7rem] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                Adscale & Advertise IQ · Ad campaign platforms
              </div>
              <h3 className="text-sm font-semibold text-slate-100">
                Advertising & Campaign Management
              </h3>
              <p className="mt-1 text-[0.82rem] text-slate-300">
                Backend work for platforms that create and manage ad campaigns
                across social and Amazon channels, with scheduling and rules for
                budgets and performance.
              </p>
              <p className="mt-2 text-[0.75rem] text-slate-400">
                <span className="font-semibold text-slate-300">Stack:</span>{" "}
                Node.js, Express.js, React.js, DynamoDB, MongoDB
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[0.82rem] text-slate-300">
                <li>
                  Worked on APIs to create, update and monitor ad campaigns,
                  plus role-based access control for different user types.
                </li>
                <li>
                  Implemented analytics and reporting endpoints for impressions,
                  clicks and ROI to support optimization decisions.
                </li>
                <li>
                  Contributed to campaign schedulers and budget rules to control
                  when campaigns start, pause and adjust spend based on
                  performance.
                </li>
              </ul>
            </motion.article>

            <motion.article
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="rounded-2xl border border-slate-700 bg-slate-950/85 p-4"
            >
              <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-slate-600/70 bg-slate-900/80 px-2.5 py-1 text-[0.7rem] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                TALKK · Chatbot & communication platform
              </div>

              <h3 className="text-sm font-semibold text-slate-100">
                TALKK – Multi-channel Chat & Bot Platform
              </h3>

              <p className="mt-1 text-[0.82rem] text-slate-300">
                Platform that allows businesses to talk to customers, employees
                and partners on the channels of their choice using text and
                voice chatbots. Includes modules like Teams, Teammates, Reports
                and Bots.
              </p>

              <p className="mt-2 text-[0.75rem] text-slate-400">
                <span className="font-semibold text-slate-300">Stack:</span>{" "}
                Node.js, Express.js, EJS, jQuery, JavaScript, MongoDB, HTML, CSS
              </p>

              <ul className="mt-2 list-disc space-y-1 pl-4 text-[0.82rem] text-slate-300">
                <li>
                  Developed backend and EJS frontend for Teams, Teammates,
                  Reports and Bots modules.
                </li>
                <li>
                  Enabled real-time communication between users and business
                  partners via multi-channel chat.
                </li>
                <li>
                  Designed data models and APIs ensuring consistent message flow
                  across channels.
                </li>
              </ul>
            </motion.article>

            <motion.article
              variants={cardHover}
              initial="rest"
              whileHover="hover"
              className="rounded-2xl border border-slate-700 bg-slate-950/85 p-4"
            >
              <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-slate-600/70 bg-slate-900/80 px-2.5 py-1 text-[0.7rem] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                Adscale · Advertising campaign management
              </div>

              <h3 className="text-sm font-semibold text-slate-100">
                Adscale – Ads & Campaign Management Platform
              </h3>

              <p className="mt-1 text-[0.82rem] text-slate-300">
                Platform for creating and managing ad campaigns across multiple
                social media channels, with reporting on impressions, clicks and
                ROI.
              </p>

              <p className="mt-2 text-[0.75rem] text-slate-400">
                <span className="font-semibold text-slate-300">Stack:</span>{" "}
                Node.js, Express.js, DynamoDB, React.js
              </p>

              <ul className="mt-2 list-disc space-y-1 pl-4 text-[0.82rem] text-slate-300">
                <li>
                  Developed backend features for campaign creation, updates and
                  multi–platform integration.
                </li>
                <li>
                  Implemented role-based access control for secure and flexible
                  user permissions.
                </li>
                <li>
                  Built real-time analytics dashboard improving campaign
                  optimization accuracy by 40%.
                </li>
              </ul>
            </motion.article>
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          id="contact"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-8"
        >
          <div className="mb-3">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-slate-300">
                CONTACT ME
              </p>
            </div>
            <h2 className="text-lg font-semibold">Let’s talk</h2>
          </div>
          <motion.div
            variants={cardHover}
            initial="rest"
            whileHover="hover"
            className="grid gap-4 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-slate-900/80 p-4 shadow-sm sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] sm:p-5"
          >
            <p className="text-[0.85rem] text-slate-300">
              If you’re looking for a Node.js developer to help with medical,
              analytics or advertising platforms — or just want to chat about
              backend architecture and queues — feel free to reach out.
            </p>
            <div className="flex flex-col gap-2 text-sm text-slate-200">
              <motion.a
                whileHover={{ x: 4, scale: 1.05, opacity: 0.9 }}
                whileTap={{ scale: 0.97 }}
                href="mailto:utsavvasoya89@gmail.com"
                className="inline-flex items-center gap-2 underline decoration-slate-500/70 decoration-1 underline-offset-2"
              >
                <motion.svg
                  whileHover={{ rotate: 8, scale: 1.2 }}
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-emerald-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </motion.svg>
                utsavvasoya89@gmail.com
              </motion.a>

              <motion.a
                whileHover={{ x: 4, scale: 1.05, opacity: 0.9 }}
                whileTap={{ scale: 0.97 }}
                href="tel:+916353807063"
                className="inline-flex items-center gap-2 underline decoration-slate-500/70 decoration-1 underline-offset-2"
              >
                <motion.span
                  whileHover={{ rotate: -8, scale: 1.1 }}
                  className="text-emerald-300"
                >
                  📞
                </motion.span>
                +91 63538 07063
              </motion.a>

              <motion.a
                whileHover={{ x: 4, scale: 1.05, opacity: 0.9 }}
                whileTap={{ scale: 0.97 }}
                href="https://www.linkedin.com/in/utsav-vasoya/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 underline decoration-slate-500/70 decoration-1 underline-offset-2"
              >
                <motion.svg
                  whileHover={{ rotate: 8, scale: 1.2 }}
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-sky-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.1h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6V23h-4v-7.8c0-1.9 0-4.3-2.6-4.3-2.6 0-3 2-3 4.1V23h-4V8z" />
                </motion.svg>
                LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </motion.section>
      </main>

      <footer className="border-t border-slate-900/90 bg-slate-950/95 py-4 text-center text-[0.75rem] text-slate-500">
        © {year} Utsav Vasoya. All rights reserved.
      </footer>
    </div>
  );
}
