import React, { useState } from 'react';
import { Menu, X, ExternalLink, Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-900/95 backdrop-blur z-50 border-b border-blue-500/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              SA
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-300"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-gray-300 hover:text-cyan-400 hover:bg-slate-800/50 rounded transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 p-1">
              <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center text-4xl font-bold">
                SA
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Sahil Aslam
          </h1>
          <p className="text-2xl text-gray-300 mb-6">Mechanical Engineer</p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Specializing in QA/QC, fabrication, and structural erection with expertise in industrial projects
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
          >
            Get In Touch
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 border-t border-blue-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className="bg-slate-800/50 backdrop-blur p-8 rounded-lg border border-blue-500/20">
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              Experienced Mechanical Engineer with expertise in Quality Assurance and Quality Control for industrial fabrication and structural erection projects. Proven track record of ensuring compliance with international standards and delivering high-quality outcomes.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Skilled in inspection protocols, documentation, NDT coordination, and cross-functional team management in fast-paced industrial environments.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 border-t border-blue-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur p-8 rounded-lg border border-blue-500/20 hover:border-cyan-400/40 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-cyan-400">QC Engineer – Piping & Structural</h3>
                  <p className="text-gray-300 mt-2">Hajee A.P. Bava Construction Co. | Reliance Industries Limited (RIL)</p>
                </div>
                <span className="text-sm bg-blue-500/20 px-4 py-1 rounded-full text-blue-300">6 Months</span>
              </div>
              <p className="text-gray-400 mb-4">Jamnagar, Gujarat, India</p>
              <ul className="space-y-2 text-gray-300">
                <li className="flex gap-2"><span className="text-cyan-400">•</span>Performed QA/QC inspections for piping and structural fabrication & erection activities</li>
                <li className="flex gap-2"><span className="text-cyan-400">•</span>Conducted fit-up, welding visual inspection, joint preparation, and dimensional checks</li>
                <li className="flex gap-2"><span className="text-cyan-400">•</span>Ensured compliance with ASME, AWS, IS standards and project specifications</li>
                <li className="flex gap-2"><span className="text-cyan-400">•</span>Verified material traceability, MTCs, heat numbers, and identification</li>
                <li className="flex gap-2"><span className="text-cyan-400">•</span>Coordinated inspections with Client/Consultant and managed NCRs</li>
                <li className="flex gap-2"><span className="text-cyan-400">•</span>Maintained comprehensive QA/QC documentation and handover dossiers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 border-t border-blue-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Key Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Refinery Piping System',
                desc: 'QA/QC for complex piping network fabrication and erection'
              },
              {
                title: 'Structural Steel Erection',
                desc: 'Inspection and quality assurance for large-scale structural components'
              },
              {
                title: 'Welding Quality Management',
                desc: 'Comprehensive welding inspection and documentation protocols'
              },
              {
                title: 'Material Traceability Systems',
                desc: 'Implementation of material tracking and verification procedures'
              }
            ].map((project, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-blue-500/20 hover:border-cyan-400/40 transition-all hover:scale-105">
                <h3 className="text-xl font-bold text-cyan-400 mb-2">{project.title}</h3>
                <p className="text-gray-300">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 border-t border-blue-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { cat: 'QA/QC', skills: ['Visual Inspection (VT)', 'Dimensional Checks', 'NDT Coordination', 'NCR Management'] },
              { cat: 'Standards', skills: ['ASME', 'AWS', 'IS Codes', 'API Standards'] },
              { cat: 'Technical', skills: ['CAD Interpretation', 'Welding Processes', 'Material Science', 'Project Management'] }
            ].map((group, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur p-6 rounded-lg border border-blue-500/20">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">{group.cat}</h3>
                <ul className="space-y-2">
                  {group.skills.map((skill, i) => (
                    <li key={i} className="text-gray-300 flex items-center gap-2">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>{skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 border-t border-blue-500/20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to discuss your next project or explore opportunities? Let's connect!
          </p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="sahilaslamhussain4@gmail.com" className="bg-blue-500 hover:bg-blue-600 p-4 rounded-lg transition-colors">
              <Mail size={24} />
            </a>
            <a href="https://www.linkedin.com/in/sahil-aslam-633662299/" className="bg-blue-500 hover:bg-blue-600 p-4 rounded-lg transition-colors">
              <Linkedin size={24} />
            </a>
           
          </div>
          <p className="text-gray-400"> sahilaslamhussain4@gmail.com|  +91 7700805526 </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-500/20 py-8 px-4 text-center text-gray-400">
        <p>© 2024 Sahil Aslam. All rights reserved.</p>
      </footer>
    </div>
  );
}