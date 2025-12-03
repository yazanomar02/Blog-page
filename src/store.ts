import { create } from 'zustand';
import type { BlogPost } from './types';

interface Store {
    posts: BlogPost[];
    isDarkMode: boolean;
    currentPage: number;
    postsPerPage: number;

    toggleDarkMode: () => void;
    setCurrentPage: (page: number) => void;

    getPaginatedPosts: () => BlogPost[];
    getTotalPages: () => number;
    getFeaturedPosts: () => BlogPost[];
    getRecentPosts: () => BlogPost[];
    getAllPostsWithoutFeatured: () => BlogPost[];
}

const initialPosts: BlogPost[] = [
    {
        id: 1,
        title: "UX Review Presentations: Mastering the Art of Stakeholder Communication",
        slug: "ux-review-presentations",
        excerpt: "Learn how to structure UX review presentations that effectively communicate design decisions, showcase user research insights, and secure stakeholder buy-in for your projects.",
        content: [
            { type: 'paragraph', data: "UX review presentations are critical moments where design teams showcase their work, justify decisions, and align stakeholders on product direction. The difference between a good and great presentation often determines whether your design vision gets approved or sent back to the drawing board." },
            { type: 'heading', data: "The Three-Act Structure of Effective UX Presentations" },
            { type: 'paragraph', data: "Successful UX presentations follow a clear narrative structure. Start with the problem space and user pain points, present your research insights, then showcase your design solutions with clear rationale for each decision." },
            { type: 'image', data: "UX Presentation Framework", imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "UX designer presenting to stakeholders" },
            { type: 'heading', data: "Visualizing User Journeys" },
            { type: 'paragraph', data: "Instead of showing static screens, create interactive user journey maps that demonstrate how real users would navigate through your design. Use tools like Figma prototypes, Principle animations, or even simple video walkthroughs to bring your designs to life." },
            { type: 'paragraph', data: "Remember: stakeholders often don't have design backgrounds. Your job is to bridge the gap between technical design decisions and business outcomes. Always connect design choices to user metrics, business goals, and technical feasibility." }
        ],
        author: "Olivia Rhye",
        date: "Sunday, 1 Jan 2023",
        readTime: "8 min read",
        categories: ["UX Design", "Research", "Presentation"],
        featuredImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 2,
        title: "Migrating to Linear: A Complete Guide for Modern Product Teams",
        slug: "migrating-to-linear-101",
        excerpt: "Comprehensive migration strategy from Jira/Asana to Linear with proven processes for maintaining velocity while transitioning project management ecosystems.",
        content: [
            { type: 'paragraph', data: "Linear represents a paradigm shift in project management for software teams. Unlike traditional tools built for generic workflows, Linear is designed specifically for the rhythm of software development with features like Cycles, Teams, and Projects that mirror how modern engineering teams actually work." },
            { type: 'heading', data: "The Migration Framework: Phased Approach" },
            { type: 'paragraph', data: "Successful migrations follow a three-phase approach: Discovery (inventorying existing workflows), Parallel Run (operating both systems simultaneously), and Cutover (full transition with fallback options)." },
            { type: 'image', data: "Linear Dashboard Interface", imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Linear project management dashboard" },
            { type: 'heading', data: "Customizing Workflows for Your Team" },
            { type: 'paragraph', data: "Linear's flexibility allows teams to create custom workflows that match their development processes. Start with standard templates, then gradually customize based on your team's specific needs around sprint planning, bug triage, and feature development." },
            { type: 'paragraph', data: "Pro tip: Don't just replicate your old workflows in a new tool. Use the migration as an opportunity to streamline and improve your processes based on lessons learned from your previous tool's limitations." }
        ],
        author: "Phoenix Baker",
        date: "Sunday, 1 Jan 2023",
        readTime: "12 min read",
        categories: ["Product Management", "Tools", "Workflow"],
        featuredImage: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 3,
        title: "Building a Modern API Stack: From Monolith to Microservices",
        slug: "building-your-api-stack",
        excerpt: "Architectural patterns and tooling decisions for building scalable, maintainable API ecosystems in distributed systems environments.",
        content: [
            { type: 'paragraph', data: "The evolution from monolithic architectures to distributed microservices has fundamentally changed how we think about API design. Modern API stacks need to balance performance, security, and developer experience while supporting increasingly complex business requirements." },
            { type: 'heading', data: "API Gateway Patterns and Service Meshes" },
            { type: 'paragraph', data: "Choosing between API gateways (Kong, Apigee) and service meshes (Istio, Linkerd) depends on your organization's scale and complexity. Gateways excel at north-south traffic management, while service meshes handle east-west communication between services." },
            { type: 'image', data: "API Architecture Diagram", imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "API architecture and microservices diagram" },
            { type: 'heading', data: "The Rise of gRPC and GraphQL" },
            { type: 'paragraph', data: "While REST remains dominant, gRPC offers significant performance benefits for internal service communication, and GraphQL provides flexible data fetching for client applications. The modern stack often includes all three protocols, each serving different use cases." },
            { type: 'paragraph', data: "Remember: API design is product design. Your API's usability directly impacts developer productivity and system adoption. Invest in comprehensive documentation, SDKs, and developer portals as part of your API strategy." }
        ],
        author: "Lana Steiner",
        date: "Sunday, 1 Jan 2023",
        readTime: "15 min read",
        categories: ["Backend Development", "Architecture", "Microservices"],
        featuredImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 4,
        title: "Grid Systems in Digital Product Design: Beyond 12-Column Layouts",
        slug: "grid-system-for-better-design-user-interface",
        excerpt: "Advanced grid system implementations for responsive web applications, including variable column layouts, fluid typography, and adaptive spacing systems.",
        content: [
            { type: 'paragraph', data: "Grid systems provide the structural foundation for digital interfaces, but modern web applications require more sophistication than traditional 12-column layouts. Today's responsive designs need adaptive grids that work across devices from smartwatches to 8K displays." },
            { type: 'heading', data: "Modular Grids for Complex Applications" },
            { type: 'paragraph', data: "For data-intensive applications like dashboards and admin panels, modular grids (combining columns and rows) provide the flexibility needed for complex information architecture. These grids enable consistent alignment while accommodating diverse content types." },
            { type: 'image', data: "Advanced Grid System Visualization", imageUrl: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Complex grid system layout for web applications" },
            { type: 'heading', data: "Implementing Fluid Typography with CSS Grid" },
            { type: 'paragraph', data: "Combine CSS Grid with CSS Custom Properties to create truly fluid typography systems. Using techniques like the clamp() function and viewport-relative units, you can build typography that scales seamlessly across all screen sizes without media query breakpoints." },
            { type: 'paragraph', data: "Just as city grids provide predictable navigation for residents and visitors, digital grid systems create intuitive experiences for users. The most effective grids are invisible to end-users but provide designers and developers with consistent patterns for composition and spacing." }
        ],
        author: "Alex Morgan",
        date: "Sunday, 1 Jan 2023",
        readTime: "10 min read",
        categories: ["UI Design", "Frontend Development", "Design Systems"],
        featuredImage: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 5,
        title: "Leadership Lessons from Bill Walsh: Building Championship Teams in Tech",
        slug: "bill-walsh-leadership-lessons",
        excerpt: "Applying the coaching philosophy of 3-time Super Bowl champion Bill Walsh to build high-performance engineering and product teams in technology organizations.",
        content: [
            { type: 'paragraph', data: "Bill Walsh's 'Standard of Performance' transformed the San Francisco 49ers from the worst team in football to a dynasty. His leadership principles apply remarkably well to building high-performing technology teams focused on excellence, consistency, and innovation." },
            { type: 'heading', data: "The Teaching-Coach Model for Tech Leaders" },
            { type: 'paragraph', data: "Walsh believed leaders should be teachers first. In tech, this means senior engineers and managers should focus on developing their teams' skills through deliberate practice, code reviews as teaching opportunities, and creating 'teaching moments' from both successes and failures." },
            { type: 'image', data: "Leadership Development Framework", imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Leadership development and team building concepts" },
            { type: 'heading', data: "Scripting Your First 25 Plays" },
            { type: 'paragraph', data: "Walsh famously scripted the first 25 offensive plays of every game. For tech teams, this translates to meticulous sprint planning, clear definition of done criteria, and establishing repeatable processes for common development scenarios. This preparation creates confidence and momentum." },
            { type: 'paragraph', data: "The most valuable lesson: Leadership isn't about being the smartest person in the room—it's about creating an environment where everyone can perform at their best. Walsh's system succeeded not because of individual talent, but because he created a framework where talent could flourish consistently." }
        ],
        author: "Alec Whitten",
        date: "Sunday, 1 Jan 2023",
        readTime: "14 min read",
        categories: ["Leadership", "Management", "Team Building"],
        featuredImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 6,
        title: "Product Management Mental Models: Decision Frameworks for Complex Problems",
        slug: "pm-mental-models",
        excerpt: "Collection of mental models from economics, psychology, and systems thinking applied to product strategy, prioritization, and stakeholder management.",
        content: [
            { type: 'paragraph', data: "Mental models are cognitive frameworks that help product managers navigate complexity and make better decisions. By borrowing concepts from diverse fields, PMs can develop more robust approaches to common challenges in product development." },
            { type: 'heading', data: "Cynefin Framework for Problem Categorization" },
            { type: 'paragraph', data: "The Cynefin framework helps PMs recognize what type of problem they're facing: Simple (best practices apply), Complicated (expert analysis needed), Complex (probe-sense-respond), or Chaotic (act-sense-respond). This classification determines the appropriate decision-making approach." },
            { type: 'image', data: "Mental Models Visualization", imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Visual representation of mental models and decision frameworks" },
            { type: 'heading', data: "Second-Order Thinking in Product Strategy" },
            { type: 'paragraph', data: "First-order thinking asks 'What will happen?' Second-order thinking asks 'And then what?' This model forces PMs to consider long-term consequences, unintended side effects, and system-wide impacts of product decisions, leading to more sustainable solutions." },
            { type: 'paragraph', data: "The best product managers don't just collect mental models—they build a latticework of interconnected concepts. By understanding how models relate to each other, they can apply the right framework at the right time and adapt their thinking to novel situations." }
        ],
        author: "Demi Wilkinson",
        date: "Sunday, 1 Jan 2023",
        readTime: "11 min read",
        categories: ["Product Strategy", "Decision Making", "Frameworks"],
        featuredImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 7,
        title: "Wireframing in the Age of Design Systems: Beyond Basic Sketches",
        slug: "what-is-wireframing",
        excerpt: "Modern wireframing techniques that leverage design system components, interactive prototyping, and collaborative workflows for distributed teams.",
        content: [
            { type: 'paragraph', data: "Wireframing has evolved from simple black-and-white sketches to sophisticated interactive prototypes built with real design system components. Today's wireframes serve as communication tools that bridge the gap between conceptual thinking and detailed design." },
            { type: 'heading', data: "Low-Fidelity vs. High-Fidelity Wireframes" },
            { type: 'paragraph', data: "Low-fidelity wireframes focus on information architecture and user flow, while high-fidelity wireframes incorporate real content, interactive elements, and design system components. The key is matching fidelity to purpose: use low-fidelity for concept validation and high-fidelity for developer handoff." },
            { type: 'image', data: "Modern Wireframing Tools", imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Designer creating wireframes with modern tools" },
            { type: 'heading', data: "Wireframing as a Collaborative Practice" },
            { type: 'paragraph', data: "Modern wireframing happens in collaborative tools like Figma, where designers, product managers, and engineers can comment, suggest changes, and test interactions in real-time. This collaborative approach reduces misinterpretation and accelerates the design-to-development workflow." },
            { type: 'paragraph', data: "Remember: The goal of wireframing isn't to create perfect artifacts—it's to facilitate conversations about user needs, business requirements, and technical constraints. The most effective wireframes are those that spark the right discussions and lead to better product decisions." }
        ],
        author: "Candice Wu",
        date: "Sunday, 1 Jan 2023",
        readTime: "9 min read",
        categories: ["UX Design", "Prototyping", "Design Systems"],
        featuredImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 8,
        title: "Collaborative Design: Beyond Brainstorming to Structured Co-Creation",
        slug: "how-collaboration-makes-us-better-designers",
        excerpt: "Research-backed techniques for structured collaboration that improve design outcomes while building shared ownership across cross-functional teams.",
        content: [
            { type: 'paragraph', data: "True collaboration in design goes beyond group brainstorming sessions. It involves structured processes that leverage diverse perspectives while avoiding common pitfalls like groupthink, design by committee, and the loudest voice in the room dominating decisions." },
            { type: 'heading', data: "The 6-3-5 Brainwriting Method for Ideation" },
            { type: 'paragraph', data: "Instead of traditional brainstorming, use the 6-3-5 method: 6 people write down 3 ideas each in 5 minutes, then pass their sheets. This structured approach generates more diverse ideas, reduces social pressure, and ensures all voices are heard regardless of personality type or seniority." },
            { type: 'image', data: "Design Collaboration Workshop", imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Design team collaborating on whiteboard" },
            { type: 'heading', data: "Design Critiques vs. Design Reviews" },
            { type: 'paragraph', data: "Design critiques focus on analysis and improvement through structured feedback, while design reviews are decision-making meetings. Separate these activities to avoid confusing feedback with approval decisions. Critiques should happen early and often, while reviews should happen at specific milestones." },
            { type: 'paragraph', data: "The most innovative solutions often emerge from the intersection of different perspectives. By creating structured collaboration processes, we can transform subjective design debates into objective problem-solving sessions that leverage the collective intelligence of the entire team." }
        ],
        author: "Natali Craig",
        date: "Sunday, 1 Jan 2023",
        readTime: "13 min read",
        categories: ["Design Process", "Team Collaboration", "Workshops"],
        featuredImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 9,
        title: "The 2024 JavaScript Framework Landscape: Strategic Choices for Modern Applications",
        slug: "our-top-10-javascript-frameworks-to-use",
        excerpt: "Comprehensive analysis of JavaScript frameworks and libraries for different application types, team sizes, and performance requirements.",
        content: [
            { type: 'paragraph', data: "The JavaScript ecosystem continues to evolve at a breathtaking pace, with frameworks specializing for different use cases. Choosing the right framework is no longer about finding the 'best' one, but about matching framework capabilities to your specific application requirements and team expertise." },
            { type: 'heading', data: "Application Architecture: MPA vs. SPA vs. Islands" },
            { type: 'paragraph', data: "Multi-Page Applications (MPA) using frameworks like Next.js or Remix deliver better SEO and initial load performance. Single-Page Applications (SPA) with React or Vue provide richer interactivity. The emerging Islands Architecture (Astro, Qwik) offers a hybrid approach with fine-grained hydration." },
            { type: 'image', data: "JavaScript Framework Comparison", imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Code editor showing JavaScript frameworks comparison" },
            { type: 'heading', data: "The Full-Stack Framework Renaissance" },
            { type: 'paragraph', data: "Modern frameworks like Next.js, Nuxt, and SvelteKit provide integrated solutions for both frontend and backend concerns. These meta-frameworks reduce architectural decisions while providing optimized builds, server-side rendering, and API routes out of the box." },
            { type: 'paragraph', data: "Framework selection should consider more than technical features. Evaluate community support, learning curve, hiring market, long-term maintenance, and migration paths. The most successful teams often standardize on one primary framework while staying aware of alternatives for specific use cases." }
        ],
        author: "Drew Cano",
        date: "Sunday, 1 Jan 2023",
        readTime: "16 min read",
        categories: ["Frontend Development", "JavaScript", "Web Performance"],
        featuredImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 10,
        title: "Building Developer Communities: From Zero to Sustainable Engagement",
        slug: "podcast-creating-a-better-cx-community",
        excerpt: "Strategies for cultivating technical communities around APIs, open-source projects, and developer platforms that drive adoption and innovation.",
        content: [
            { type: 'paragraph', data: "Developer communities are strategic assets for technology companies, driving product adoption, gathering feedback, and creating ecosystem value. Building a thriving community requires more than just creating a Slack channel—it demands intentional design, consistent investment, and authentic engagement." },
            { type: 'heading', data: "The Community Flywheel Model" },
            { type: 'paragraph', data: "Successful communities follow a flywheel model: provide value to attract members, empower members to create value for each other, recognize contributions to reinforce behavior, and continuously improve based on community feedback. This creates a self-sustaining cycle of engagement and growth." },
            { type: 'image', data: "Community Building Framework", imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Community engagement and networking concept" },
            { type: 'heading', data: "Technical Content Strategy for Developers" },
            { type: 'paragraph', data: "Developer communities thrive on technical content: tutorials, API documentation, sample projects, and case studies. The most effective content addresses real developer pain points, provides working code examples, and showcases practical applications of your technology." },
            { type: 'paragraph', data: "The most vibrant developer communities are those where members feel ownership and agency. Instead of treating community as a support channel, create spaces for peer-to-peer learning, collaborative projects, and co-creation of resources. When developers become advocates, they create authentic marketing that no company budget can buy." }
        ],
        author: "Orlando Diggs",
        date: "Sunday, 1 Jan 2023",
        readTime: "12 min read",
        categories: ["Community Building", "Developer Relations", "Open Source"],
        featuredImage: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: 11,
        title: "Sustainable Technology: Designing Digital Products for Environmental Impact",
        slug: "climate-endgame-exploring-catastrophic-climate-change-scenarios",
        excerpt: "Framework for measuring and reducing the carbon footprint of digital products through efficient design, optimized performance, and sustainable hosting.",
        content: [
            { type: 'paragraph', data: "The technology sector accounts for 2-4% of global carbon emissions—comparable to the aviation industry. As designers and developers, we have both an opportunity and responsibility to create digital experiences that minimize environmental impact while maximizing user value." },
            { type: 'heading', data: "Carbon-Aware Design Principles" },
            { type: 'paragraph', data: "Sustainable design extends beyond visual aesthetics to include performance optimization, data efficiency, and energy-conscious interactions. Principles include: reducing unnecessary data transfer, optimizing media assets, implementing lazy loading, and designing for older devices to extend hardware lifespan." },
            { type: 'image', data: "Sustainable Web Design Metrics", imageUrl: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80", alt: "Sustainable technology and green computing concepts" },
            { type: 'heading', data: "The Performance-Environment Connection" },
            { type: 'paragraph', data: "Performance optimization directly reduces environmental impact: faster loading means less energy consumption, smaller bundles mean less data transfer, and efficient code means less server processing. Tools like WebPageTest and the Green Web Foundation's API help teams measure and improve their carbon footprint." },
            { type: 'paragraph', data: "Sustainable technology isn't about sacrificing user experience—it's about creating better experiences through efficiency. The most sustainable websites are often the fastest, most accessible, and most user-friendly. By aligning environmental goals with business objectives, we can build digital products that serve both people and the planet." }
        ],
        author: "Elena Rossi",
        date: "Sunday, 1 Jan 2023",
        readTime: "15 min read",
        categories: ["Sustainability", "Web Performance", "Ethical Design"],
        featuredImage: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
];

export const useStore = create<Store>((set, get) => ({
    posts: initialPosts,
    isDarkMode: false,
    currentPage: 1,
    postsPerPage: 6,

    toggleDarkMode: () => set((state) => ({
        isDarkMode: !state.isDarkMode
    })),

    setCurrentPage: (page) => set({
        currentPage: page
    }),

    getPaginatedPosts: () => {
        const { posts, currentPage, postsPerPage } = get();
        const start = (currentPage - 1) * postsPerPage;
        const end = start + postsPerPage;
        return posts.slice(start, end);
    },

    getTotalPages: () => {
        const { posts, postsPerPage } = get();
        return Math.ceil(posts.length / postsPerPage);
    },

    getFeaturedPosts: () => {
        const { posts } = get();
        return posts.filter(post => [4, 11].includes(post.id));
    },

    getRecentPosts: () => {
        const { posts } = get();
        return posts.filter(post => ![4, 11].includes(post.id)).slice(0, 3);
    },

    getAllPostsWithoutFeatured: () => {
        const { posts } = get();
        return posts.filter(post => ![4, 11].includes(post.id));
    }
}));