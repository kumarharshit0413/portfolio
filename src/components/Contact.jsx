export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-indigo-900 text-white">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Get in Touch</h2>

      <div className="max-w-xl mx-auto text-center px-6">
        <p className="mb-6 text-indigo-200">
          I’m open to freelance work, collaborations, or just a friendly hello!
        </p>

        <a
          href="mailto:harshitkumar1342003@gmail.com"
          className="inline-block px-6 py-3 rounded-2xl bg-indigo-400 font-semibold shadow-lg hover:bg-indigo-300 transition-colors"
        >
          Say Hello
        </a>

        <p className="mt-6 text-indigo-200">
          <a href="https://www.linkedin.com/in/harshit-kumar-6a42a5287/" target="_blank" rel="noreferrer" className="underline">
            LinkedIn
          </a>{" "}
          |{" "}
          <a href="tel:+919334844533" className="underline">
            +91-9334844533
          </a>
        </p>
      </div>
    </section>
  );
}
