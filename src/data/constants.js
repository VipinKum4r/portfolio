import discord_bot_thumbnail from '../images/discord_bot_thumbnail.webp'
import spendwise_thumbnail from '../images/spendwise_thumbnail.webp' 
import progresspal_thumbnail from '../images/progresspal_thumbnail.webp'
import kpit_certificate from '../images/kpit_certificate.jpg'

import eventloop_card from '../images/eventloop-cover.webp'
import bitmask_card from '../images/bitmask-cover.webp'
import inventory_card from '../images/inventory-cover.webp'
import bluetooth_icon from '../images/bluetooth-icon.svg'
import cgc_logo from '../images/cgc-logo.webp'
import kpit_logo from '../images/kpit-logo.png'
import { yearsSince } from '../utils/helpers'

// Career start (Trainee, Dec 2023). Everything that quotes tenure derives from this, so it never goes stale.
export const careerStart = { year: 2023, month: 12 };
export const tenure = `${yearsSince(careerStart.year, careerStart.month)}+ years`;

export const Bio = {
  name: "Vipin Kumar",
  roles: ["Embedded Systems Software Engineer"],
  description:
    `Embedded Systems Software Engineer with ${tenure} at KPIT Technologies, shipping production C++ and AOSP features for automotive infotainment across multiple OEM platforms: Bluetooth connectivity, camera UI and system-wide defect resolution.`,
  email: "vipinkum4r@gmail.com",
  github: "https://github.com/VipinKum4r",
  resume: `${process.env.PUBLIC_URL}/resume.pdf`,
  linkedin: "https://www.linkedin.com/in/vipinkum4r/",
};

export const skills = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", image: `${process.env.PUBLIC_URL}/skills/cplusplus.svg`, },
      { name: "C", mono: true, image: `${process.env.PUBLIC_URL}/skills/c.svg`, },
      { name: "Java", image: `${process.env.PUBLIC_URL}/skills/java.svg`, },
      { name: "Python", image: `${process.env.PUBLIC_URL}/skills/python.svg`, },
    ],
  },
  {
    title: "C++ & Systems Programming",
    skills: [
      { name: "Multithreading", },
      { name: "Memory Management", },
      { name: "RAII", },
      { name: "Move Semantics", },
      { name: "std::atomic", },
      { name: "Lock-free Programming", },
      { name: "STL", },
      { name: "Socket Programming", },
    ],
  },
  {
    title: "Bluetooth, AOSP & Linux",
    skills: [
      { name: "IVI Systems", },
      { name: "Bluetooth Classic & BLE", image: bluetooth_icon, },
      { name: "HFP", },
      { name: "PBAP", },
      { name: "MAP", },
      { name: "HCI & Sniffer Log Analysis", },
      { name: "AOSP / Android 13 & 15", image: `${process.env.PUBLIC_URL}/skills/android.svg`, },
      { name: "TCC805x", },
      { name: "Linux", mono: true, image: `${process.env.PUBLIC_URL}/skills/linux.svg`, },
      { name: "IPC", },
      { name: "ADB", },
    ],
  },
  {
    title: "Testing & Tooling",
    skills: [
      { name: "GTest", image: `${process.env.PUBLIC_URL}/skills/cplusplus.svg`, },
      { name: "CMake", image: `${process.env.PUBLIC_URL}/skills/cmake.svg`, },
      { name: "Git", image: `${process.env.PUBLIC_URL}/skills/git.svg`, },
      { name: "GitHub Actions", image: `${process.env.PUBLIC_URL}/skills/githubactions.svg`, },
      { name: "Docker", image: `${process.env.PUBLIC_URL}/skills/docker.svg`, },
      { name: "Shell Scripting", mono: true, image: `${process.env.PUBLIC_URL}/skills/bash.svg`, },
      { name: "OpenCppCoverage", },
      { name: "lcov", },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: kpit_logo,
    title: "OSV AOSP Project",
    role: "Engineer",
    company: "KPIT Technologies",
    date: "Oct 2026 - Present",
    bullets: [
      "Triaged and fixed defects across Bluetooth, audio, applications and the home screen on the Android 15 codebase of an AOSP-based development project.",
      "Ported missing commits between the Android 13 and Android 15 codebases, keeping both code lines consistent and in sync.",
    ],
    skills: ["AOSP", "Android 13", "Android 15", "Bluetooth", "Audio", "Defect triage"],
  },
  {
    id: 1,
    img: kpit_logo,
    title: "Telechip AOSP Infotainment Project",
    role: "Engineer",
    company: "KPIT Technologies",
    date: "Jun 2026 - Sep 2026",
    bullets: [
      "Independently designed and implemented the reverse-camera parking-guideline overlay feature at the application layer on a TCC805x-based AOSP infotainment platform; shipped to production for an OEM client.",
      "Solely triaged and resolved ~20 Bluetooth defects spanning connection drops, pairing failures, audio routing, and HFP/PBAP issues, working within a 15-engineer cross-functional team in direct collaboration with the OEM client.",
    ],
    skills: ["AOSP", "TCC805x", "Android", "Bluetooth", "HFP", "PBAP"],
  },
  {
    id: 2,
    img: kpit_logo,
    title: "Bluetooth Connectivity Project",
    role: "Associate Engineer \u2192 Engineer",
    company: "KPIT Technologies",
    date: "Feb 2025 - Jun 2026",
    bullets: [
      "Designed and developed reusable C++ modules for core Bluetooth connectivity profiles (HFP, PBAP, MAP, BLE) within an automotive infotainment head unit, collaborating directly with OEM clients to ensure seamless feature delivery.",
      "Performed systematic root cause analysis and resolved critical software defects through comprehensive log analysis, including HCI and Bluetooth sniffer logs.",
      "Authored and maintained GTest unit tests covering 10+ multithreaded and embedded system components, improving software reliability and test coverage.",
      "Automated the Linux-based build, deployment, and file-transfer pipeline for the Phone Interactor (PHNI) binary using Docker and shell scripting, collapsing a 5-step manual process into a single-command workflow.",
      "Applied modern C++14/17 features including RAII, move semantics, and concurrency primitives within production codebases while collaborating across cross-functional Agile/Scrum teams.",
    ],
    skills: ["C++14/17", "HFP", "PBAP", "MAP", "GTest", "Docker", "Shell", "Linux"],
  },
  {
    id: 3,
    img: kpit_logo,
    title: "Trainee",
    role: "Trainee",
    company: "KPIT Technologies",
    date: "Dec 2023 - Jan 2025",
    bullets: [
      "Ramped up on modern C++ (C++14/17), multithreaded/embedded systems, socket programming, and Agile/Scrum and Git-based workflows; converted to full-time Associate Engineer based on performance.",
    ],
    skills: ["C++14/17", "Multithreading", "Socket programming", "Git", "Agile/Scrum"],
    doc: kpit_certificate,
  },
];

