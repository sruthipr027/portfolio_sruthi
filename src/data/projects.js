// Project Screenshots imported from src/assests/projects
import emsImg from '../assests/projects/ems.png';
import ems1Img from '../assests/projects/ems1.png';
import ems2Img from '../assests/projects/ems2.png';

import remoteImg from '../assests/projects/remote.png';
import remote1Img from '../assests/projects/remote1.png';
import remote2Img from '../assests/projects/remote2.png';

import telanganaImg from '../assests/projects/telangana.jpeg';
import telangana1Img from '../assests/projects/telangana1.jpeg';
import telangana2Img from '../assests/projects/telangana2.jpeg';

import bbImg from '../assests/projects/bb.png';
import bb1Img from '../assests/projects/bb1.png';
import bb2Img from '../assests/projects/bb2.png';

import goodfootImg from '../assests/projects/goodfoot.png';
import goodfoot1Img from '../assests/projects/goodfoot1.png';
import goodfoot2Img from '../assests/projects/goodfoot2.png';

import invImg from '../assests/projects/inv.png';
import inv1Img from '../assests/projects/inv1.png';
import inv2Img from '../assests/projects/inv2.png';

import kspcbImg from '../assests/projects/kspcb.png';
import kspcb1Img from '../assests/projects/kspcb1.png';
import kspcb2Img from '../assests/projects/kspcb2.png';

import pothImg from '../assests/projects/poth.png';
import poth1Img from '../assests/projects/poth1.png';

import treeImg from '../assests/projects/tree.png';

import qtImg from '../assests/projects/qt.png';
import qt1Img from '../assests/projects/qt1.png';

import sdgImg from '../assests/projects/sdg.png';
import sdg1Img from '../assests/projects/sdg1.png';
import sdg2Img from '../assests/projects/sdg2.png';

