import { Menu, X, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const projects = [
    {
      title: 'Thermal Management System',
      description: 'Designed and optimized a heat dissipation system for industrial machinery, reducing operating temperature by 25%.',
      technologies: ['CAD', 'ANSYS', 'Thermodynamics'],
      image: '🌡️'
    },
    {
      title: 'Robotic Arm Mechanism',
      description: 'Developed a 6-DOF robotic arm with precision control systems for manufacturing applications.',
      technologies: ['Kinematics', 'AutoCAD', 'Control Systems'],
      image: '🤖'
    },
    {
      title: 'Fluid Dynamics Analysis',
      description: 'Conducted CFD analysis on hydraulic pump design to improve efficiency and reduce noise.',
      technologies: ['CFD', 'SOLIDWORKS', 'MATLAB'],
      image: '💧'
    },
    {
      title: 'Structural Optimization Project',
      description: 'Optimized structural design of aerospace components using FEA, achieving 15% weight reduction.',
      technologies: ['FEA', 'CATIA', 'Materials Science'],
      image: '✈️'
    }
  ];

  const skills = [
    { category: 'CAD Software', items: ['AutoCAD', 'SOLIDWORKS', 'CATIA', 'Fusion 360'] },
    { category: 'Analysis Tools', items: ['ANSYS', 'MATLAB', 'CFD', 'FEA'] },
    { category: 'Core Skills', items: ['Thermodynamics', 'Fluid Mechanics', 'Machine Design', 'Control Systems'] },
    { category: 'Soft Skills', items: ['Project Management', 'Team Leadership', 'Technical Writing', 'Problem Solving'] }
  ];

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-gray-950 bg-opacity-95 backdrop-blur z-50 border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Sahil Aslam
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['About', 'Projects', 'Skills', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyan-400 transition duration-300">
                  {item}
                </a>
              ))}
            </div>

            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              {['About', 'Projects', 'Skills', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="block py-2 hover:text-cyan-400">
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-6xl mb-6">⚙️</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Mechanical Engineer
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Designing innovative solutions through CAD, simulation, and advanced engineering principles. Specialized in thermal systems, robotics, and structural optimization.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#contact" className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-bold rounded-lg transition duration-300">
              Get In Touch
            </a>
            <a href="#projects" className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 font-bold rounded-lg transition duration-300">
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-lg text-gray-300 space-y-4">
              <p>
                I'm a passionate mechanical engineer with expertise in design, analysis, and optimization. With a strong foundation in thermodynamics, fluid mechanics, and materials science, I transform complex engineering challenges into elegant, efficient solutions.
              </p>
              <p>
                Throughout my career, I've worked on diverse projects ranging from industrial thermal management systems to aerospace structural optimization, always prioritizing innovation and precision.
              </p>
              <p>
                I'm proficient in industry-standard CAD and simulation tools, and I'm committed to continuous learning and staying current with emerging technologies in mechanical engineering.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-900 to-cyan-900 p-8 rounded-lg">
              <div className="space-y-4 text-gray-200">
                <div>
                  <h3 className="font-bold text-cyan-400 mb-2">Education</h3>
                  <p>B.Tech in Mechanical Engineering</p>
                </div>
                <div>
                  <h3 className="font-bold text-cyan-400 mb-2">Experience</h3>
                  <p>1+ years in mechanical design and analysis</p>
                </div>
                <div>
                  <h3 className="font-bold text-cyan-400 mb-2">Specialization</h3>
                  <p>Thermal systems, Robotics, Structural Optimization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-cyan-500 transition duration-300">
                <div className="text-5xl mb-4">{project.image}</div>
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-cyan-900 bg-opacity-30 text-cyan-300 text-sm rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bg-gray-950 border border-gray-800 rounded-lg p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-4">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-gradient-to-r from-blue-900 to-cyan-900 rounded-lg text-gray-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-950 to-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Let's Connect</h2>
          <p className="text-xl text-gray-300 mb-10">
            I'm open to collaboration, consulting, and exciting new projects.
          </p>
          <div className="flex gap-6 justify-center mb-12 flex-wrap">
            <a href="sahilaslamhussain4@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-bold rounded-lg transition duration-300">
              <Mail size={20} /> Email
            </a>
            <a href="https://www.linkedin.com/in/sahil-aslam-633662299/" className="flex items-center gap-2 px-6 py-3 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-gray-900 font-bold rounded-lg transition duration-300">
              <Linkedin size={20} /> LinkedIn
            </a>
          
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 py-8 px-4 text-center text-gray-400">
        <p>© 2026 Sahil Aslam. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;