// Career progression shown above the experience list.
export const careerLadder = [
  { label: "Trainee", date: "Dec 2023", note: "Joined KPIT" },
  { label: "Associate Engineer", date: "Feb 2025", note: "Converted to full-time" },
  { label: "Engineer", date: "Feb 2026", note: "Promoted" },
];

export const education = [
  {
    id: 0,
    img: cgc_logo,
    school: "Chandigarh Engineering College, Chandigarh",
    date: "June 2020 - August 2024",
    grade: "7.80 CGPA",
    desc: "Bachelor's degree in Computer Science, with a specialization in Artificial Intelligence & Machine Learning. Coursework included Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks.",
    degree: "Bachelor of Technology - BTech, Computer Science (Specialization: AI & ML)",
  },
];

export const achievements = [
  { title: "2nd place, C++ track", detail: "Code Vista, KPIT's internal coding competition" },
];

export const projects = [
  {
    id: 0,
    title: "EventLoop — GTest Coverage",
    date: "Open Source · 2 PRs",
    description:
      "Two PRs to a C++17 event loop library: GTest unit tests from scratch for 6 core APIs (67.5% line / 84.8% function coverage), then 88.6% lines / 100% functions with automated Windows coverage reports via OpenCppCoverage.",
    image: eventloop_card,
    tags: ["C++17", "GTest", "CMake", "lcov", "OpenCppCoverage"],
    category: "systems",
    caseStudy: {
      summary: "An open-source, object-oriented C++17 event loop library for Linux that had no unit-test coverage. I built the testing and build infrastructure around it across two pull requests.",
      highlights: [
        "PR #4: wrote GTest unit tests from scratch covering 6 core EventLoop APIs",
        "PR #4: restructured the build with CMake and added Windows / MSVC cross-platform support",
        "PR #5: raised coverage further and automated Windows coverage-report generation with OpenCppCoverage",
        "PR #5: integrated it with a cross-platform build.sh pipeline",
      ],
      outcome: "PR #4 reached 67.5% line / 84.8% function coverage. PR #5 raised it to 88.6% lines / 100% functions.",
    },
    github: "https://github.com/VipinKum4r/EventLoop",
  },
  {
    id: 5,
    title: "Inventory Scanner — Android App",
    date: "Internal Tool · KPIT",
    description:
      "An Android app deployed across multiple ODC teams that replaced a manual 2–3 hour hardware audit with an automated QR-based workflow, cutting audit time by over 80%.",
    image: inventory_card,
    tags: ["Android", "Java", "Apache POI", "QR APIs"],
    category: "android app",
    caseStudy: {
      summary: "An internal Android app for hardware audits. Teams used to audit their hardware by hand, which took two to three hours each time. The app automates the process with QR scanning.",
      highlights: [
        "Built and deployed the app across multiple ODC teams",
        "Replaced a manual 2–3 hour hardware audit with an automated QR-based workflow",
        "Built in Java for Android, using QR APIs and Apache POI",
      ],
      outcome: "Reduced audit time by over 80%.",
    },
  },
  {
    id: 1,
    title: "Bitmask — Secure File Sharing",
    date: "Open Source Contribution",
    description:
      "Contributed Windows portability to a hybrid-encryption (RSA-2048 + AES-256) secure file-sharing and communication tool, extending compatibility beyond the existing Linux/Mac support baseline.",
    image: bitmask_card,
    tags: ["Python", "OpenSSL", "PKI"],
    category: "systems",
    caseStudy: {
      summary: "An open-source secure file-sharing and communication tool built on hybrid encryption (RSA-2048 + AES-256).",
      highlights: [
        "Contributed Windows portability to the project",
        "Extended compatibility beyond the existing Linux / macOS support baseline",
      ],
      // outcome: "Add a measurable result here and it will appear on the case study.",
    },
    github: "https://github.com/VipinKum4r/Bitmask",
  },
  {
    id: 2,
    title: "SpendWise",
    date: "Sept 2024 - Nov 2024",
    description:
      "A sleek finance tracker web app that allows users to securely manage and track their income, expenses, assets, and investments. It offers a user-friendly interface and responsive design for effective financial management.",
    image: spendwise_thumbnail,
    tags: [
      "Flask",
      "HTML",
      "CSS",
      "Javascript",
      "Docker",
      "SQLite",
    ],
    category: "web app",
    caseStudy: {
      summary: "A finance tracker web app for securely managing income, expenses, assets and investments.",
      highlights: [
        "Track income, expenses, assets and investments in one place",
        "Flask backend with SQLite storage",
        "Responsive, user-friendly interface",
        "Containerised with Docker",
      ],
      // outcome: "Add a measurable result here and it will appear on the case study.",
    },
    github: "https://github.com/VipinKum4r/Spend-Wise",
    webapp: "https://youtu.be/X2Fc5-c2SBU",
  },
  {
    id: 3,
    title: "Discord bot",
    date: "Oct 2024 - Dec 2024",
    description:
      "A Discord bot that fetches and displays Critical Ops player stats (rank, kills, deaths, wins, losses) for a season via the game's public API, using discord.py with a threaded Flask backend. Usage: !stats <username>.",
    image: discord_bot_thumbnail,
    tags: [
      "Flask",
      "discord.py",
      "threading",
    ],
    category: "web app",
    caseStudy: {
      summary: "A Discord bot that looks up Critical Ops player statistics through the game's public API.",
      highlights: [
        "Shows rank, kills, deaths, wins and losses for a season",
        "Built with discord.py and a threaded Flask backend",
        "Usage: !stats <username>",
      ],
      // outcome: "Add a measurable result here and it will appear on the case study.",
    },
    github: "https://github.com/VipinKum4r/Critical-ops-discord-bot",
  },
  {
    id: 4,
    title: "ProgressPal",
    date: "Nov 2024 - Dec 2024",
    description:
      "ProgressPal is a web app for tracking fitness and lifestyle goals, featuring user authentication, habit/workout tracking. Built with Django, MySQL, and a responsive frontend.",
    image: progresspal_thumbnail,
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "Django",
      "MySQL",
      "Docker",
    ],
    category: "web app",
    caseStudy: {
      summary: "A web app for tracking fitness and lifestyle goals.",
      highlights: [
        "User authentication",
        "Habit and workout tracking",
        "Django + MySQL backend with a responsive frontend",
        "Containerised with Docker",
      ],
      // outcome: "Add a measurable result here and it will appear on the case study.",
    },
    github: "https://github.com/VipinKum4r/ProgressPal",
    webapp: "https://youtu.be/fucR8H75BLQ",
  },
];