export const PROJECTS = [
  {
    id: "ems-monitoring",
    name: "EMS Real-Time Monitoring",
    category: "Industrial IoT",
    tagline: "High-throughput telemetry ingestion & environmental compliance engine",
    image: emsImg,
    images: [emsImg, ems1Img, ems2Img],
    isFlagship: true,
    techStack: ["React", "Node.js", "Express", "MongoDB", "MQTT", "WebSockets", "Chart.js", "AWS S3", "Nodemailer"],
    problem: "Industrial clients required real-time tracking of stack emissions and environmental metrics with instant exceedance alerts and regulatory compliance reporting.",
    system: "Edge sensors publish telemetry over MQTT to a Node.js gateway. The processing pipeline calculates emission trends, persists history in MongoDB, caches active states, and streams real-time updates via WebSockets to a React control dashboard.",
    impact: "Eliminated manual compliance checks, reduced alert latency to sub-second levels, and automated daily/monthly regulatory PDF export generation.",
    dataFlow: [
      { step: "01", node: "SENSORS", label: "Industrial IoT Probes", tech: "Hardware Telemetry", detail: "Collects stack emission levels (CO2, SO2, NOx, particulate matter) at 100ms intervals." },
      { step: "02", node: "MQTT", label: "MQTT Broker", tech: "EMQX / Mosquitto", detail: "Handles lightweight, resilient messaging over unreliable cellular/industrial networks." },
      { step: "03", node: "NODE GATEWAY", label: "Node.js Ingestion", tech: "Node.js Stream Processing", detail: "Validates incoming data frames, schema normalization, and rate-limiting." },
      { step: "04", node: "PROCESSING", label: "Rules Engine", tech: "Express / Node Services", detail: "Evaluates threshold exceedances, computes rolling averages, and formats alerts." },
      { step: "05", node: "MONGODB", label: "Timeseries DB", tech: "MongoDB Timeseries", detail: "Persists historical telemetry logs and automated daily/monthly aggregations." },
      { step: "06", node: "WEBSOCKET", label: "Real-time Relay", tech: "Socket.io Gateway", detail: "Pushes live stream updates to connected dashboard clients with zero polling." },
      { step: "07", node: "REACT DASHBOARD", label: "Command UI", tech: "React + Chart.js", detail: "Displays live telemetry charts, operational gauges, and historical trend views." },
      { step: "08", node: "ALERTS", label: "Notification Hub", tech: "Nodemailer / AWS SNS", detail: "Dispatches instant email & SMS alerts to plant engineers upon exceedance events." }
    ]
  },
  {
    id: "remote-ops-control",
    name: "Remote Operations Control",
    category: "Industrial IoT",
    tagline: "Bi-directional industrial control dashboard for pumps & heavy machinery",
    image: remoteImg,
    images: [remoteImg, remote1Img, remote2Img],
    isFlagship: false,
    techStack: ["React", "Node.js", "WebSockets", "Canvas API", "REST APIs"],
    problem: "Operators needed a remote UI to command industrial pumps and valves safely with zero latency lag and immediate visual status feedback.",
    system: "Full-duplex WebSocket connection between web dashboard and industrial controller gateway, backed by HTML5 Canvas for real-time fluid flow animations.",
    impact: "Provided remote emergency shutdown capability, automated trip alerts, and continuous operational status monitoring.",
    dataFlow: [
      { step: "01", node: "OPERATOR", label: "Dashboard Command", tech: "React Canvas UI", detail: "Operator initiates pump toggle or emergency stop." },
      { step: "02", node: "WEBSOCKET", label: "Bi-directional Channel", tech: "WebSockets", detail: "Delivers command payload with sub-50ms round-trip latency." },
      { step: "03", node: "PLC GATEWAY", label: "Hardware Relay", tech: "Node.js Controller", detail: "Executes hardware switch and verifies current state." },
      { step: "04", node: "STATE FEEDBACK", label: "Telemetry Telemetry", tech: "Canvas Visualizer", detail: "Renders real-time fluid speed and valve orientation." }
    ]
  },
  {
    id: "telangana-pollution-ai",
    name: "Telangana Pollution AI Monitor",
    category: "AI & Vision",
    tagline: "Computer vision emissions audit & automated legal notice generator",
    image: telanganaImg,
    images: [telanganaImg, telangana1Img, telangana2Img],
    isFlagship: false,
    techStack: ["React", "Node.js", "Gemini API", "OpenCV", "Python", "REST APIs"],
    problem: "Government inspectors needed an automated way to detect industrial smoke violations from surveillance footage and draft regulatory notices.",
    system: "Video feeds analyzed by computer vision models for smoke opacity. Gemini AI generates formal legal notices and calculates penalty compensation metrics automatically.",
    impact: "Accelerated regulatory response time from days to minutes while maintaining standardized audit documentation.",
    dataFlow: [
      { step: "01", node: "CAM FEEDS", label: "CCTV / Camera Inputs", tech: "RTSP Video Streams", detail: "Capture continuous industrial stack imagery." },
      { step: "02", node: "OPENCV", label: "Smoke Detection", tech: "OpenCV / Python", detail: "Identifies plume density and smoke classification." },
      { step: "03", node: "GEMINI AI", label: "Audit Generator", tech: "Gemini API", detail: "Generates regulatory violation notices and penalty calculations." },
      { step: "04", node: "GOVT PORTAL", label: "Inspection Board", tech: "React Command UI", detail: "Displays flag alerts for government official sign-off." }
    ]
  },
  {
    id: "bigbasket-ops-hub",
    name: "BigBasket Operations Hub",
    category: "Full Stack",
    tagline: "Fulfillment center rain sensor network & device lifecycle management",
    image: bbImg,
    images: [bbImg, bb1Img, bb2Img],
    isFlagship: false,
    techStack: ["React", "Node.js", "Tailwind CSS", "QR Integration", "OTA Firmware Updates"],
    problem: "Managing hundreds of IoT rain sensors and logistics equipment across fulfillment hubs required a unified operational hub.",
    system: "Centralized device management hub for tracking rain sensor health, generating QR code profiles, pushing OTA firmware updates, and remote hardware configuration.",
    impact: "Streamlined field logistics maintenance, enabled instant device onboarding, and reduced downtime during extreme weather events.",
    dataFlow: [
      { step: "01", node: "RAIN SENSORS", label: "Field Hardware", tech: "Embedded Microcontrollers", detail: "Transmit weather and device telemetry." },
      { step: "02", node: "QR / OTA", label: "Device Manager", tech: "Node.js OTA Hub", detail: "Manages firmware distribution and QR profile pairing." },
      { step: "03", node: "OPERATIONS UI", label: "Hub Dashboard", tech: "React + Tailwind", detail: "Displays real-time sensor status across logistics nodes." }
    ]
  },
  {
    id: "goodfoot-carbon",
    name: "Goodfoot Carbon Dashboard",
    category: "Full Stack",
    tagline: "Consumer carbon footprint analytics & activity tracking platform",
    image: goodfootImg,
    images: [goodfootImg, goodfoot1Img, goodfoot2Img],
    isFlagship: false,
    techStack: ["React", "Redux", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    problem: "Users needed clear visualization of daily lifestyle activities and their direct carbon emission impact to encourage sustainable habits.",
    system: "MERN stack analytics platform parsing daily user activity data, running carbon reduction algorithms, and outputting personalized behavioral insights.",
    impact: "Delivered real-time user insights, emissions reduction tracking, and dynamic eco-recommendations.",
    dataFlow: [
      { step: "01", node: "USER ACTIVITY", label: "Activity Tracker", tech: "React Mobile/Web", detail: "Captures daily commute, energy, and consumption data." },
      { step: "02", node: "CARBON ENGINE", label: "Emissions Calculator", tech: "Node.js / MongoDB", detail: "Calculates carbon equivalent footprint in real time." },
      { step: "03", node: "INSIGHTS", label: "Analytics Dashboard", tech: "Redux + Recharts", detail: "Visualizes trends and carbon savings targets." }
    ]
  },
  {
    id: "inventory-management",
    name: "Inventory Management Suite",
    category: "Full Stack",
    tagline: "Enterprise multi-warehouse inventory & purchase order engine",
    image: invImg,
    images: [invImg, inv1Img, inv2Img],
    isFlagship: false,
    techStack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Nodemailer"],
    problem: "Multi-location businesses suffered stockouts and manual purchase order tracking friction.",
    system: "Enterprise software suite tracking stock movements, managing multi-warehouse balances, and triggering automated low-stock reorder workflows.",
    impact: "Prevented overselling, automated purchase order creation, and simplified stock audit reconciliation.",
    dataFlow: [
      { step: "01", node: "STOCK MOVEMENT", label: "Inventory Tracker", tech: "React Form Engine", detail: "Logs barcode scans, shipments, and returns." },
      { step: "02", node: "DB SYNC", label: "Transaction Core", tech: "Node.js / Express / MongoDB", detail: "Atomically updates warehouse balances." },
      { step: "03", node: "REORDER", label: "Automated PO Engine", tech: "Nodemailer Service", detail: "Dispatches purchase orders when thresholds drop." }
    ]
  },
  {
    id: "kspcb-monitoring-portal",
    name: "KSPCB Monitoring Portal",
    category: "Government Tech",
    tagline: "State pollution board environmental data aggregator & violation alerts",
    image: kspcbImg,
    images: [kspcbImg, kspcb1Img, kspcb2Img],
    isFlagship: false,
    techStack: ["Node.js", "Express", "MongoDB", "Real-Time Data Integration", "Alert Systems"],
    problem: "State environmental officers needed a centralized government portal to aggregate industrial IoT sensors and monitor statewide compliance.",
    system: "State Data Center deployed backend architecture ingesting streams from hundreds of industrial facilities, identifying exceedance violations, and triggering authority notifications.",
    impact: "Provided automated statewide violation reporting deployed on official government infrastructure.",
    dataFlow: [
      { step: "01", node: "STATE IoT", label: "Facility Sensors", tech: "IoT Gateway API", detail: "Continuous telemetry stream from industrial plants." },
      { step: "02", node: "AGGREGATOR", label: "State Core Server", tech: "Node.js / Express", detail: "Aggregates multi-district telemetry data." },
      { step: "03", node: "ALERT SYSTEM", label: "Violation Engine", tech: "MongoDB + SMS/Email", detail: "Notifies regional officers upon regulatory breach." }
    ]
  },
  {
    id: "pothole-detection-ai",
    name: "Pothole Detection AI System",
    category: "AI & Vision",
    tagline: "Automated road damage classifier & mapping pipeline using YOLOv8",
    image: pothImg,
    images: [pothImg, poth1Img],
    isFlagship: false,
    techStack: ["Python", "YOLOv8", "OpenCV", "React", "REST API"],
    problem: "Manual road inspection is slow, unsafe, and inconsistent across municipal networks.",
    system: "YOLOv8 deep learning model trained on road damage datasets. Processes dashcam frames via OpenCV, flags damage severity, and exposes REST endpoints for web GIS integration.",
    impact: "Enabled automated road condition mapping and rapid repair prioritization for civil infrastructure.",
    dataFlow: [
      { step: "01", node: "DASHCAM IMAGES", label: "Road Footage", tech: "Frame Extraction", detail: "Captures high-speed roadway imagery." },
      { step: "02", node: "YOLOV8 INFERENCE", label: "AI Detector", tech: "PyTorch / YOLOv8", detail: "Detects potholes, severity, and bounding boxes." },
      { step: "03", node: "REST API", label: "Analysis Gateway", tech: "Python Flask/FastAPI", detail: "Exposes detection JSON metrics to web map." }
    ]
  },
  {
    id: "tree-height-calculator",
    name: "Tree Height Calculator",
    category: "AI & Vision",
    tagline: "Computer vision geometry engine for forestry & canopy measurement",
    image: treeImg,
    images: [treeImg],
    isFlagship: false,
    techStack: ["React", "Node.js", "Tailwind CSS", "OpenCV / Image Processing"],
    problem: "Field foresters required a non-invasive tool to estimate tree heights accurately without expensive lidar hardware.",
    system: "Image processing web app utilizing reference object scaling and trigonometric pixel analysis to calculate vertical height from single photos.",
    impact: "Simplified field forestry surveys and accelerated environmental canopy data collection.",
    dataFlow: [
      { step: "01", node: "FIELD PHOTO", label: "Camera Capture", tech: "React File Stream", detail: "Uploads image with known ground reference marker." },
      { step: "02", node: "PIXEL MATH", label: "Geometry Engine", tech: "Node.js / Canvas", detail: "Calculates angular elevation and pixel height ratios." },
      { step: "03", node: "OUTPUT", label: "Height Estimate", tech: "React UI", detail: "Renders height metrics and canopy elevation bounds." }
    ]
  },
  {
    id: "water-flow-qml",
    name: "Water Flow QML Dashboard",
    category: "Systems & Desktop",
    tagline: "High-performance Qt/C++ desktop UI for public water distribution",
    image: qtImg,
    images: [qtImg, qt1Img],
    isFlagship: false,
    techStack: ["C++", "Qt Framework", "QML", "Hardware Abstraction"],
    problem: "A publicly listed water utility needed a low-latency desktop interface to visualize high-volume fluid distribution pipeline metrics.",
    system: "Cross-platform Qt/C++ desktop application with hardware abstraction layer connecting directly to PLC telemetry and custom QML graphics elements.",
    impact: "Delivered 60fps hardware-accelerated dashboard rendering for mission-critical municipal water operations.",
    dataFlow: [
      { step: "01", node: "PLC TELEMETRY", label: "Flow Meters", tech: "C++ Socket Bridge", detail: "Reads raw binary registers from pipeline sensors." },
      { step: "02", node: "QT CORE", label: "Hardware Abstraction", tech: "C++ / Qt Signal-Slots", detail: "Processes flow rates, pressure heads, and backflow." },
      { step: "03", node: "QML UI", label: "60fps Dashboard", tech: "QML / OpenGL", detail: "Renders fluid vector graphics and pressure gauges." }
    ]
  },
  {
    id: "svg-solutions",
    name: "SVG Solutions Website",
    category: "Web Dev",
    tagline: "Vector graphics engine showcase & responsive corporate portal",
    image: sdgImg,
    images: [sdgImg, sdg1Img, sdg2Img],
    isFlagship: false,
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
    problem: "Corporate branding needed a fast, interactive digital footprint highlighting custom vector graphic capabilities.",
    system: "Modern React web application leveraging optimized SVG rendering paths and fluid scroll-triggered animations.",
    impact: "Delivered sub-second page loads, seamless cross-device rendering, and interactive visual demo components.",
    dataFlow: [
      { step: "01", node: "UI RENDERING", label: "Vector Pipeline", tech: "React + Framer Motion", detail: "Renders interactive dynamic SVG paths." },
      { step: "02", node: "OPTIMIZATION", label: "Asset Delivery", tech: "Vite Bundle", detail: "Ensures minimal DOM weight and fast interaction." }
    ]
  }
];

export const CATEGORIES = [
  "All",
  "Industrial IoT",
  "AI & Vision",
  "Full Stack",
  "Government Tech",
  "Systems & Desktop",
  "Web Dev"
];
