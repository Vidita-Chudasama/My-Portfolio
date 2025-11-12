import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white text-slate-900 antialiased p-6">
      <header className="max-w-4xl mx-auto flex items-center justify-between py-6">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Vidita Chudasama</h2>
          <p className="text-sm text-slate-600">Software Developer • Backend</p>
        </div>
        <nav className="flex gap-3 items-center">
          <a href="#about" className="text-sm hover:underline">About</a>
          <a href="#experience" className="text-sm hover:underline">Experience</a>
          <a href="#skills" className="text-sm hover:underline">Skills</a>
          <a href="#contact" className="text-sm hover:underline">Contact</a>
          <a
            href="/assets/Vidita_Chudasama_Backend_Engineer.pdf"
            className="ml-3 inline-block px-3 py-2 border rounded-lg text-sm hover:bg-slate-100"
            download
          >
            Download Resume
          </a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* HERO */}
        <section className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <div className="flex flex-col gap-6">
            <div>
              <h1 className="text-2xl font-extrabold">Backend Developer</h1>
              <p className="text-slate-500 mt-1 text-sm">Ahmedabad, India</p>
              <p className="mt-3 text-slate-600">I'm a backend-focused software developer passionate about building clean, efficient, and scalable systems. I specialize in Python (Django, FastAPI) and love designing APIs and data-driven applications that make a tangible impact. My goal is to create backend solutions that are performant, maintainable, and developer-friendly.</p>

              <div className="mt-4 flex flex-wrap gap-2">
                <a href="https://www.linkedin.com/in/vidita-chudasama/" target="_blank" rel="noreferrer" className="text-sm py-1 px-3 border rounded-lg">LinkedIn</a>
                <a href="https://github.com/Vidita-Chudasama" target="_blank" rel="noreferrer" className="text-sm py-1 px-3 border rounded-lg">GitHub</a>
                <a href="mailto:viditachudasama@gmail.com" className="text-sm py-1 px-3 border rounded-lg">Email</a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mb-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold">About</h3>
            <p className="mt-3 text-slate-600">Backend Developer with 4+ years of experience building scalable web applications and RESTful APIs with Python (Django & FastAPI). Strong in database modeling, performance optimization, and third-party integrations. I focus on writing maintainable code, improving performance, and collaborating effectively across teams.</p>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mb-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold">Experience</h3>

            <div className="mt-4 space-y-4">
              <ExperienceItem
                title="Senior Software Engineer"
                company="Crest Data"
                dateRange="May 2024 – Present"
                bullets={[
                  'Leading backend architecture for a stock ticker analytics platform using Django & PostgreSQL, building REST APIs for real-time data processing',
                  'Designed scalable API endpoints reducing response latency by 35%',
                  'Integrated ServiceNow with external systems via custom APIs',
                ]}
              />

              <ExperienceItem
                title="Software Engineer E3"
                company="Crest Data"
                dateRange="May 2023 – Apr 2024"
                bullets={[
                  'Developed ELK → Splunk migration tool; automated dashboard and data transfer reducing manual workload by 60%',
                  'Proposed and implemented optimizations improving feature efficiency by 25%',
                ]}
              />

              <ExperienceItem
                title="Software Engineer E2"
                company="Crest Data"
                dateRange="May 2022 – Apr 2023"
                bullets={[
                  'Contributed to Netskope Cloud Exchange with Python plugins for cloud integrations',
                  'Enhanced plugin performance via async processing and optimized serialization',
                ]}
              />

              <ExperienceItem
                title="Software Engineer"
                company="Crest Data"
                dateRange="Jul 2021 – Apr 2022"
                bullets={[
                  'Built Azure Policy scripts and PowerBI dashboards for LinkedIn Guardrails and CE/PWN Dashboarding',
                ]}
              />

              <ExperienceItem
                title="Software Engineer Intern"
                company="Crest Data"
                dateRange="Jan 2021 – Jun 2021"
                bullets={['Assisted in backend API development and database design for an internal HRMS platform']}
              />
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mb-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold">Technical Skills</h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                'Python',
                'Django',
                'FastAPI',
                'Flask',
                'PostgreSQL',
                'MySQL',
                'MongoDB',
                'Redis',
                'Docker',
                'AWS',
                'Azure',
                'Pytest',
              ].map((s) => (
                <span key={s} className="px-3 py-1 border rounded-full text-sm">{s}</span>
              ))}
            </div>

            <h4 className="mt-6 font-medium">Core Competencies</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {['System Design', 'API Design', 'Performance Tuning', 'Integrations', 'Mentoring'].map((c) => (
                <span key={c} className="text-xs px-2 py-1 border rounded">{c}</span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mb-20">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold">Contact</h3>
            <p className="mt-2 text-slate-600">Email: <a className="text-sky-600 hover:underline" href="mailto:viditachudasama@gmail.com">viditachudasama@gmail.com</a></p>
            <p className="mt-1 text-slate-600">Phone: <a className="text-sky-600" href="tel:+919426069491">+91 94260 69491</a></p>

            <div className="mt-4">
              <p className="text-sm text-slate-500">Or reach out on</p>
              <div className="mt-2 flex gap-2">
                <a className="text-sm py-1 px-3 border rounded-lg" href="https://www.linkedin.com/in/vidita-chudasama/" target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="text-sm py-1 px-3 border rounded-lg" href="https://github.com/Vidita-Chudasama" target="_blank" rel="noreferrer">GitHub</a>
              </div>
            </div>

          </div>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto text-center text-xs text-slate-500 pb-8">
        Built with ❤️
      </footer>
    </div>
  );
}

function ExperienceItem({ title, company, dateRange, bullets }) {
  return (
    <div className="border-l-2 border-slate-100 pl-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="text-xs text-slate-500">{company}</div>
        </div>
        <div className="text-xs text-slate-400">{dateRange}</div>
      </div>
      <ul className="mt-2 list-disc list-inside text-sm text-slate-600">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}
