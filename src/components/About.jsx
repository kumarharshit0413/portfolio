export default function About() {
  return (
    <section id="about" className="py-24 bg-white text-gray-900">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">About Me</h2>
        <p className="text-lg leading-relaxed">
          I’m a Computer Science student specializing in Artificial Intelligence & Machine Learning at
          <span className="font-semibold"> Lakshmi Narain College of Technology, Bhopal</span> (CGPA: 7.7).
          Passionate about full-stack development, I build interactive, scalable, and animated web experiences.
          I actively solve problems on{" "}
          <a href="https://leetcode.com/u/kumarharshit041326/" className="text-indigo-600 underline">
            LeetCode
          </a>{" "}
          and{" "}
          <a href="https://www.geeksforgeeks.org/user/harshitkumar1304/" className="text-indigo-600 underline">
            GeeksforGeeks
          </a>.
        </p>
      </div>
    </section>
  );
}
