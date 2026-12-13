// Edit everything here — every section reads from this file.
export const profile = {
  name: "MOHAN PRAMANIK",
  role: "Full-stack Developer & Problem Solver",
  roles: ["delightful interfaces", "scalable web apps", "design systems", "fast e-commerce"],
  tagline: "I design and build fast, accessible web products that people enjoy using.",
  status: "Open to new opportunities",
  email: "mohanpramanik6294113716@gmail.com",
  phone: "+91 6294113716",
  location: "Kolkata, India",
  photo: "Passport_size Photo with suit (2).png", // e.g. "/me.jpg" (put the file in /public). Leave empty for initials.
  resume: "/resume.pdf", // put your PDF in /public/resume.pdf
  socials: [
    { label: "GitHub", href: "https://github.com/Mohan-Pramanik" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mohanpramanik143" },
    { label: "Twitter", href: "https://twitter.com/" },
  ],
  about: [
    "I'm a passionate Full-Stack Developer who enjoys turning ideas into practical, user-friendly web applications. I love solving problems, exploring new technologies, and building things that make a difference .I'm currently pursuing my B.Tech in Information Technology at Techno Main Salt Lake. My development journey revolves around the MERN stack, Data Structures & Algorithms, and continuously improving my problem-solving skills.I enjoy working across the entire development process — from designing intuitive interfaces to building robust backend systems and deploying real - world applications.I'm always eager to learn, take on challenges, and grow as a developer.",
    "Currently focused on: Full-Stack Development, DSA, and exploring Generative AI.",
  ],
};

export const stats = [
  { value: "250", label: "Leetcode" },
  { value: "35+ Labs ", label: " Google Cloud Gen AI Academy" },
  // { value: "", label: "Happy clients" },
  // { value: "10+", label: "Open-source repos" },
];

export const skills = [
  { group: "Languages", items: [["C", "c"],["C++", "cplusplus"], ["Java", "java"], ["JavaScript", "javascript"], ["Python", "python"]] },
  { group: "Frontend", items: [["React", "react"], ["HTML & CSS", "html5"], ["Tailwind CSS", "tailwindcss"], ["Bootstrap", "bootstrap"]] },
  { group: "Backend", items: [["Node.js", "nodejs"], ["MongoDB", "mongodb"], ["REST API", "postman"], ["Express", "express"]] },
  { group: "Design & Tools", items: [["Docker", "docker"], ["VS Code", "vscode"], ["Git & GitHub", "github"], ["Vercel & Render", "vercel"]] },
];
export const experience = [
  { role: "SIH & College projects Competetions", org: "Techno Main Salt Lake", when: "2026 – Present", current: true, tags: ["React", "JavaScript", "Design systems", "MongoDB", "Node.js"], points: ["Build a Ciciv Reporting Portal."] },
  // { role: "Full-stack Developer", org: "Company Name", when: "2022 – 2024", tags: ["Node.js", "PostgreSQL", "Stripe"], points: ["Built a checkout flow that raised conversion by 18%.", "Designed REST APIs serving 200k monthly requests.", "Introduced automated testing and code review."] },
  // { role: "Freelance Web Developer", org: "Self-employed", when: "2020 – 2022", tags: ["Next.js", "Figma", "Tailwind"], points: ["Delivered 12+ websites and web apps for small businesses.", "Handled design, development, hosting and support."] },
];

// image: put screenshots in /public/projects/ and set e.g. "/projects/atelier.png".
// With no image, a styled preview is drawn automatically.
export const projects = [
  { title: "Ashray", desc: "Ashray (Hindi/Sanskrit for shelter) is a full-stack home-stay platform. Guests browse homes, save favourites and book stays. Hosts list and manage their homes.", tags: ["React", "Tailwindcss", "Node.js", "Express.js", "MongoDB"], image: "/projects/ashray.png", hue: [46, 230, 182], live: "https://ashray-frontend.vercel.app/", code: "https://github.com/Mohan-Pramanik/Ashray" },
  { title: "Civic Pulse", desc: "A scalable full-stack MERN application for citizens to report, track, and resolve civic issues in Kolkata — connecting citizens directly with the right government departments.", tags: ["React", "Tailwindcss", "Node.js", "Express.js", "MongoDB"], image: "/projects/civicpulse.png", hue: [255, 176, 46], live: "https://civicpulse-v2.vercel.app/", code: "https://civicpulse-v2.vercel.app/" },
  { title: "Folio Notes", desc: "A distraction-free writing app with offline sync and careful typography.", tags: ["React", "Firebase"], image: "", hue: [56, 189, 248], live: "#", code: "#" },
  { title: "Voyage Journal", desc: "A travel journal with an interactive map, long-form stories and soft page transitions.", tags: ["Next.js", "MDX", "Mapbox"], image: "", hue: [255, 110, 100], live: "#", code: "#" },
];

export const education = [
  { title: "B.Tech, Information Technology", org: "Techno Main Salt Lake", when: "2024 – 2028", note: "CGPA 8.6 / 10. Focused on web systems, algorithms and problem solving." },
  { title: "Higher Secondary (Science)", org: "Hanschara M. D. High School", when: "2022 – 2024", note: "Mathematics(100/100), Physics(80/100) and Chemistry(96/100)." },
];

// image: put certificate photos/scans in /public/certs/ and set e.g. "/certs/aws.jpg".
// With no image, an elegant certificate placeholder is drawn. link: your credential URL.
export const certifications = [
  { title: "AWS Certified Cloud Foundation", org: "Amazon Web Services", when: "2025", kind: "Certificate", image: "/certs/AWS_cloud Foundation.jpg", link: "https://www.credly.com/badges/5b64ac4d-2417-4af5-a743-f043ad8ca5ae/print" },
  { title: "AWS Certified Machine Learning Foundation", org: "Amazon Web Services", when: "2026", kind: "Certificate", image: "/certs/aws_machineLearning.jpg", link: "https://www.credly.com/badges/14dc4841-58a2-445a-83bd-2a2088560920/print" },
  { title: "Gen AI Acedemy 2026", org: "Google Cloud", when: "2026", kind: "Certificate", image: "/certs/Gen AI Acedamy 2.0 Completion certificate.png" },
  { title: "Gemini certified student", org: "Google for student", when: "2025", kind: "Certificate", image: "/certs/Gemini certified student.jpg" },
  { title: "React Crash Course: From Zero to Hero", org: "Udemy", when: "2026", kind: "Certificate", image: "/certs/react.jpg" },
  { title: "Java Core in Practice with120+ Exercises & Quizzes -2025", org: "Udemy", when: "2025", kind: "Certificate", image: "/certs/java.jpg" },
  { title: "2025 C Programming Bootcamp - The Complete C Language Course", org: "Udemy", when: "2025", kind: "Certificate", image: "/certs/c.jpg" },
  { title: "Master Python:From Beginner to Advance", org: "Udemy", when: "2025", kind: "Certificate", image: "/certs/pythin.jpg" },


];

export const testimonials = [
  { quote: "Delivered ahead of schedule and the quality was outstanding. Our conversion rate went up within weeks.", name: "Client Name", role: "Founder, Brand Co." },
  { quote: "Rare mix of design sense and engineering discipline. A pleasure to work with.", name: "Colleague Name", role: "Product Manager, Studio Name" },
];