// Hero stat tiles. Every figure comes from the resume.
export const stats = [
  { value: 20, prefix: "~", label: "Bluetooth defects triaged and resolved, solo" },
  { value: 10, suffix: "+", label: "Multithreaded / embedded components covered by GTest" },
  { value: 88.6, decimals: 1, suffix: "%", label: "Line coverage reached on open-source EventLoop" },
  { value: 80, suffix: "%+", label: "Audit time cut by the Inventory Scanner app" },
];


// "Inside the stack" explorer. status: work = what I have done here,
// skills = in my toolkit, context = background only.
export const stackLayers = [
  {
    id: "app", name: "AOSP application layer", short: "Camera overlay · Bug fixes", status: "work",
    blurb: "Where the user-facing features live.",
    work: [
      "Independently designed and implemented the reverse-camera parking-guideline overlay at the application layer on a TCC805x-based AOSP platform, shipped to production for an OEM client.",
      "On the OSV AOSP project: triaged and fixed defects across Bluetooth, audio, applications and the home screen on the Android 15 codebase.",
      "Ported missing commits between the Android 13 and Android 15 codebases to keep both code lines in sync.",
    ],
    tags: ["AOSP", "Android 13 / 15", "TCC805x", "Audio"],
  },
  {
    id: "platform", name: "Platform services & IPC", short: "IPC · ADB", status: "skills",
    blurb: "System services and inter-process communication that connect applications to the Bluetooth stack.",
    work: [], tags: ["IPC", "ADB", "Linux (Ubuntu)"],
  },
  {
    id: "profiles", name: "Bluetooth profiles", short: "HFP · PBAP · MAP · BLE", status: "work",
    blurb: "Profiles define what a connected phone can do with the car: calls, phonebook, messages.",
    work: [
      "Designed and developed reusable C++ modules for core Bluetooth profiles (HFP, PBAP, MAP, BLE) in an automotive head unit, working directly with OEM clients.",
      "Solely triaged and resolved ~20 Bluetooth defects (connection drops, pairing failures, audio routing, HFP/PBAP) within a 15-engineer team.",
      "Applied C++14/17 (RAII, move semantics, concurrency primitives) in production code.",
    ],
    tags: ["C++14/17", "HFP", "PBAP", "MAP", "BLE"],
  },
  {
    id: "host", name: "Host protocols", short: "SDP · RFCOMM · L2CAP", status: "context",
    blurb: "SDP discovers services, L2CAP multiplexes channels and RFCOMM emulates serial ports: the plumbing that profiles like HFP run on.",
    work: [], tags: ["SDP", "RFCOMM", "L2CAP"],
  },
  {
    id: "hci", name: "HCI", short: "Logs · sniffer traces", status: "work",
    blurb: "The command and event interface between host and controller, and the first place to look when a connection misbehaves.",
    work: ["Performed systematic root-cause analysis of critical defects using HCI logs and Bluetooth sniffer logs."],
    tags: ["HCI logs", "Sniffer logs", "RCA"],
  },
  {
    id: "controller", name: "Controller & radio", short: "Baseband firmware", status: "context",
    blurb: "Link-layer and radio firmware, reached only through HCI.",
    work: [], tags: [],
  },
  {
    id: "tooling", name: "Build & test tooling", short: "GTest · Docker · shell", status: "work", cross: true,
    blurb: "Cross-cutting: the tooling that keeps all of the above shippable.",
    work: [
      "Authored and maintained GTest unit tests covering 10+ multithreaded and embedded system components.",
      "Automated the Linux build, deployment and file-transfer pipeline for the Phone Interactor (PHNI) binary with Docker and shell scripting, collapsing a 5-step manual process into one command.",
    ],
    tags: ["GTest", "Docker", "Shell", "CMake"],
  },
];

