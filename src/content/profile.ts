export const profile = {
  name: "Sief Ali",
  tagline: "Embedded Systems & Full-Stack Developer",
  location: "Egypt",
  avatarUrl: "/images/avatar.png",
  githubUsername: "Sief-Ali",
  githubUrl: "https://github.com/Sief-Ali",
  linkedInUrl: "https://www.linkedin.com/in/sief-ali-480968254/",
  headline: "I build from the hardware up.",
  subheadline:
    "I'm Sief, a student engineer interested in what happens beneath the interface. I work across embedded firmware, backend systems, and web products — following a problem far enough to understand how its pieces fit together.",
  about: {
    lead:
      "I like understanding systems at their boundaries: where software meets hardware, where one service hands work to another, and where a design decision becomes something a person actually uses.",
    paragraphs: [
      "My work moves between microcontrollers and application software. I've written Embedded C for ATmega32, explored ESP32 development, and built projects around drivers, interrupts, timers, state machines, and hardware interfaces. On the software side, I work with TypeScript, Node.js, React, and Next.js to build APIs, tools, and complete products.",
      "I'm drawn to the structure behind a working system. I care about clear module boundaries, predictable behavior, useful diagnostics, and code that another person can understand. Whether I'm shaping a firmware layer or separating an API from the tool it controls, the goal is the same: make the system easier to reason about.",
      "I'm currently completing the DECI Embedded Systems & Robotics Engineering track while building and documenting projects of my own. I learn best by taking things apart, asking why they work, and rebuilding them with a clearer model in mind.",
    ],
  },
  focusAreas: [
    {
      id: "embedded",
      title: "Embedded Systems & Robotics",
      description:
        "Firmware and hardware-facing software: microcontroller peripherals, driver layers, interrupts, timers, state machines, and robotics projects.",
      technologies: ["Embedded C", "ATmega32", "ESP32", "MCAL/HAL", "SimulIDE", "CMake"],
    },
    {
      id: "backend",
      title: "Backend & Systems",
      description:
        "Services and tooling that connect systems: typed APIs, CLI integrations, event-driven workflows, relational data, and Linux services.",
      technologies: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Socket.IO", "Linux"],
    },
    {
      id: "fullstack",
      title: "Full-Stack Products",
      description:
        "End-to-end applications built with React and Next.js, with attention to maintainable structure, clear state, and interfaces people can use.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs", "RTL/i18n"],
    },
  ],
};
