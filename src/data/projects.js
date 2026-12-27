export const projectCategories = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend / API" },
  { id: "iot", label: "IoT & Real-time" },
  { id: "fullstack", label: "Full-Stack Web" },
];

export const projects = [
  {
    slug: "senzer",
    index: "01",
    title: "SenZer",
    subtitle: "IoT-Based Illegal Parking Detection System",
    category: "iot",
    type: "IoT & Real-time Systems",
    locationContext: "Tondo, Manila",
    dataFlow: [
      {
        step: "01",
        title: "Magnetometer Sensors",
        detail: "Stream parking occupancy state events from hardware units.",
      },
      {
        step: "02",
        title: "Backend Ingestion",
        detail: "Receives and normalizes real-time IoT sensor payloads.",
      },
      {
        step: "03",
        title: "Mapping & Alerts",
        detail: "Updates geospatial map markers and sends push notifications.",
      },
    ],
    summary:
      "Real-time sensor data pipeline using magnetometer hardware to stream parking state events, paired with geospatial violation tracking and enforcement alerts for Tondo, Manila.",
    highlights: [
      "Backend data ingestion layer handling incoming IoT sensor payloads from magnetometer hardware.",
      "Geospatial mapping integration for live illegal parking visibility.",
      "Push notification flow delivering real-time enforcement alerts to mobile clients.",
    ],
    caseStudy: {
      overview:
        "SenZer is an IoT-based illegal parking detection system built for Tondo, Manila. It connects magnetometer hardware sensors with a backend ingestion pipeline, live geospatial mapping, and mobile push notifications to help track and respond to parking violations.",
      problem:
        "Monitoring illegal parking manually does not scale well across busy streets. The system needed a way to capture real-time parking state changes from physical sensors, surface their locations on a map, and alert enforcement personnel promptly.",
      implementation: [
        "Structured a real-time sensor data pipeline receiving parking state events from magnetometer hardware.",
        "Built a backend data ingestion layer designed to process incoming IoT payloads consistently.",
        "Integrated a geospatial mapping service to visualize live violation locations.",
        "Connected a push notification engine to deliver timely enforcement alerts to mobile users.",
      ],
      contributions: [
        "Architected the real-time sensor data pipeline from magnetometer hardware events.",
        "Built the backend ingestion layer handling incoming IoT payloads.",
        "Connected geospatial tracking and push notification delivery workflows.",
      ],
      learnings: [
        "Designing backend ingestion paths around continuous hardware events requires predictable payload handling.",
        "Coordinating sensor data, mapping APIs, and push notifications highlights the value of clear separation between ingestion and client delivery.",
      ],
      apiExample: {
        title: "Illustrative Sensor Event Payload",
        note: "Conceptual example showing the kind of telemetry structure an IoT ingestion endpoint normalizes.",
        snippet: `POST /api/v1/sensors/events
{
  "sensorId": "mag-tondo-01",
  "occupied": true,
  "coordinates": { "lat": 14.6167, "lng": 120.9667 },
  "recordedAt": "2024-04-12T08:30:00Z"
}`,
      },
      mediaPlaceholder: {
        title: "System Architecture & Hardware Demo",
        caption: "Space reserved for SenZer hardware setup or live violation map screenshots.",
      },
    },
    tags: [
      { label: "IoT Sensors", variant: "backend" },
      { label: "Real-time Data", variant: "api" },
      { label: "Mapping API", variant: "frontend" },
      { label: "Push Notifications", variant: "frontend" },
      { label: "Mobile", variant: "tool" },
    ],
    repoUrl: "https://github.com/lawrencepinlock/senzers-mobile_app",
  },
  {
    slug: "medicall",
    index: "02",
    title: "MediCall",
    subtitle: "Healthcare Services Web Platform",
    category: "fullstack",
    type: "Full-Stack Web",
    dataFlow: [
      {
        step: "01",
        title: "Patient & Staff UI",
        detail: "Responsive entry point across desktop and mobile viewports.",
      },
      {
        step: "02",
        title: "Dynamic Service Router",
        detail: "Organizes healthcare services across structured routes.",
      },
      {
        step: "03",
        title: "Appointment Flow",
        detail: "Guides users through structured scheduling steps.",
      },
    ],
    summary:
      "Multi-route web platform for a healthcare provider featuring structured appointment booking, dynamic service routing, and responsive navigation across devices.",
    highlights: [
      "Structured appointment booking flow designed for patients and staff.",
      "Dynamic service routing supporting clear content organization.",
      "Responsive layout built for desktop and mobile browsers.",
    ],
    caseStudy: {
      overview:
        "MediCall is a multi-route healthcare services web platform designed to give both patients and staff a clear, accessible way to explore services and schedule appointments across desktop and mobile devices.",
      problem:
        "Healthcare service websites often bury essential appointment actions inside cluttered layouts. MediCall needed a structured navigation model, clear appointment booking flow, and responsive UI that could expand as new services were added.",
      implementation: [
        "Designed a multi-route web structure with dynamic service routing.",
        "Implemented a structured appointment booking flow separating service discovery from scheduling.",
        "Organized pages and assets cleanly to support future content extensions.",
        "Built responsive layouts using HTML, CSS, and JavaScript for seamless device support.",
      ],
      contributions: [
        "Designed and implemented the multi-route platform architecture.",
        "Built the structured appointment booking flow and dynamic service routing.",
        "Ensured responsive usability across desktop and mobile viewports.",
      ],
      learnings: [
        "Structuring routes clearly early in development makes adding new service pages far simpler over time.",
        "Designing for both patients and staff reinforces the importance of straightforward user flows on smaller screens.",
      ],
      mediaPlaceholder: {
        title: "Interface & Appointment Flow Preview",
        caption: "Space reserved for MediCall booking flow and responsive layout screenshots.",
      },
    },
    tags: [
      { label: "REST Routing", variant: "api" },
      { label: "Appointment Flow", variant: "backend" },
      { label: "Responsive UI", variant: "frontend" },
      { label: "HTML/CSS/JS", variant: "tool" },
    ],
    repoUrl: "https://github.com/lawrencepinlock/all-nighters-medicall",
  },
  {
    slug: "lightsnap-api",
    index: "03",
    title: "LightSnap API",
    subtitle: "Virtual Photobooth Event Platform",
    category: "backend",
    type: "Backend API Engineering",
    dataFlow: [
      {
        step: "01",
        title: "Client Requests",
        detail: "Photobooth event actions sent over REST endpoints.",
      },
      {
        step: "02",
        title: "Laravel REST API",
        detail: "Enforces contract validation and structured query handling.",
      },
      {
        step: "03",
        title: "Postman Test Suite",
        detail: "Automated collection runs verify endpoint behavior.",
      },
    ],
    summary:
      "RESTful API backend built with Laravel and PHP, focused on structured query handling, endpoint validation, and automated Postman test collections.",
    highlights: [
      "RESTful API endpoints implemented with Laravel and PHP.",
      "Structured query handling and API contract validation.",
      "Postman test collections used to verify endpoint behavior and prevent regressions.",
    ],
    caseStudy: {
      overview:
        "LightSnap API is the RESTful backend powering a virtual photobooth event platform, built with Laravel and PHP with a strong focus on endpoint reliability, clean query handling, and repeatable API testing.",
      problem:
        "Event-driven platforms rely on consistent API contracts and responsive endpoints. Without structured validation and repeatable testing, backend changes risk introducing subtle regressions for client applications.",
      implementation: [
        "Implemented RESTful API endpoints in Laravel and PHP with clear request/response contracts.",
        "Focused on structured query handling to keep endpoint response latency predictable.",
        "Enforced strict API contract validation across exposed routes.",
        "Built Postman test collections with automated collection runs to verify endpoint behavior before deployment.",
      ],
      contributions: [
        "Engineered the Laravel/PHP REST API backend.",
        "Handled query structuring, endpoint optimization, and API contract validation.",
        "Created and maintained Postman collections for automated endpoint verification.",
      ],
      learnings: [
        "Automated Postman collections catch contract mismatches early and give confidence when refactoring endpoints.",
        "Consistent validation and query structure keep Laravel APIs maintainable as feature requirements grow.",
      ],
      apiExample: {
        title: "Illustrative REST Endpoint Contract",
        note: "Conceptual example illustrating structured JSON responses validated via Postman collections.",
        snippet: `GET /api/v1/events/{eventCode}/sessions
{
  "status": "ok",
  "data": {
    "eventCode": "EVENT-2023",
    "frameTemplate": "classic-strip",
    "active": true
  }
}`,
      },
      mediaPlaceholder: {
        title: "Postman Collection & Endpoint Verification",
        caption: "Space reserved for API test run screenshots or route documentation.",
      },
    },
    tags: [
      { label: "Laravel", variant: "backend" },
      { label: "PHP", variant: "backend" },
      { label: "REST API", variant: "api" },
      { label: "Postman", variant: "tool" },
      { label: "API Testing", variant: "tool" },
    ],
    repoUrl: "https://github.com/lawrencepinlock/LightSnap_API",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}
