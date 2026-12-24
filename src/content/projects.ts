import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "spst",
    title: "SPST — Solar Panel Sun Tracker",
    repoName: "spst",
    tagline: "FreeRTOS-based solar tracking firmware for ATmega32 with timed cloud hold and sensor fault handling",
    description:
      "An ATmega32 solar panel tracker simulation built with layered MCAL/HAL drivers and FreeRTOS tasks for sensor sampling, control, and display.",
    category: "Embedded Systems & Robotics",
    githubUrl: "https://github.com/Sief-Ali/spst",
    featured: true,
    pinned: true,
    order: 1,
    status: "Completed",
    technologies: [
      "Embedded C",
      "FreeRTOS",
      "ATmega32",
      "SimulIDE",
      "CMake",
      "AVR-GCC",
      "MCAL/HAL",
      "UART",
    ],
    highlights: [
      "Layered MCAL (Microcontroller Abstraction Layer) and HAL (Hardware Abstraction Layer) architecture",
      "Compares two LDR readings and uses a configurable dead-band to avoid unnecessary servo movement",
      "Time-based night parking that moves the panel to its configured east-facing park angle",
      "Timed low-light detection with separate entry and exit thresholds; holds the panel until the exit threshold is reached",
      "Checks LDR readings against configured valid ADC bounds and enters a fault state when either reading is invalid",
      "UART event logging for system messages and state transitions at 9600 baud",
    ],
    hardware: {
      mcu: "ATmega32 (8-bit AVR RISC)",
      peripherals: [
        "ADC (10-bit readings from the two LDR inputs)",
        "Timer1 (16-bit Fast PWM for Servo control)",
        "USART (System telemetry and state logging)",
        "GPIO (Status LEDs and limit feedback)",
      ],
      simulation: "SimulIDE v1.1 circuit with simulated LDR voltage dividers and servo response",
      architectureType: "Layered MCAL/HAL architecture with FreeRTOS Sensor, Control, and Display tasks",
    },
    circuitImage: "/images/projects/spst-circuit.png",
    detailedOverview:
      "Solar Panel Sun Tracker (SPST) is an embedded firmware project developed for the Digital Egypt Cubs Initiative (DECI) Level 5. It simulates a servo-based solar panel tracker on an ATmega32, using two LDR inputs to determine which direction receives stronger light. The code separates register-level MCAL drivers, hardware-facing HAL modules, and application logic.\n\nFreeRTOS coordinates three tasks: periodic LDR sampling, control-state updates and panel commands, and display/RTC monitoring. The controller includes a configurable dead-band, timed low-light hold, time-based night parking, and a fault state for LDR readings outside its accepted ADC range.",
    engineeringDecisions: [
      {
        title: "Layered MCAL and HAL Abstraction",
        rationale:
          "Register writes to ADMUX, ADCSRA, and TCCR1A are encapsulated inside MCAL drivers. The tracking logic works with sensor readings and panel-angle values through higher-level interfaces rather than handling register operations directly.",
      },
      {
        title: "Hysteresis Deadbands & Cloud Hold Logic",
        rationale:
          "The tracker compares the two LDR readings and only changes direction when their difference exceeds a configurable dead-band. Separately, the controller enters a hold state when the average light level remains below its configured entry threshold for the confirmation period, and resumes when the exit threshold is reached.",
      },
      {
        title: "Fault Tolerant State Machine",
        rationale:
          "If either LDR reading falls outside the accepted ADC range, the controller enters a fault state. The control task holds the current panel angle and the display task indicates the fault state.",
      },
    ],
  },
  {
    slug: "madarek",
    title: "إدارة أعمال المعلّم",
    repoName: "student-managment",
    tagline: "Teacher Operations Management · A product by Madarek",
    description:
      "An Arabic-first desktop application for individual teachers to manage student records, teaching groups, class attendance, exam results, and parent follow-up workflows. It is the current software product within Madarek.",
    category: "Software Products",
    featured: true,
    pinned: false,
    order: 2,
    status: "In Active Development",
    brand: {
      name: "Madarek — مدارِك",
      url: "https://madarek-edu.vercel.app",
    },
    technologies: [
      "React",
      "TypeScript",
      "Tauri",
      "Tailwind CSS",
      "Arabic RTL Interface",
    ],
    highlights: [
      "Student profiles and teaching-group assignments",
      "Class attendance tracking with Present, Absent, and Excused statuses",
      "Exam creation and student score recording",
      "Reviewable parent-notification previews before sending",
    ],
    image: "/madarek/1.png",
    detailedOverview:
      "إدارة أعمال المعلّم (Teacher Operations Management) is a desktop software product developed as part of Madarek (مدارِك), an education-focused digital services business for teachers. It gives individual teachers an Arabic-first workspace for student information, teaching groups, class attendance, exam results, and parent follow-up. The student-management application is the product's earlier description; إدارة أعمال المعلّم is its current identity within Madarek.",
    engineeringDecisions: [
      {
        title: "An Arabic-First Desktop Experience",
        rationale:
          "The interface is designed around Arabic reading direction, familiar terminology, and the everyday flow of managing students and classes.",
      },
      {
        title: "Keeping Student History Understandable",
        rationale:
          "Group assignments and teaching records are organized so a teacher can follow a student's academic activity over time.",
      },
    ],
  },
  {
    slug: "study-tracker",
    title: "Study Tracker",
    repoName: "study-tracker",
    tagline: "First Vibe Coded Project · Full-stack study planner and lesson progress tracker",
    description:
      "A responsive study workspace for organizing learning materials, lessons, activities, deadlines, and personal study tasks, with synchronized preferences and browser push reminders.",
    category: "Web Applications",
    githubUrl: "https://github.com/Sief-Ali/study-tracker",
    featured: true,
    pinned: false,
    order: 3,
    status: "In Active Development",
    tags: ["Vibe Code", "Monorepo"],
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Mongoose",
      "pnpm Workspaces",
      "Vercel",
      "Web Push",
    ],
    highlights: [
      "Monorepo architecture with separate React frontend and Express API workspaces managed by pnpm",
      "Study hierarchy for materials, units, lessons, and activities, with ownership and parent-child consistency checks",
      "Study tasks with deadlines, priorities, and optional links to learning resources",
      "Reusable lesson structures, saved templates, and synchronized account preferences",
      "Browser push notifications for upcoming lessons and task deadlines",
      "Access and refresh JWT authentication with hashed refresh-session records",
    ],
    backend: {
      runtime: "Node.js",
      framework: "Express 5",
      database: "MongoDB with Mongoose",
      protocols: ["REST", "JWT", "Web Push"],
    },
    detailedOverview:
      "Study Tracker is a full-stack study planning workspace organized as a pnpm monorepo. The repository separates the React and TypeScript frontend under apps/web from the Express API under apps/api, while sharing root-level scripts and workspace configuration. The application helps users organize materials into units, lessons, and activities, track progress, manage deadlines and study tasks, and receive browser push reminders. The API uses MongoDB through Mongoose, validates input with Zod, hashes passwords with bcrypt, and supports short-lived access tokens with rotating refresh sessions.",
    engineeringDecisions: [
      {
        title: "Workspace-Based Monorepo",
        rationale:
          "The frontend and API remain independently structured applications while sharing one repository, lockfile, dependency installation, and root-level development commands through pnpm workspaces.",
      },
      {
        title: "Separate Frontend and API Responsibilities",
        rationale:
          "The React client communicates with an Express API rather than accessing persistence directly. The API separates routes, controllers, services, repositories, and models.",
      },
      {
        title: "Refresh-Session Rotation",
        rationale:
          "Short-lived access tokens are paired with refresh sessions stored as hashes, allowing refresh credentials to be rotated without persisting raw tokens.",
      },
    ],
  },
  {
    slug: "bookstore-api",
    title: "Bookstore Backend API",
    repoName: "bookstore-backend",
    tagline: "TypeScript REST API for managing books, authors, and user accounts",
    description:
      "An Express and MongoDB backend with JWT-based authentication, HTTP-only cookie sessions, API-key protection, and CRUD endpoints for a bookstore domain.",
    category: "Backend & Systems",
    githubUrl: "https://github.com/Sief-Ali/bookstore-backend",
    featured: true,
    pinned: true,
    order: 4,
    status: "Completed",
    technologies: [
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "bcrypt",
      "Joi",
      "Swagger / OpenAPI",
    ],
    highlights: [
      "REST endpoints for books and authors, including create, read, update, and delete operations",
      "JWT authentication with an HTTP-only cookie and support for the x-auth-token header",
      "API-key middleware protecting every API request through the x-api-key header",
      "Password hashing with bcryptjs and request validation with Joi",
      "MongoDB data models with populated author details in book responses",
      "Swagger UI API reference served from /v1/api-docs",
    ],
    backend: {
      runtime: "Node.js with TypeScript",
      framework: "Express 4",
      database: "MongoDB with Mongoose",
      protocols: ["REST", "JWT", "HTTP-only cookies"],
    },
    detailedOverview:
      "Bookstore Backend API is a TypeScript and Express service for a bookstore domain. It connects to MongoDB through Mongoose and exposes resources for books, authors, and users. Requests pass through an API-key check; protected resource routes additionally require a valid JWT supplied by the token cookie or the x-auth-token header. Registration and login hash passwords with bcryptjs and issue JWTs. The project includes request validation and a Swagger UI reference.",
    engineeringDecisions: [
      {
        title: "Layered Request Protection",
        rationale:
          "A shared API-key middleware is applied before route handling, while JWT authentication is applied to the protected resource routers. This separates application-level access from user identity.",
      },
      {
        title: "Cookie and Header Token Support",
        rationale:
          "The authentication middleware accepts a JWT from an HTTP-only token cookie or the x-auth-token request header, allowing browser and non-browser clients to authenticate.",
      },
      {
        title: "Relational References in MongoDB",
        rationale:
          "Books store an author reference and populate selected author fields in book responses, keeping author records reusable instead of duplicating their details in every book.",
      },
    ],
  },
  {
    slug: "bookstore",
    title: "Bookstore — Frontend",
    repoName: "bookstore",
    tagline: "Next.js storefront for discovering books and authors, with authenticated user and admin workflows",
    description:
      "A responsive bookstore frontend connected to a separate REST API, covering catalog discovery, book and author details, account management, and administrative operations.",
    category: "Web Applications",
    githubUrl: "https://github.com/Sief-Ali/bookstore",
    featured: true,
    pinned: true,
    order: 5,
    status: "In Active Development",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Axios",
      "pnpm",
    ],
    highlights: [
      "Home page featuring selected books and authors",
      "Paginated book and author discovery with debounced search",
      "Dedicated book and author detail pages, including author book lists",
      "Registration and login with a browser-stored session synchronized across tabs",
      "Profile management for the authenticated user",
      "Admin dashboard for book and author CRUD, user management, and role changes",
      "Server-side API proxy that keeps the API key out of browser requests and forwards the user's authentication token",
    ],
    detailedOverview:
      "Bookstore Frontend is a Next.js application that provides the browser interface for a separate bookstore REST API. Visitors can explore featured books and authors, search and paginate through the catalog, and open dedicated detail pages. Registered users can manage their profiles, while authorized administrators can manage books, authors, and user accounts. The frontend routes API traffic through a server-side proxy: it attaches the API key on the server and forwards the signed-in user's token as the x-auth-token header, keeping the API key out of client-side code.",
    engineeringDecisions: [
      {
        title: "Server-Side API Key Isolation",
        rationale:
          "Browser requests target the app's /backend-api proxy. The server adds the x-api-key header before forwarding requests to the backend, so the API key does not need to be exposed to the browser.",
      },
      {
        title: "Separate Frontend and Backend Responsibilities",
        rationale:
          "The Next.js application owns presentation, navigation, and client-side data workflows, while the separate REST API owns persistence and domain operations.",
      },
      {
        title: "Session-Aware Data Loading",
        rationale:
          "Catalog hooks cache list and detail responses by query and session, while authentication state is synchronized across browser tabs.",
      },
    ],
  },
  {
    slug: "taskwarrior-web",
    title: "Taskwarrior Web",
    repoName: "taskwarrior-web",
    tagline: "Next.js client for Taskwarrior through a dedicated REST API",
    description:
      "A responsive Next.js and TypeScript interface that reads and manages Taskwarrior tasks through the separate taskwarrior-api service.",
    category: "Web Applications",
    githubUrl: "https://github.com/Sief-Ali/taskwarrior-web",
    featured: true,
    pinned: true,
    order: 6,
    status: "Completed",
    technologies: ["TypeScript", "Next.js", "React", "Tailwind CSS", "REST API", "Taskwarrior"],
    highlights: [
      "Task list and box layouts, task creation and editing, tag and priority controls, and responsive styling",
      "Uses the configured taskwarrior-api service for task reads and mutations",
      "Refreshes task data through the API after successful task operations",
    ],
    detailedOverview:
      "Taskwarrior Web is a browser-based client for Taskwarrior. It communicates with the Taskwarrior API over HTTP; the API runs separately and delegates task operations to the Taskwarrior CLI on its host machine. The client supports task browsing and lifecycle actions, then refreshes its data through the API.",
    engineeringDecisions: [
      {
        title: "Clean Decoupling from the CLI",
        rationale:
          "The frontend communicates strictly with a dedicated REST API service rather than executing system commands directly in browser contexts.",
      },
    ],
  },
  {
    slug: "taskwarrior-api",
    title: "Taskwarrior API",
    repoName: "taskwarrior-api",
    tagline: "Express & TypeScript REST API service for Taskwarrior task management",
    description:
      "A lightweight, typed backend HTTP service providing structured RESTful endpoints over local Taskwarrior data for web clients and automation workflows.",
    category: "Backend & Systems",
    githubUrl: "https://github.com/Sief-Ali/taskwarrior-api",
    featured: false,
    pinned: false,
    order: 7,
    status: "In Active Development",
    technologies: ["TypeScript", "Node.js", "Express", "REST API", "Taskwarrior"],
    highlights: [
      "RESTful CRUD routes for task retrieval, filtering, creation, and status transitions",
      "Typed request validation ensuring safe task parameter inputs",
      "Designed as a backend service for Taskwarrior Web",
    ],
    detailedOverview:
      "Taskwarrior API wraps the local task data and CLI operations into standardized JSON endpoints, allowing any HTTP client to interface with Taskwarrior.",
    engineeringDecisions: [
      {
        title: "Typed Route Architecture",
        rationale:
          "Ensures all filter parameters, project tags, and due dates adhere to strict TypeScript definitions before touching the adapter layer.",
      },
    ],
  },
  {
    slug: "taskwarrior-adapter",
    title: "Taskwarrior Adapter (npm package)",
    repoName: "taskwarrior-adapter",
    tagline: "Typed Node.js adapter for Taskwarrior CLI — published on npm",
    description:
      "A typed Node.js library for reading and modifying Taskwarrior tasks through its command-line interface, using machine-readable output and argument-array process execution.",
    category: "Backend & Systems",
    githubUrl: "https://github.com/Sief-Ali/taskwarrior-adapter",
    npmUrl: "https://www.npmjs.com/package/taskwarrior-adapter",
    featured: true,
    pinned: false,
    order: 8,
    status: "In Active Development",
    technologies: ["TypeScript", "Node.js", "npm Package", "Child Process", "Taskwarrior CLI"],
    highlights: [
      "Published on npm as `taskwarrior-adapter`, a typed Node.js library for the Taskwarrior CLI",
      "Invokes the Taskwarrior executable with argument arrays rather than shell command strings",
      "Provides typed interfaces for supported task data, filters, and operations",
    ],
    detailedOverview:
      "`taskwarrior-adapter` is a published npm library that exposes Taskwarrior CLI operations through a typed asynchronous Node.js API.",
    engineeringDecisions: [
      {
        title: "Standalone Open Source Packaging",
        rationale:
          "Published independently on npm so Node.js applications, scripts, and backend services can reuse the same typed Taskwarrior integration.",
      },
    ],
  },
  {
    slug: "metro-express",
    title: "MetroExpress — Ticket Machine",
    repoName: "metro-express",
    tagline: "Finite State Machine railway ticketing firmware for ATmega32 with analog quantity selection",
    description:
      "A modular embedded ticket machine simulation running on an ATmega32 microcontroller in SimulIDE, implementing an event-driven Finite State Machine (FSM), ADC ticket selection, and external interrupt safety handling.",
    category: "Embedded Systems & Robotics",
    githubUrl: "https://github.com/Sief-Ali/metro-express",
    featured: true,
    pinned: true,
    order: 9,
    status: "Completed",
    technologies: [
      "Embedded C",
      "ATmega32",
      "SimulIDE",
      "FSM",
      "ADC",
      "Timers & Interrupts",
      "CMake",
      "UART",
    ],
    highlights: [
      "Finite State Machine coordinating the ticket machine interaction flow",
      "ADC-based ticket quantity selection using a potentiometer",
      "Hardware timer-based inactivity timeout",
      "External interrupt handling for emergency cancellation",
      "UART maintenance and event logging at 9600 baud",
    ],
    hardware: {
      mcu: "ATmega32",
      peripherals: [
        "ADC (Channel 0 for potentiometer ticket count selection)",
        "Timer0 (Periodic tick for inactivity timeout countdown)",
        "INT0 (External falling-edge interrupt for emergency cancel button)",
        "USART (Maintenance and audit trail logging at 9600 baud)",
        "PORTC/PORTD (LED indicators for destination line and dispensing status)",
      ],
      simulation: "SimulIDE circuit with push buttons, LED status array, potentiometer, and serial monitor",
      architectureType: "Layered Architecture (App, Controller, Passenger, Logger, HAL, MCAL)",
    },
    circuitImage: "/images/projects/metro-express-circuit.png",
    detailedOverview:
      "MetroExpress is an ATmega32 ticket-machine simulation developed for DECI Level 5 and run in SimulIDE. Its firmware is organized into application, controller, passenger-interface, and logger modules, with an FSM coordinating the interaction flow. It uses an ADC input for ticket quantity selection, external interrupt handling for emergency cancellation, a hardware timer for inactivity timeout, and UART for maintenance logging.",
    engineeringDecisions: [
      {
        title: "Deterministic Finite State Machine (FSM)",
        rationale:
          "To avoid race conditions or invalid transitions, all user inputs are evaluated through an explicit transition matrix.",
      },
      {
        title: "Hardware Interrupt for Emergency Actions",
        rationale:
          "The cancel operation is wired to the ATmega32 INT0 pin, halting transaction processing immediately regardless of current operations.",
      },
    ],
  },
  {
    slug: "sensor-robot",
    title: "Sensor Robot",
    repoName: "sensor-robot",
    tagline: "ESP32 robot with ultrasonic distance measurement, stepper movement, and tilt detection (MicroPython)",
    description:
      "An ESP32 robot programmed in MicroPython. It measures distance with an ultrasonic sensor, drives two stepper motors, detects tilt with an accelerometer, and displays status on an OLED.",
    category: "Embedded Systems & Robotics",
    githubUrl: "https://github.com/Sief-Ali/sensor-robot",
    featured: true,
    pinned: false,
    order: 10,
    status: "Completed",
    technologies: [
      "MicroPython",
      "ESP32",
      "Robotics",
      "I2C",
      "Sensors & Actuators",
      "Stepper Motors",
    ],
    highlights: [
      "Measures distance with an HC-SR04 ultrasonic sensor and displays the reading with the calculated motor steps",
      "Drives two stepper motors through A4988 drivers to move the robot according to the measured distance",
      "Detects tilt using the MPU6050 accelerometer and stops movement when the configured threshold is crossed",
      "Displays distance, calculated steps, and movement status on an SSD1306 OLED screen",
      "Uses a buzzer and LED to signal startup, tilt detection, and successful movement",
    ],
    hardware: {
      mcu: "ESP32 Dev Module",
      peripherals: [
        "HC-SR04 ultrasonic distance sensor",
        "MPU6050 accelerometer over I2C",
        "SSD1306 (128x64 OLED graphic display over I2C)",
        "A4988 stepper motor drivers and two stepper motors",
      ],
      architectureType: "Modular MicroPython program with separate sensor, motor, display, and buzzer modules",
    },
    detailedOverview:
      "Sensor Robot is an ESP32 project programmed in MicroPython. After the start button is pressed, it measures distance with an ultrasonic sensor, displays the distance and calculated motor steps, and drives the two stepper motors. The MPU6050 monitors tilt while the robot is moving; when the configured threshold is crossed, movement stops and the robot signals the condition with its LED, buzzer, and OLED display.",
    engineeringDecisions: [
      {
        title: "Separating Hardware Functions into Modules",
        rationale:
          "The project separates the main control logic from modules for ultrasonic distance measurement, stepper motor control, OLED output, buzzer signals, and MPU6050 readings.",
      },
      {
        title: "Tilt Detection During Movement",
        rationale:
          "The MPU6050 reading is checked while the robot is moving. A tilt condition stops the motors and triggers visual and audible feedback.",
      },
    ],
  },
];
