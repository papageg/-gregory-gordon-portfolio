import React from 'react'
import SnakeGame from './components/SnakeGame'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-slate-800">
              Gregory Gordon
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#portfolio" className="text-slate-600 hover:text-indigo-600 transition">Portfolio</a>
              <a href="#accomplishments" className="text-slate-600 hover:text-indigo-600 transition">Accomplishments</a>
              <a href="#contact" className="text-slate-600 hover:text-indigo-600 transition">Contact</a>
              <a href="#snake" className="text-slate-600 hover:text-indigo-600 transition">Snake</a>
            </div>
            <a
              href="mailto:gregory.gordon@email.com"
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              Get in Touch
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-20 lg:py-28 text-center">
          <p className="text-indigo-600 font-semibold mb-4 uppercase tracking-wider text-sm">
            Web Development Professional
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Hi, I'm Gregory Gordon
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            I build modern, responsive web applications that are fast, accessible, and a joy to use.
            Full-stack development, clean code, and thoughtful design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#portfolio"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
            >
              View My Work
            </a>
            <a
              href="mailto:gregory.gordon@email.com"
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-slate-50 transition border-2 border-indigo-600"
            >
              Email Me
            </a>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="bg-white py-20">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
              Portfolio
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-xl mx-auto">
              A selection of projects I've built. Click through to see more.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <article className="rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition group">
                <div className="h-48 bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center group-hover:scale-105 transition">
                  <span className="text-4xl text-indigo-600 font-bold opacity-50">03</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Project Title</h3>
                  <p className="text-slate-600 text-sm">
                    Brief description of the project, technologies used, and your role.
                  </p>
                </div>
              </article>
              <article className="rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition group">
                <div className="h-48 bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center group-hover:scale-105 transition">
                  <span className="text-4xl text-indigo-600 font-bold opacity-50">02</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Project Title</h3>
                  <p className="text-slate-600 text-sm">
                    Brief description of the project, technologies used, and your role.
                  </p>
                </div>
              </article>
              <article className="rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl transition group">
                <div className="h-48 bg-gradient-to-br from-indigo-100 to-indigo-200 flex items-center justify-center group-hover:scale-105 transition">
                  <span className="text-4xl text-indigo-600 font-bold opacity-50">01</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Project Title</h3>
                  <p className="text-slate-600 text-sm">
                    Brief description of the project, technologies used, and your role.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Accomplishments Section */}
        <section id="accomplishments" className="py-20">
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-center text-slate-900 mb-4">
              Accomplishments
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-xl mx-auto">
              Highlights of my experience, certifications, and achievements.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-slate-900">Certification / Award</h3>
                </div>
                <p className="text-slate-600 text-sm">
                  Add your certifications, courses completed, or awards here.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-slate-900">Experience Highlight</h3>
                </div>
                <p className="text-slate-600 text-sm">
                  Notable roles, companies, or projects you're proud of.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-slate-900">Achievement</h3>
                </div>
                <p className="text-slate-600 text-sm">
                  Metrics, milestones, or outcomes from your work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Email Section */}
        <section id="contact" className="bg-indigo-600 py-20">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-xl mx-auto">
              Have a project in mind? I'd love to hear from you. Send me an email and I'll get back to you soon.
            </p>
            <a
              href="mailto:gregory.gordon@email.com"
              className="inline-flex items-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-slate-100 transition shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              gregory.gordon@email.com
            </a>
          </div>
        </section>

        <SnakeGame />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="font-semibold text-white mb-2">Gregory Gordon</p>
          <p className="text-sm mb-4">Web Development Professional</p>
          <a
            href="mailto:gregory.gordon@email.com"
            className="text-indigo-400 hover:text-indigo-300 transition"
          >
            gregory.gordon@email.com
          </a>
          <div className="border-t border-slate-800 mt-8 pt-8 text-sm">
            <p>&copy; {new Date().getFullYear()} Gregory Gordon. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
