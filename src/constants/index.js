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

const navIcons = [
  {
    id: 1,
    img: "/icons/wifi.svg",
  },
  {
    id: 2,
    img: "/icons/search.svg",
  },
  {
    id: 3,
    img: "/icons/user.svg",
  },
  {
    id: 4,
    img: "/icons/mode.svg",
  },
];

const dockApps = [
  {
    id: "finder",
    name: "Portfolio", // was "Finder"
    icon: "finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles", // was "Safari"
    icon: "safari.png",
    canOpen: true,
  },
  {
    id: "gallery",
    name: "Gallery",
    icon: "photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact", // or "Get in touch"
    icon: "contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills", // was "Terminal"
    icon: "terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive", // was "Trash"
    icon: "trash.png",
    canOpen: false,
  },
];

const blogPosts = [
  {
    id: 1,
    date: "",
    title: "",
    image: "",
    link: "",
  },
  {
    id: 2,
    date: "",
    title: "",
    image: "",
    link: "",
  },
  {
    id: 3,
    date: "",
    title: "",
    image: "",
    link: "",
  },
];

const techStack = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript"],
  },
  {
    category: "Cloud",
    items: ["AWS", " S3", " EC2", "CloudFront", "Cognito", "DDB"],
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

const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/icons/github.svg",
    bg: "#f4656b",
    link: "https://github.com/mkdiraman",
  },
  {
    id: 2,
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#05b6f6",
    link: "https://www.linkedin.com/amandeepsinghdev",
  },
  {
    id: 3,
    text: "Instagram",
    icon: "/icons/instagram.svg",
    bg: "#ff866b",
    link: "https://www.instagram.com/amanswizz/",
  },
];

const contacts = [
  {
    id: 1,
    name: "GitHub",
    handle: "@mkdiraman",
    icon: "/contact_icons/github.svg",
    bg: "#24292e",
    link: "https://github.com/mkdiraman",
  },
  {
    id: 2,
    name: "LinkedIn",
    handle: "Amandeep Singh",
    icon: "/contact_icons/linkedin.svg",
    bg: "#0a66c2",
    link: "https://www.linkedin.com/in/amandeepsinghdev",
  },
  {
    id: 3,
    name: "Twitter / X",
    handle: "@mkdiraman",
    icon: "/contact_icons/twitter.svg",
    bg: "#000000",
    link: "https://twitter.com/mkdiraman",
  },
  {
    id: 4,
    name: "Discord",
    handle: "mkdiraman",
    icon: "/contact_icons/discord-logo-discord-icon-transparent-free-png.webp",
    bg: "#ffffff",
    link: "https://discord.com/users/mkdiraman",
  },
  {
    id: 5,
    name: "Email",
    handle: "amn.s.dev@gmail.com",
    icon: "/images/google_mail_gmail_logo_icon_159346.webp",
    bg: "#ffffff",
    link: "mailto:amn.s.dev@gmail.com",
  },
];

const photosLinks = [
  {
    id: 1,
    icon: "/icons/gicon1.svg",
    title: "Library",
  },
  {
    id: 2,
    icon: "/icons/gicon2.svg",
    title: "Memories",
  },
  {
    id: 3,
    icon: "/icons/file.svg",
    title: "Places",
  },
  {
    id: 4,
    icon: "/icons/gicon4.svg",
    title: "People",
  },
  {
    id: 5,
    icon: "/icons/gicon5.svg",
    title: "Favorites",
  },
];

const gallery = [
  {
    id: 1,
    img: "/images/gal1.png",
  },
  {
    id: 2,
    img: "/images/gal2.png",
  },
  {
    id: 3,
    img: "/images/gal3.png",
  },
  {
    id: 4,
    img: "/images/gal4.png",
  },
];

