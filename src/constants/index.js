const navLinks = [
  {
    id: 1,
    name: "Projects",
    type: "finder",
  },
  {
    id: 3,
    name: "Contact",
    type: "contact",
  },
  {
    id: 4,
    name: "Resume",
    type: "resume",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Finder", 
    canOpen: true,
    icon: "finder.webp",
  },
  {
    id: "gallery",
    name: "Gallery",
    icon: "photos.webp",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.webp",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.webp",
    canOpen: true,
  },
];

const skills = [
  "Snowboarder",
  "Full-Stack Developer",
  "UI Craftsman",
  "Based in Vancouver",
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript"],
  },
  {
    category: "Cloud",
    items: ["AWS", "S3", "EC2", "CloudFront", "Cognito", "DDB"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "Sass", "CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "NestJS", "ASP.Net"],
  },
  {
    category: "Database",
    items: ["MongoDB", "PostgreSQL", "MySQL", "SQLite"],
  },

  {
    category: "Mobile",
    items: ["React Native", "Swift", "Flutter"],
  },
];

const contacts = [
  {
    id: 1,
    name: "GitHub",
    handle: "@mkdiraman",
    icon: "/contact_icons/github.svg",
    link: "https://github.com/mkdiraman",
  },
  {
    id: 2,
    name: "LinkedIn",
    handle: "Amandeep Singh",
    icon: "/contact_icons/linkedin.webp",
    link: "https://www.linkedin.com/in/amandeepsinghdev",
  },
  {
    id: 3,
    name: "Discord",
    handle: "fps_aman",
    icon: "/contact_icons/discord-logo.webp",
    link: "https://discord.com/users/fpsaman",
  },
  {
    id: 4,
    name: "Email",
    icon: "/contact_icons/google_mail.webp",
    // Base64-encoded to keep the plaintext address out of the source/bundle
    // text so regex-based scraper bots can't harvest it. Decoded at render.
    emailB64: "YW1uLnMuZGV2QGdtYWlsLmNvbQ==",
  },
  {
    id: 5,
    name: "Instagram",
    handle: "@amanswizz",
    icon: "/images/insta.webp",
    link: "https://www.instagram.com/amanswizz/",
  },
];

export { navLinks, dockApps, skills, techStack, contacts };

