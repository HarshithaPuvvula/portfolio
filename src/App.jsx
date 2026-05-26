export default function App() {
  return (
    <div className="min-h-screen bg-[#f6f7fb] text-slate-800">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#f6f7fb]/80 border-b border-slate-200">

        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

          <h1 className="text-2xl font-semibold tracking-wide">
            Harshitha
          </h1>

          <div className="hidden md:flex items-center gap-8 text-[15px] font-medium text-slate-600">

            <a href="#projects" className="hover:text-blue-600 transition">
              Projects
            </a>

            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>

            <a href="#certifications" className="hover:text-blue-600 transition">
              Certifications
            </a>

            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>

          </div>

        </div>

      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}
        <div>

          <p className="uppercase tracking-[0.25em] text-blue-600 text-sm font-semibold mb-6">
            Computer Science Student
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8 text-slate-900">
            Building practical applications with AI, cloud, and modern web technologies.
          </h1>

          <p className="text-slate-600 text-xl leading-9 mb-10 max-w-2xl">
            Interested in solving real-world problems through projects,
            continuous learning, and hands-on development experience.
          </p>

          <div className="flex flex-wrap gap-5">

            <a
              href="#projects"
              className="bg-slate-900 hover:bg-slate-800 transition text-white px-8 py-4 rounded-2xl shadow-sm"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="bg-white border border-slate-300 hover:border-slate-500 transition px-8 py-4 rounded-2xl"
            >
              Download Resume
            </a>

          </div>

          {/* Socials */}
          <div className="flex gap-5 mt-10">

            <a
              href="https://github.com/HarshithaPuvvula"
              target="_blank"
              className="bg-white border border-slate-200 px-6 py-3 rounded-xl hover:shadow-md transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/harshitha-puvvula-653793343/"
              target="_blank"
              className="bg-white border border-slate-200 px-6 py-3 rounded-xl hover:shadow-md transition"
            >
              LinkedIn
            </a>

          </div>

        </div>

        {/* Right Card */}
        <div className="bg-white border border-slate-200 rounded-[30px] p-10 shadow-sm">

          <h2 className="text-2xl font-semibold mb-8">
            Skills
          </h2>

          <div className="flex flex-wrap gap-4">

            <span className="skill">React</span>
            <span className="skill">JavaScript</span>
            <span className="skill">Python</span>
            <span className="skill">Node.js</span>
            <span className="skill">MongoDB</span>
            <span className="skill">AWS</span>
            <span className="skill">REST APIs</span>
            <span className="skill">AI</span>

          </div>

          <div className="mt-10 p-6 rounded-2xl bg-slate-100">

            <p className="text-slate-600 leading-8">
              Focused on building meaningful projects while improving technical
              and problem-solving skills through continuous learning.
            </p>

          </div>

        </div>

      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-7xl mx-auto px-8 py-24"
      >

        <div className="mb-16">

          <p className="uppercase tracking-[0.25em] text-blue-600 text-sm font-semibold mb-4">
            Projects
          </p>

          <h2 className="text-4xl font-bold">
            Selected Work
          </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Project 1 */}
          <div className="bg-white border border-slate-200 rounded-[30px] p-8 shadow-sm hover:shadow-md transition">

            <div className="h-52 rounded-3xl bg-gradient-to-br from-slate-100 to-blue-100 mb-8 flex items-center justify-center">

              <h3 className="text-2xl font-semibold text-center px-6">
                Predictive Battery Swapping Scheduling Using AI
              </h3>

            </div>

            <p className="text-slate-600 leading-8 mb-8">
              AI-powered scheduling system designed to optimize EV battery
              swapping operations using intelligent prediction systems and
              real-time operational data.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">

              <span className="skill">Python</span>
              <span className="skill">REST APIs</span>
              <span className="skill">AI</span>

            </div>

            <a
              href="https://github.com/HarshithaPuvvula/Predictive-Battery-Swapping-Scheduling-Using-AI"
              target="_blank"
              className="text-blue-600 font-medium"
            >
              View Repository →
            </a>

          </div>

          {/* Project 2 */}
          <div className="bg-white border border-slate-200 rounded-[30px] p-8 shadow-sm hover:shadow-md transition">

            <div className="h-52 rounded-3xl bg-gradient-to-br from-slate-100 to-purple-100 mb-8 flex items-center justify-center">

              <h3 className="text-2xl font-semibold text-center px-6">
                TaskPilot AI
              </h3>

            </div>

            <p className="text-slate-600 leading-8 mb-8">
              Productivity assistant focused on intelligent task management,
              organization, and improving user productivity through AI-powered features.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">

              <span className="skill">React</span>
              <span className="skill">Node.js</span>
              <span className="skill">MongoDB</span>

            </div>

            <a
              href="https://github.com/HarshithaPuvvula/taskpilot-ai"
              target="_blank"
              className="text-blue-600 font-medium"
            >
              View Repository →
            </a>

          </div>

        </div>

      </section>

      {/* About */}
      <section
        id="about"
        className="bg-white py-24 border-y border-slate-200"
      >

        <div className="max-w-5xl mx-auto px-8">

          <p className="uppercase tracking-[0.25em] text-blue-600 text-sm font-semibold mb-4">
            About
          </p>

          <h2 className="text-4xl font-bold mb-12">
            About Me
          </h2>

          <div className="text-slate-600 text-xl leading-10">

            I'm a Computer Science student at KL University with strong
            interest in AI applications, cloud technologies, and modern
            web development.

            <br /><br />

            I enjoy building practical projects, solving real-world
            problems, and continuously improving my technical and
            problem-solving skills through hands-on learning.

            <br /><br />

            Currently focused on strengthening development skills,
            exploring AI-powered systems, and gaining practical
            experience through modern technologies.

          </div>

        </div>

      </section>

      {/* Certifications */}
      <section
        id="certifications"
        className="max-w-7xl mx-auto px-8 py-24"
      >

        <p className="uppercase tracking-[0.25em] text-blue-600 text-sm font-semibold mb-4">
          Certifications
        </p>

        <h2 className="text-4xl font-bold mb-16">
          Certifications & Learning
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">

            <h3 className="text-2xl font-semibold mb-5">
              AWS Certified Cloud Practitioner
            </h3>

            <p className="text-slate-600 leading-8">
              Learned AWS cloud concepts, services, pricing,
              and cloud security fundamentals.
            </p>

          </div>

          <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">

            <h3 className="text-2xl font-semibold mb-5">
              Oracle Generative AI Professional
            </h3>

            <p className="text-slate-600 leading-8">
              Explored generative AI concepts, LLMs,
              prompt engineering, and Oracle AI technologies.
            </p>

          </div>

          <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">

            <h3 className="text-2xl font-semibold mb-5">
              Automation Anywhere Advanced Professional
            </h3>

            <p className="text-slate-600 leading-8">
              Learned automation workflows, RPA concepts,
              and intelligent automation systems.
            </p>

          </div>

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-slate-900 text-white py-24"
      >

        <div className="max-w-4xl mx-auto px-8 text-center">

          <h2 className="text-4xl font-bold mb-8">
            Let’s Connect
          </h2>

          <p className="text-slate-300 text-xl leading-9 mb-12">
            Open to internships, collaborations, and opportunities
            to learn and grow through real-world experience.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <a
              href="mailto:2300031564cse1@gmail.com"
              className="bg-white text-slate-900 hover:bg-slate-200 transition px-8 py-4 rounded-2xl"
            >
              Email Me
            </a>

            <a
              href="https://github.com/HarshithaPuvvula"
              target="_blank"
              className="border border-slate-500 hover:border-white transition px-8 py-4 rounded-2xl"
            >
              GitHub
            </a>

          </div>

        </div>

      </section>

    </div>
  );
}