export {
  navLinks,
  navIcons,
  dockApps,
  blogPosts,
  techStack,
  socials,
  contacts,
  photosLinks,
  gallery,
};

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
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-5", // icon position inside Finder
      windowPosition: "top-[5vh] left-5", // optional: Finder window position
      children: [
        {
          id: 1,
          name: "readme.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Luxrentals is a premium car rental platform.",
            "Features include a sleek user interface, real-time availability, and secure booking.",
            "Built with Next.js, Tailwind CSS, and Stripe integration.",
          ],
        },
        {
          id: 2,
          name: "home.png",
          icon: "/images/luxrentals1.png",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/images/luxrentals1.png",
        },
        {
          id: 3,
          name: "dashboard.png",
          icon: "/images/luxrentals_dash.png",
          kind: "file",
          fileType: "img",
          position: "top-32 left-10",
          imageUrl: "/images/luxrentals_dash.png",
        },
        {
          id: 4,
          name: "fleet.png",
          icon: "/images/luxrentals_fleet.png",
          kind: "file",
          fileType: "img",
          position: "top-40 right-10",
          imageUrl: "/images/luxrentals_fleet.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/figma.png",
          kind: "file",
          fileType: "fig",
          href: "https://figma.com",
          position: "top-60 left-20",
        },
      ],
    },

    // ▶ Project 2
    {
      id: 6,
      name: "TheToolVillage",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-52 right-80",
      windowPosition: "top-[20vh] left-7",
      children: [
        {
          id: 1,
          name: "readme.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 right-10",
          description: [
            "TheToolVillage is a peer-to-peer tool rental marketplace.",
            "Users can list their tools, search by location, and rent from neighbors.",
            "Built with React, Node.js, and MongoDB.",
          ],
        },
        {
          id: 2,
          name: "website.url",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://thetoolvillage.com",
          position: "top-20 left-20",
        },
        {
          id: 3,
          name: "home.png",
          icon: "/images/ttv1.png",
          kind: "file",
          fileType: "img",
          position: "top-52 left-80",
          imageUrl: "/images/ttv1.png",
        },
        {
          id: 4,
          name: "market.png",
          icon: "/images/ttv2.png",
          kind: "file",
          fileType: "img",
          position: "top-40 right-20",
          imageUrl: "/images/ttv2.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/figma.png",
          kind: "file",
          fileType: "fig",
          href: "https://figma.com",
          position: "top-60 left-5",
        },
      ],
    },

    // ▶ Project 3
    {
      id: 7,
      name: "Cloud Library",
      icon: "/images/folder.png",
      kind: "folder",
      position: "top-10 left-80",
      windowPosition: "top-[33vh] left-7",
      children: [
        {
          id: 1,
          name: "readme.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Cloud Library is a digital book management and reading platform.",
            "Features include a beautiful book reader, progress tracking, and cloud sync.",
            "Built using modern web technologies for a native-like reading experience.",
          ],
        },
        {
          id: 2,
          name: "home.png",
          icon: "/images/clib1.png",
          kind: "file",
          fileType: "img",
          position: "top-10 right-20",
          imageUrl: "/images/clib1.png",
        },
        {
          id: 3,
          name: "books.png",
          icon: "/images/clib2.png",
          kind: "file",
          fileType: "img",
          position: "top-30 left-20",
          imageUrl: "/images/clib2.png",
        },
        {
          id: 4,
          name: "reader.png",
          icon: "/images/clib3.png",
          kind: "file",
          fileType: "img",
          position: "top-52 right-80",
          imageUrl: "/images/clib3.png",
        },
        {
          id: 5,
          name: "Design.fig",
          icon: "/images/figma.png",
          kind: "file",
          fileType: "fig",
          href: "https://figma.com",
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
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/",
    },
    {
      id: 2,
      name: "casual-me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-28 right-72",
      imageUrl: "/images/",
    },
    {
      id: 3,
      name: "conference-me.png",
      icon: "/images/",
      kind: "file",
      fileType: "img",
      position: "top-52 left-80",
      imageUrl: "/images/",
    },
    {
      id: 4,
      name: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Get to know me a little more :)",
      image: "/images/",
      description: [
        "Hey! I’m Aman 👋, a full stack developer who enjoys building sleek, interactive and robust applications.",
        "I’m a big advocate of clean UI/UX and well-structured and maintainable code.",
        "I believe in continuous learning and always try to keep myself updated with the latest technologies and trends.",
        "Other than building, I love snowboarding, trekking and football (the real one ⚽️).",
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
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: 4,
  type: "trash",
  name: "Trash",
  icon: "/icons/trash.svg",
  kind: "folder",
  children: [
    {
      id: 1,
      name: "trash1.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-10",
      imageUrl: "/images/trash-1.png",
    },
    {
      id: 2,
      name: "trash2.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-40 left-80",
      imageUrl: "/images/trash-2.png",
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  gallery: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
  fileviewer: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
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
          url: "/gallery/nature/nature4.jpeg",
        },
        {
          id: "nature-2",
          title: "Green Lake",
          name: "Green Lake",
          description: "Ink pots on top of Johnston Canyon",
          caption: "Ink pots on top of Johnston Canyon",
          url: "/gallery/nature/nature5.jpeg",
         
        },
        {
          id: "nature-3",
          title: "The Magical Evening",
          name: "The Magical Evening",
          description: "Golden hour at 100mile-house",
          caption: "Golden hour at 100mile-house",
          url: "/gallery/nature/nature1.jpeg",
        },
        {
          id: "nature-4",
          title: "Nature Scene 4",
          name: "Nature Scene 4",
          description: "A beautiful view of nature",
          caption: "A beautiful view of nature",
          url: "/gallery/nature/nature3.jpeg",
        },
        {
          id: "nature-5",
          title: "Nature Scene 5",
          name: "Nature Scene 5",
          description: "Serene landscapes of nature",
          caption: "Serene landscapes of nature",
          url: "/gallery/nature/nature2.jpeg",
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
          url: "/gallery/mttops/topofmanningpark.jpeg",
        },
        {
          id: "mountaintop-2",
          title: "Whistler Blackcomb",
          name: "Whistler Blackcomb",
          description: "At the peak of Whistler Blackcomb.",
          caption: "At the peak of Whistler Blackcomb.",
          url: "/gallery/mttops/topof_whitler_blackcomb.jpeg",
        },
        {
          id: "mountaintop-3",
          title: "Sunshine Village, Banff",
          name: "Sunshine Village, Banff",
          description: "At peak of Sunshine Village, Banff.",
          caption: "At peak of Sunshine Village, Banff.",
          url: "/gallery/mttops/topof_sunshinevillage.jpeg",
        },
        {
          id: "mountaintop-4",
          title: "Manning Park Peak 2",
          name: "Manning Park Peak 2",
          description: "Another beautiful view from Manning Park.",
          caption: "Another beautiful view from Manning Park.",
          url: "/gallery/mttops/topof_manningpark2.jpeg",
        },
        {
          id: "mountaintop-5",
          title: "Mount Marmoth Peak",
          name: "Mount Marmoth Peak",
          description: "Stunning shot from the top of Mount Marmoth.",
          caption: "Stunning shot from the top of Mount Marmoth.",
          url: "/gallery/mttops/topof_mount_marmoth.jpeg",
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
          url: "/gallery/me/me_1.jpeg",
        },
        {
          id: "me-2",
          title: "Me 2",
          name: "Me 2",
          description: "Candid shot",
          caption: "Candid shot",
          url: "/gallery/me/me_2.jpeg",
        },
        {
          id: "me-3",
          title: "Me 3",
          name: "Me 3",
          description: "Another moment captured",
          caption: "Another moment captured",
          url: "/gallery/me/me_3.jpeg",
        },
        {
          id: "me-falls",
          title: "Me at the Falls",
          name: "Me at the Falls",
          description: "Exploring the waterfalls",
          caption: "Exploring the waterfalls",
          url: "/gallery/me/me_falls.jpeg",
        },
        {
          id: "me-gym",
          title: "Gym Session",
          name: "Gym Session",
          description: "Staying active and working out",
          caption: "Staying active and working out",
          url: "/gallery/me/me_gym.jpeg",
        },
        {
          id: "me-gym2",
          title: "Gym Workout",
          name: "Gym Workout",
          description: "Another training session",
          caption: "Another training session",
          url: "/gallery/me/me_gym2.jpeg",
        },
        {
          id: "me-lakeluise",
          title: "Lake Louise",
          name: "Lake Louise",
          description: "Candid shot at beautiful Lake Louise",
          caption: "Candid shot at beautiful Lake Louise",
          url: "/gallery/me/me_lakeluise.jpeg",
        },
        {
          id: "me-cypress",
          title: "Top of Cypress",
          name: "Top of Cypress",
          description: "Enjoying the views from Cypress Mountain",
          caption: "Enjoying the views from Cypress Mountain",
          url: "/gallery/me/me_topof_cypress.jpeg",
        },
      ],
    },
  ],
};  

export { INITIAL_Z_INDEX, WINDOW_CONFIG, GALLERY_CONFIG };