// A simplified, illustrative HFP connection (not a real capture).
export const hfpTrace = [
  { t: "0.000", layer: "hci", proto: "HCI", msg: "Create_Connection → Connection_Complete", note: "ACL link is up" },
  { t: "0.041", layer: "hci", proto: "HCI", msg: "Authentication_Requested → Link_Key_Notification", note: "pairing / bonding" },
  { t: "0.118", layer: "hci", proto: "HCI", msg: "Set_Connection_Encryption → Encryption_Change", note: "link encrypted" },
  { t: "0.203", layer: "host", proto: "SDP", msg: "ServiceSearch(Handsfree Audio Gateway)", note: "RFCOMM channel resolved" },
  { t: "0.260", layer: "host", proto: "L2CAP", msg: "Connection_Request (PSM 0x0003, RFCOMM)", note: "channel open" },
  { t: "0.301", layer: "host", proto: "RFCOMM", msg: "SABM / UA on the HFP channel", note: "serial link up" },
  { t: "0.342", layer: "profiles", proto: "HFP", msg: "AT+BRSF → +BRSF", note: "feature exchange" },
  { t: "0.377", layer: "profiles", proto: "HFP", msg: "AT+CIND=? → +CIND", note: "indicator mapping" },
  { t: "0.402", layer: "profiles", proto: "HFP", msg: "AT+CMER=3,0,0,1 → OK", note: "event reporting on" },
  { t: "0.431", layer: "profiles", proto: "HFP", msg: "Service Level Connection established", note: "calls can be controlled" },
  { t: "0.508", layer: "hci", proto: "HCI", msg: "Setup_Synchronous_Connection", note: "SCO / eSCO audio link" },
  { t: "0.540", layer: "app", proto: "APP", msg: "Audio route → Bluetooth", note: "in-call audio flows" },
];

