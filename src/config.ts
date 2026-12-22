export interface Project {
    id: number;
    title: string;
    category: string | string[];
    technologies: string;
    image: string;
    link?: string;
    github?: string;
}

export const config = {
    developer: {
        name: "Harshit",
        fullName: "Harshit Gupta",
        title: "Full Stack Developer",
        description: "Full-stack builder optimizing distributed systems, deterministic UI behavior, and accessibility-compliant interfaces—all engineered for long-term scale."
    },
    social: {
        github: "01harshitgupta",
        email: "guptaharshit2501@gmail.com",
        location: "India"
    },
    about: {
        title: "About Me",
        description:"Full-stack builder optimizing distributed systems, deterministic UI behavior, and accessibility-compliant interfaces—all engineered for long-term scale."
    },
    experiences: [],
    projects: [
        {
            id: 6,
            title: "searchX",
            category: ["Systems", "Full Stack"],
            technologies: "C++20, CMake, Node.js, Express.js, Next.js 15, TailwindCSS, PostgreSQL, Redis",
            image: "/images/project-5.webp",
            github: "https://github.com/01harshitgupta/searchX"
        },
        {
            id: 7,
            title: "CreatorStack",
            category: ["Full Stack", "Marketplace"],
            technologies: "React 19, TypeScript, Vite, TailwindCSS, Firebase Auth, Firestore, Firebase Storage",
            image: "/images/placeholder.webp",
            github: "https://github.com/01harshitgupta/CreatorStack"
        },
        {
            id: 1,
            title: "AI-Based Internship Recommendation System",
            category: ["Full Stack", "Machine Learning"],
            technologies: "Python, TensorFlow, React, FastAPI, PostgreSQL, Docker",
            image: "/images/project-1.webp"
        },
        {
            id: 2,
            title: "JUST-CONVERT",
            category: "Full Stack",
            technologies: "React,  Socket.io,Node.js, Express.js, MongoDB",
            image: "/images/project-2.webp",
            link:"https://pdf-converter-frontend-0kfh.onrender.com/"

        },
        {
            id: 3,
            title: "RUSTEZE",
            category: "Full Stack",
            technologies: "React, Node.js, Express.js, MongoDB, JWT",
            image: "/images/project-4.webp",
            link:"https://rusteze-eta.vercel.app/"
        },
        {
            id: 4,
            title: "Statsmetric",
            category: "Full Stack",
            technologies: " express, React, Node.js,APIs",
            image: "/images/project-3.webp",
            link:"https://cheery-kheer-cfa7fb.netlify.app/",
        },
        {
            id: 5,
            title: "CHATOR-BOT",
            category: "Full Stack",
            technologies: "socket.io, express, React, Node.js, MongoDB, JWT",
            image: "/images/project-3.webp"
        },
        
     
    ] as Project[],
    contact: {
        email: "guptaharshit2501@gmail.com",
        github: "https://github.com/01harshitgupta",
        linkedin: "https://www.linkedin.com/in/harshit-gupta-36aa11282/",
        
    },
    skills: {
        develop: {
            title: "DEVELOP",
            description: "Full-stack development with modern web technologies",
            details: "Building scalable web applications using React, Node.js, and cutting-edge frameworks. Specializing in creating responsive, performant, and accessible user interfaces.",
            tools: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "TailwindCSS", "Framer Motion", "Three.js"]
        },
        design: {
            title: "DESIGN",
            description: "UI/UX design and modern web interfaces",
            details: "Creating beautiful and intuitive user experiences with focus on accessibility and user-centered design principles.",
            tools: ["UI Design", "UX Design", "Figma", "Photoshop", "Motion Design", "Responsive Design", "Accessibility", "Prototyping"]
        }
    }
};


