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
          "Register writes to ADMUX, ADCSRA, and TCCR1A are encapsulated inside MCAL drivers. High-level tracking logic operates purely on abstract sensor lux readings and degree angles, allowing the firmware to be ported or simulated without changing business logic.",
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
    title: "Madarek — مدارِك",
    repoName: "student-managment",
    tagline: "Client-approved Arabic prototype for student, class, attendance, and exam workflows",
    description:
      "A React and TypeScript prototype for teachers and tutoring centers, with an RTL Arabic interface for managing students, groups, classes, attendance, and exam records. Data currently uses in-memory mock repositories; persistence and live messaging are not implemented.",
    category: "Product Engineering",
    githubUrl: "https://github.com/Sief-Ali/student-managment",
    featured: true,
    pinned: false,
    order: 2,
    status: "In Active Development",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tauri",
      "Tailwind CSS",
      "RTL Arabic Typography",
    ],
    highlights: [
      "Native Right-to-Left (RTL) Arabic user interface tailored for educators and centers",
      "Student profiles with contact details and group-placement history",
      "Educational center, grade stage, and group management with historical placement retention",
      "Class session recording with fast attendance logging (Present, Absent, Excused)",
      "Exam creation and student score-entry workflows backed by mock repositories",
      "Demo notification preparation with recipient review and message previews; no messages are sent",
    ],
    image: "/madarek/1.png",
    detailedOverview:
      "Madarek (مدارِك) is a client-approved prototype for managing students, educational centers, groups, classes, attendance, and exam scores through an RTL-first Arabic interface. The current frontend uses in-memory mock repositories, so records are not yet backed by persistent storage. Its notification flow prepares recipient lists and message previews for review; it does not send WhatsApp or other messages.",
    engineeringDecisions: [
      {
        title: "RTL-First Arabic Design System",
        rationale:
          "Designed from the ground up for Arabic typography, natural reading eye-flow, aligned form inputs, and culturally intuitive icons.",
      },
      {
        title: "Preserving Historical Group Assignments",
        rationale:
          "When a group finishes or a student transfers, past attendance records and exam marks remain intact without breaking past logs.",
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
    order: 3,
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
    order: 4,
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
    order: 5,
    status: "Published · Early Development",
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
    order: 6,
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
    pinned: true,
    order: 7,
    status: "Completed",
    technologies: [
      "MicroPython",
      "ESP32",
      "Robotics",
      "I2C / SPI",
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