// Fault scenarios for the interactive trace. `at` is the index in hfpTrace where the connection breaks.
// They are illustrative failure modes of the HFP flow, not incidents from any client project.
export const hfpFaults = [
  {
    id: "sdp", label: "No SDP record", at: 3,
    row: { msg: "ServiceSearch(Handsfree Audio Gateway) → 0 records", note: "nothing to connect to" },
    symptom: "The phone is paired, but the car never offers hands-free calling.",
    look: "The SDP response in the sniffer log: is the Handsfree AG record there, and does it list an RFCOMM channel?",
    cause: "A stale cached record after a phone update, or the phone not publishing the service yet.",
    fix: "Invalidate the cached record, query again, and retry with backoff before giving up.",
  },
  {
    id: "dm", label: "RFCOMM refused", at: 5,
    row: { msg: "SABM → DM (disconnected mode)", note: "peer refuses the channel" },
    symptom: "The connection starts, then drops within a second and the icon flickers.",
    look: "The RFCOMM frames right after L2CAP opens: the head unit sends SABM and the phone answers DM instead of UA.",
    cause: "A wrong server channel taken from SDP, or a previous session that was never torn down cleanly.",
    fix: "Resolve the channel from SDP on every attempt, and fully close the old session before reconnecting.",
  },
  {
    id: "brsf", label: "No +BRSF", at: 6,
    row: { msg: "AT+BRSF → (timeout)", note: "no feature response" },
    symptom: "The phone shows as connected, but the call controls do nothing.",
    look: "The gap between AT+BRSF and the +BRSF reply on the RFCOMM channel, and which thread is waiting on it.",
    cause: "A lost or reordered AT command, or a response handler racing the thread that sent the request.",
    fix: "Drive the service-level connection from one state machine with a per-command timeout, not several threads each waiting.",
  },
  {
    id: "sco", label: "eSCO fails", at: 10,
    row: { msg: "Synchronous_Connection_Complete → status ≠ 0x00", note: "no audio link" },
    symptom: "The call connects, but nothing comes out of the car speakers.",
    look: "The Setup_Synchronous_Connection parameters, and the status in the completion event.",
    cause: "Parameters the controller or the phone won't accept, such as an unsupported packet type or codec.",
    fix: "Step through the eSCO parameter sets defined in the HFP spec, and fall back to CVSD when wideband negotiation fails.",
  },
];

// Keywords in the scrolling strip under the hero: only the most useful ones.
export const tickerItems = [
  "C++14/17", "Multithreading", "Bluetooth", "HFP", "PBAP", "MAP", "AOSP", "Android",
  "Linux", "IVI", "GTest", "CMake", "Docker", "Git", "Python", "Java",
];
