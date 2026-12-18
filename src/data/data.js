export const about = {
    name: "Saksham Yadav",
    role: "Student Researcher, Builder, and Founder",
    about: "I'm a student at City Montessori School, Lucknow. I build across robotics, electronics, research, and software: robots for competition, a wearable board, and research projects including AlzGuardian, PSYCON, and RCO₂. I also mentor students and run workshops through the Innovation and Incubation Cell, and I founded HackSpace CMS.",
    email: "globalsaksham@gmail.com",
};

export const seo = {
    title: `${about.name} | ${about.role}`,
    description: "Portfolio of Saksham Yadav, a student researcher, builder, and founder specializing in AI, robotics, cybersecurity, and software products.",
    keywords: "Saksham Yadav, CodeSaksham, student researcher, web developer, Next.js, AI, robotics, cybersecurity, portfolio",
}

export const forms = {
    formspreeUrl: "https://formspree.io/f/<url>", // Placeholder
}

export const skills = [
    { name: "Python", alt: "Python logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
    { name: "C++", alt: "C++ logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
    { name: "JavaScript", alt: "JavaScript logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
    { name: "TypeScript", alt: "TypeScript logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" },
    { name: "React", alt: "React logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
    { name: "Next.js", alt: "Next.js logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "Node.js", alt: "Node.js logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
    { name: "Tailwind CSS", alt: "Tailwind CSS logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "FastAPI", alt: "FastAPI logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg" },
    { name: "Docker", alt: "Docker logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
    { name: "Three.js", alt: "Three.js logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg" },
    { name: "WebGL", alt: "WebGL logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opengl/opengl-original.svg" },
    { name: "Blender", alt: "Blender logo", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg" },
];

export const hardwareSkills = [
    {
        category: "Hardware Design Tools",
        items: ["EasyEDA", "KiCad", "TinkerCad"]
    },
    {
        category: "Microcontrollers",
        items: ["Arduino Uno", "Arduino Nano", "ESP32", "ESP8266"]
    },
    {
        category: "PCB & Electronics",
        items: ["PCB Design", "Schematic Design", "Circuit Design", "Analog Electronics", "Digital Electronics", "Hardware Debugging", "Prototype Development", "PCB Fabrication Preparation", "PCB Assembly & Soldering"]
    },
    {
        category: "Communication Protocols",
        items: ["UART", "I2C", "SPI", "RF Communication", "Bluetooth", "WiFi"]
    },
    {
        category: "Sensors",
        items: ["MQ Gas Sensors", "DHT11", "DHT22", "Ultrasonic Sensors", "IR Sensors", "Temperature Sensors", "Body Temperature Sensors", "GSR Sensors", "Accelerometers", "Heart Rate Sensors", "Microphones", "Ambient Light Sensors"]
    },
    {
        category: "Actuators",
        items: ["Servo Motors", "DC Motors", "Stepper Motors", "Relays", "Quarter-Turn Valve Actuators"]
    },
    {
        category: "Power Electronics",
        items: ["Voltage Regulators", "MOSFET Circuits", "Buck Converters", "Battery Systems", "Power Supply Design"]
    },
    {
        category: "Fabrication & Manufacturing",
        items: ["3D Printing", "3D Printing Workflows", "Cura", "Blender", "Laser Cutting", "CNC Fabrication", "Mechanical Assembly"]
    },
    {
        category: "Robotics",
        items: ["Line Following Robots", "Autonomous Robots", "Obstacle Avoidance Robots", "Object Detection Robots", "Robo Soccer", "Robo War"]
    }
];

export const socials = {
    github: "https://github.com/CodeSakshamY",
    twitter: "https://x.com/CodeSakshamY",
    instagram: "https://www.instagram.com/saksham_30_09",
    linkedin: "https://www.linkedin.com/in/saksham-yadav-090627302/",
};

export const projects = {
    pinProjects: [
        {
            title: "BHACK",
            description: "A 3D web experience built to explore real-time graphics, animation, and immersive web design using a custom Blender-created model. The project focuses on bringing interactive 3D content to the browser through smooth animations, responsive controls, optimized rendering, and modern web technologies.",
            tags: ["Three.js", "WebGL", "Blender", "3D Graphics", "Interactive Experiences"],
            github: "https://github.com/CodeSakshamY/BHACK3D/tree/main",
            demo: "https://bhack-3-d-wl7u.vercel.app/",
        },
        {
            title: "PSYCON",
            description: "PSYCON: An Evidence-Linked Workflow for Measuring Communication in Group Discussions. Submitted 11 November 2026 to Measuring Behavior 2027, General Oral Papers, paper ID 67. Acceptance is not established. The wearable board is a separate EasyEDA design around an ESP32-WROOM-32D.",
            tags: ["Research", "Communication", "Wearables"],
            github: "https://github.com/CodeSakshamY/PSYCON-Diarization_Model",
            link: "https://github.com/CodeSakshamY/Half-life-HackClub",
        },
        {
            title: "AlzGuardian",
            description: "A team research project on estimating Alzheimer's-related risk from non-invasive data. Official title: AlzGuardian: A Multi-Modal Machine Learning Framework for Early Alzheimer's Risk Prediction. With Ananya Sharma, guide Shashwat Mishra. Bronze at INSEF. It is not a clinical diagnosis, and model scores are not listed here.",
            tags: ["Machine Learning", "Healthcare AI"],
            link: "#",
        },
        {
            title: "RCO2",
            description: "A dual-stage vehicle-emission system using chemical filtration and algae to reduce CO₂, SOx, and NOx. Senior Level Winner at the STEAM Innovation League 2025. The listed build uses Arduino, MQ135, DHT22, HX710B, and a pressure-based automation loop.",
            tags: ["Robotics", "Climate Tech", "Hardware"],
            link: "#",
        },
    ],
    otherProjects: [
        {
            title: "AvailX",
            description: "A service marketplace platform that connects customers with service providers through separate user and provider applications.",
            tags: ["Full Stack", "Marketplace"],
            link: "#",
        },
        {
            title: "StreamSync",
            description: "A watch-party platform that lets people watch YouTube videos together in synchronized rooms with real-time chat and shared controls.",
            tags: ["WebSockets", "React"],
            link: "#",
        },
        {
            title: "EasyEDA Hackatime Tracker",
            description: "A tool that tracks time spent on PCB design work, making it easier to monitor and analyze hardware development effort.",
            tags: ["Tools", "Analytics"],
            link: "#",
        },
        {
            title: "HackSpace CMS",
            description: "A student-led technology community focused on AI, robotics, cybersecurity, research, innovation, and hands-on learning.",
            tags: ["Community", "Education"],
            link: "#",
        },
    ],
};

export const experience = [
    {
        title: "President & Founder, HackSpace CMS",
        description: "Started and lead a student community focused on technology, research, innovation, and hands-on learning through projects, workshops, mentorship, and collaboration.",
        date: "Present",
        outcomes: []
    },
    {
        title: "Mentoring, Innovation and Incubation Cell",
        description: "I mentor students and run workshops on how to take an idea apart and turn it into a project. Title, dates, and student counts are not listed yet.",
        date: "Present",
        outcomes: []
    },
    {
        title: "Ambassador, InnovateX / Project GRID",
        description: "Selected in June 2026 as an ambassador for InnovateX, a hardware product-development program by Project GRID with the Central Manufacturing Facility at IIT Delhi.",
        date: "Present",
        outcomes: []
    },
];

export const achievements = [
    {
        title: "All India Rank 1, Xavier AI Vulnerability Challenge",
        description: "October 2026. Xavier University, Cincinnati. The organiser announced first prize for Team Cipher Force, with Arjun Vijay Prakash, from City Montessori School, Kanpur Road, mentor Unnati Saxena. 187 teams from 97 schools."
    },
    {
        title: "Regional and National Double Merit, IOQM",
        description: "IOQM 2026–27 merit certificates from the Mathematics Teachers' Association (India), dated 11 November 2026. Each certificate recognises a place in the top 10% of students who participated, one at the regional level for Uttar Pradesh and one at the national level."
    },
    {
        title: "All India Rank 37, SciAstra IISc Challenge",
        description: "August 2026. Issued by SciAstra. Associated with City Montessori School, Lucknow."
    },
    {
        title: "Bronze Medal, INSEF",
        description: "January 2026, for AlzGuardian, with a special mention for 114 peer likes. The published Regional Fair (Online) 2025–26 results list this as Bronze and do not show qualification for the national fair."
    },
    {
        title: "IIT Madras Data Science and AI course",
        description: "October 2025. Completed an 8-week high-school course with an aggregate score above 90%. This is a course completion, not a prize."
    },
    {
        title: "Top 25, Xavier Cybersecurity Challenge",
        description: "September 2025. Top 25 teams nationally at the Xavier Cybersecurity Challenge, Xavier University, Cincinnati."
    },
    {
        title: "All India Rank 14, World Robot Olympiad",
        description: "August 2025. The profile headline also calls this an international finalist. The honor text describes a national-level robotics result."
    },
    {
        title: "Senior Level Winner, STEAM Innovation League 2025",
        description: "August 2025, STEMROBO Technologies, for RCO₂. The attached note calls it the overall championship at the national round."
    }
];

export const certificates = [
    {
        title: "IOQM 2026–27 Regional Merit",
        issuer: "Mathematics Teachers' Association (India)",
        date: "11 Nov 2026",
        url: "/certificates/ioqm-2026-regional-merit.pdf",
        thumbnail: "/certificates/ioqm-2026-regional-merit.png"
    },
    {
        title: "IOQM 2026–27 National Merit",
        issuer: "Mathematics Teachers' Association (India)",
        date: "11 Nov 2026",
        url: "/certificates/ioqm-2026-national-merit.pdf",
        thumbnail: "/certificates/ioqm-2026-national-merit.png"
    },
    {
        title: "Hidden Prompt, First Prize",
        issuer: "Xavier University",
        date: "2026",
        url: "/certificates/hidden-prompt-2026.pdf",
        thumbnail: "/certificates/hidden-prompt-2026.png"
    },
    {
        title: "STEAM Innovation League",
        issuer: "STEMROBO Technologies",
        date: "Aug 2025",
        thumbnail: "/SIL.JPG"
    },
    {
        title: "INSEF Bronze",
        issuer: "Science Society of India",
        date: "Jan 2026",
        thumbnail: "/INSEF.png"
    },
    {
        title: "World Robot Olympiad",
        issuer: "World Robot Olympiad",
        date: "Aug 2025",
        thumbnail: "/WRO.JPG"
    },
    {
        title: "Xavier Cybersecurity Challenge",
        issuer: "Xavier University, Cincinnati",
        date: "Sep 2025",
        thumbnail: "/Xavier-Cybersecurity.jpg"
    },
    {
        title: "IIT Madras Data Science and AI",
        issuer: "IIT Madras",
        date: "Oct 2025",
        thumbnail: "/IIT-MADRAS.jpg"
    },
    {
        title: "IISC YSC AIR 36",
        issuer: "IISC along with SciAstra",
        date: "Sep 2026",
        thumbnail: "/certificates/YSC-certificate.jpg"
    }
];

// Intentionally left empty as no blogs were provided.
export const blogs = [];
