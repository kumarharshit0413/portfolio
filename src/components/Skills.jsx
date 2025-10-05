export default function Skills() {
  const skills = [
    "C++",
    "JavaScript",
    "React",
    "Node.js",
    "Firebase",
    "SQL",
    "Git & GitHub",
    "Tailwind CSS",
  ];

  return (
    <section id="skills" className="py-24 bg-indigo-50 text-indigo-900">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Skills</h2>
      <div className="max-w-5xl mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-center">
        {skills.map((s, i) => (
          <div
            key={i}
            className="p-4 bg-white rounded-xl shadow hover:scale-105 transition"
          >
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}