const WORK_LOCATION = {
  id: 1,
  type: "work",
  name: "Work",
  icon: "/icons/work.svg",
  kind: "folder",
  children: [
    // ▶ Project 1
    {
      id: 5,
      name: "Luxrentals",
      icon: "/images/folder.webp",
      kind: "folder",
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "readme.txt",
          icon: "/images/txt.webp",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Full-stack car rental platform built as a tightly integrated ASP.NET Core MVC monolith — C# controllers, Entity Framework Core ORM, SQL Server, and server-rendered Razor Views (.cshtml).",
            "Stack: C#, .NET 10, ASP.NET Core, Entity Framework Core, SQL Server, Tailwind CSS — integrated into the .NET build pipeline, no separate frontend build step.",
            "Booking engine enforces date-range overlap detection at the query level: a vehicle cannot be reserved if the requested window intersects any active booking in SQL Server. Three-role RBAC (Customer / Employee / Admin) with PayPal payment integration.",
            "Onboarding gate: accounts are locked until an admin manually approves the submitted driver's license — ensuring verified-driver-only access before any booking can be placed.",
          ],
        },
        {
          id: 2,
          name: "home.webp",
          icon: "/images/luxrentals1.webp",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/images/luxrentals1.webp",
        },
        {
          id: 3,
          name: "dashboard.webp",
          icon: "/images/luxrentals_dash.webp",
          kind: "file",
          fileType: "img",
          position: "top-32 left-10",
          imageUrl: "/images/luxrentals_dash.webp",
        },
        {
          id: 4,
          name: "fleet.webp",
          icon: "/images/luxrentals_fleet.webp",
          kind: "file",
          fileType: "img",
          position: "top-40 right-10",
          imageUrl: "/images/luxrentals_fleet.webp",
        },
        {
          id: 5,
          name: "github.url",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://github.com/mkdiraman",
          position: "top-60 left-5",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "TheToolVillage",
      icon: "/images/folder.webp",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1,
          name: "readme.txt",
          icon: "/images/txt.webp",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "Dutch auction marketplace for used pro tools in BC — listings open at asking price and auto-decay on a timer until a buyer purchases or the seller's hidden floor is reached. No bidding wars, no lowball DMs.",
            "Stack: Next.js (React) frontend, Express API with Drizzle ORM on PostgreSQL, Redis for price scheduling and session cache, TurboRepo monorepo. Local infrastructure (PostgreSQL + Redis) containerized via Docker.",
            "Monorepo decouples the Next.js frontend and Express API so each scales independently, while shared packages provide React UI primitives, design tokens, and TypeScript domain types consumed across all workspaces.",
            "Shared @toolvillage/types enforces the same interfaces on both client and server — API contract drift is impossible. Price drops are pushed live via WebSockets; JWT + bcrypt handles auth.",
          ],
        },
        {
          id: 2,
          name: "website.url",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://thetoolvillage.ca",
          position: "top-20 left-20",
        },
        {
          id: 3,
          name: "home.webp",
          icon: "/images/ttv1.webp",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/ttv1.webp",
        },
        {
          id: 4,
          name: "market.webp",
          icon: "/images/ttv2.webp",
          kind: "file",
          fileType: "img",
          position: "top-40 right-20",
          imageUrl: "/images/ttv2.webp",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Cloud Library",
      icon: "/images/folder.webp",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1,
          name: "readme.txt",
          icon: "/images/txt.webp",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Secure media library for uploading, browsing, and managing large files — built on AWS infrastructure to offload storage and delivery away from the Express server.",
            "Stack: Node.js, Express.js, AWS S3, DynamoDB, Cognito. Frontend served as static files directly from the Express server — no separate frontend framework or build step.",
            "Uploads are buffered in RAM via multer then streamed to S3; the server writes a userId + mediaId composite key to DynamoDB for per-user queries. Downloads bypass the server entirely via 15-minute pre-signed S3 URLs — files go straight from S3 to the browser.",
            "Every request is gated by Cognito JWT verification; DynamoDB rows are scoped per userId; S3 bucket is fully private — three independent layers of access control. A mock server swaps all AWS services for in-memory stubs for offline development.",
          ],
        },
        {
          id: 2,
          name: "home.webp",
          icon: "/images/clib1.webp",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/images/clib1.webp",
        },
        {
          id: 3,
          name: "books.webp",
          icon: "/images/clib2.webp",
          kind: "file",
          fileType: "img",
          position: "top-30 left-20",
          imageUrl: "/images/clib2.webp",
        },
        {
          id: 4,
          name: "reader.webp",
          icon: "/images/clib3.webp",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/clib3.webp",
        },
        {
          id: 5,
          name: "github.url",
          icon: "/images/safari.webp",
          kind: "file",
          fileType: "url",
          href: "https://github.com/mkdiraman/cloudLibrary",
          position: "top-60 left-5",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: 2,
  type: "about",
  name: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "about-me.txt",
      icon: "/images/txt.webp",
      kind: "file",
      fileType: "txt",
      position: "top-10 left-10",
      subtitle: "Get to know me a little more :)",
      description: [
        "Hey! I’m Aman, a full-stack developer who enjoys building sleek, interactive, and robust applications.",
        "I’m a big advocate of clean UI/UX and well-structured, maintainable code.",
        "I believe in continuous learning and always try to keep up with the latest technologies and trends.",
        "Outside of building things, I love snowboarding, trekking, and football (the real one).",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: 3,
  type: "resume",
  name: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "Resume.pdf",
      icon: "/images/pdf.webp",
      kind: "file",
      fileType: "pdf",
      position: "top-10 left-10",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  gallery: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  fileviewer: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  files: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  settings: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

const GALLERY_CONFIG = {
  categories: [
    {
      id: "nature",
      name: "Nature",
      images: [
        {
          id: "nature-1",
          title: "Somewhere in Jasper",
          name: "Somewhere in Jasper",
          description: "Somewhere in Jasper National Park",
          caption: "Somewhere in Jasper National Park",
          url: "/gallery/nature/nature4.webp",
        },
        {
          id: "nature-2",
          title: "Green Lake",
          name: "Green Lake",
          description: "Ink pots on top of Johnston Canyon",
          caption: "Ink pots on top of Johnston Canyon",
          url: "/gallery/nature/nature5.webp",
        },
        {
          id: "nature-3",
          title: "The Magical Evening",
          name: "The Magical Evening",
          description: "Golden hour at 100mile-house",
          caption: "Golden hour at 100mile-house",
          url: "/gallery/nature/nature1.webp",
        },
        {
          id: "nature-4",
          title: "Nature Scene 4",
          name: "Nature Scene 4",
          description: "A beautiful view of nature",
          caption: "A beautiful view of nature",
          url: "/gallery/nature/nature3.webp",
        },
        {
          id: "nature-5",
          title: "Nature Scene 5",
          name: "Nature Scene 5",
          description: "Serene landscapes of nature",
          caption: "Serene landscapes of nature",
          url: "/gallery/nature/nature2.webp",
        },
      ],
    },
    {
      id: "adventure",
      name: "Adventure",
      images: [
        {
          id: "mountaintop-1",
          title: "Manning Park",
          name: "Manning Park",
          description: "At one of the peaks at Manning Park.",
          caption: "At one of the peaks at Manning Park.",
          url: "/gallery/mttops/topofmanningpark.webp",
        },
        {
          id: "mountaintop-2",
          title: "Whistler Blackcomb",
          name: "Whistler Blackcomb",
          description: "At the peak of Whistler Blackcomb.",
          caption: "At the peak of Whistler Blackcomb.",
          url: "/gallery/mttops/topof_whitler_blackcomb.webp",
        },
        {
          id: "mountaintop-3",
          title: "Sunshine Village, Banff",
          name: "Sunshine Village, Banff",
          description: "At peak of Sunshine Village, Banff.",
          caption: "At peak of Sunshine Village, Banff.",
          url: "/gallery/mttops/topof_sunshinevillage.webp",
        },
        {
          id: "mountaintop-4",
          title: "Manning Park Peak 2",
          name: "Manning Park Peak 2",
          description: "Another beautiful view from Manning Park.",
          caption: "Another beautiful view from Manning Park.",
          url: "/gallery/mttops/topof_manningpark2.webp",
        },
        {
          id: "mountaintop-5",
          title: "Mount Marmoth Peak",
          name: "Mount Marmoth Peak",
          description: "Stunning shot from the top of Mount Marmoth.",
          caption: "Stunning shot from the top of Mount Marmoth.",
          url: "/gallery/mttops/topof_mount_marmoth.webp",
        },
      ],
    },
    {
      id: "me",
      name: "Me",
      images: [
        {
          id: "me-1",
          title: "Me 1",
          name: "Me 1",
          description: "A portrait of me",
          caption: "A portrait of me",
          url: "/gallery/me/me_1.webp",
        },
        {
          id: "me-2",
          title: "Me 2",
          name: "Me 2",
          description: "Candid shot",
          caption: "Candid shot",
          url: "/gallery/me/me_2.webp",
        },
        {
          id: "me-3",
          title: "Me 3",
          name: "Me 3",
          description: "Another moment captured",
          caption: "Another moment captured",
          url: "/gallery/me/me_3.webp",
        },
        {
          id: "me-falls",
          title: "Me at the Falls",
          name: "Me at the Falls",
          description: "Exploring the waterfalls",
          caption: "Exploring the waterfalls",
          url: "/gallery/me/me_falls.webp",
        },
        {
          id: "me-gym",
          title: "Gym Session",
          name: "Gym Session",
          description: "Staying active and working out",
          caption: "Staying active and working out",
          url: "/gallery/me/me_gym.webp",
        },
        {
          id: "me-gym2",
          title: "Gym Workout",
          name: "Gym Workout",
          description: "Another training session",
          caption: "Another training session",
          url: "/gallery/me/me_gym2.webp",
        },
        {
          id: "me-lakeluise",
          title: "Lake Louise",
          name: "Lake Louise",
          description: "Candid shot at beautiful Lake Louise",
          caption: "Candid shot at beautiful Lake Louise",
          url: "/gallery/me/me_lakeluise.webp",
        },
        {
          id: "me-cypress",
          title: "Top of Cypress",
          name: "Top of Cypress",
          description: "Enjoying the views from Cypress Mountain",
          caption: "Enjoying the views from Cypress Mountain",
          url: "/gallery/me/me_topof_cypress.webp",
        },
      ],
    },
  ],
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG, GALLERY_CONFIG };
