export const profile = {
  name: "Sief Ali",
  tagline: "High School Student · Embedded Systems & Software",
  location: "Cairo, Egypt",
  avatarUrl: "/images/avatar.png",
  githubUsername: "Sief-Ali",
  githubUrl: "https://github.com/Sief-Ali",
  linkedInUrl: "https://www.linkedin.com/in/sief-ali-480968254/",
  headline: "From Microcontrollers to Software Products",
  subheadline:
    "I'm Sief Ali, a high school student with big ambitions in tech. I explore embedded systems, backend development, and full-stack applications by building projects and learning how each layer works.",
  about: {
    lead:
      "I'm a high school student ambitious about technology, especially how hardware and software come together—from firmware running on a microcontroller to the applications people use.",
    paragraphs: [
      "I've written Embedded C for ATmega32 and worked with ESP32 development, building projects around peripherals, drivers, interrupts, timers, and state machines. Alongside that, I build software with TypeScript, Node.js, React, and Next.js, including APIs, developer tools, and user-facing applications.",
      "I care about understanding the responsibilities of each part of a system and keeping those boundaries clear. That applies whether I'm organizing firmware modules, building an API around an existing tool, or shaping the flow of a web application.",
      "Alongside high school, I completed the DECI Embedded Systems & Robotics Engineering track through its fifth and final level. I continue to build and document projects across embedded and software development.",
    ],
  },
  focusAreas: [
    {
      id: "embedded",
      title: "Embedded Systems & Robotics",
      description:
        "Firmware and hardware-facing software, including microcontroller peripherals, driver layers, interrupts, timers, state machines, and robotics projects.",
      technologies: ["Embedded C", "ATmega32", "ESP32", "MCAL/HAL", "SimulIDE", "CMake"],
    },
    {
      id: "backend",
      title: "Backend & Systems",
      description:
        "Backend services and developer tools, from typed APIs and CLI integrations to Linux-based workflows.",
      technologies: ["Node.js", "Express", "TypeScript", "REST APIs", "Linux", "Taskwarrior"],
    },
    {
      id: "fullstack",
      title: "Full-Stack Products",
      description:
        "Web applications built with React and Next.js, with attention to maintainable structure, clear state, and usable interfaces.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite", "RTL Arabic UI"],
    },
  ],
};
