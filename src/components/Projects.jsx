import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Cinephile Hub - Movie Discovery Platform",
    description:
      "Built a secure movie discovery platform using Vercel Serverless Functions, Firebase Auth, and Firestore. Designed a responsive, mobile-first UI with React and Tailwind CSS.",
    tags: ["React", "Tailwind", "Firebase", "Vercel", "Serverless"],
  },
  {
    title: "SMF-E-Learning Platform",
    description:
      "Developed a full MERN e-learning app with JWT-based authentication, Redis caching, Docker deployment, and Cloudinary integration for video uploads.",
    tags: ["MERN", "Redis", "Docker", "Cloudinary", "JWT"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-indigo-50">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-indigo-900 mb-12">
        My Projects
      </h2>
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-6">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
