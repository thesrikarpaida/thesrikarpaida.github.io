import React, { useState } from 'react';
import { Github, Linkedin, Mail, Shield, Lock, Terminal, Database, Cloud, Award, ExternalLink, Menu, X } from 'lucide-react';

export default function CyberPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sample data - replace with your actual information
  const profile = {
    name: "Srikar Paida",
    title: "Cybersecurity Professional",
    tagline: "Cybersecurity Engineer | Active CTF Player",
    email: "spaida@terpmail.umd.edu",
    github: "thesrikarpaida",
    linkedin: "srikarpaida"
  };

  // const about = `Experienced cybersecurity professional with 2+ years specializing in binary exploitation, reverse engineering, and security operations. Passionate about identifying and mitigating security risks, conducting thorough security audits, and implementing defensive strategies to protect critical infrastructure. Actively participating in CTFs in a diverse range of domains including pwn, forensics, OSINT, binary exploitation and reverse engineering.`;

  const about = `Greetings, individuals. I am Srikar Paida, a curious individual in the domain of cybersecurity, always asking questions, always solving CTF challenges, always trying to understand everything I can. Forever learning, building, breaking, building again, having no idea what I'm doing (like everyone else). 
  I love binary exploitation, reverse engineering, and forensics.`;

  const experience = [
    {
      role: "Lead Cybersecurity Engineer",
      company: "Resilience Inc.",
      period: "Dec 2025 - Present",
      points: [
        "Lead the cybersecurity engineering team, driving vulnerability management programs, coordinating cross-functional remediation, and mentoring junior engineers.",
        "Oversee penetration testing engagements and security posture improvements across the organization."
      ]
    },
    {
      role: "Cybersecurity Engineer",
      company: "Resilience Inc.",
      period: "July 2025 - Nov 2025",
      points: [
        "Executed vulnerability scanning and web application penetration testing using Nessus, OWASP ZAP, and manual techniques to identify flaws such as injection issues, misconfigurations, and insecure authentication, and worked with engineering teams to validate and remediate findings.",
        "Produced detailed vulnerability reports outlining severity, business impact, and remediation timelines, and collaborated with stakeholders to track and verify patching and risk reduction."
      ]
    },
    {
      role: "LLM Security Researcher",
      company: "Handshake LLC, MOVE Program",
      period: "Sep 2025 - Nov 2025",
      points: [
        "Trained and fine-tuned large language models on graduate-level, reasoning-intensive cybersecurity problems.",
        "Evaluated model reasoning quality and iterated on training approaches, including CTF-style problem solving, contributing to the advancement of AI-assisted security tooling. "
      ]
    },
    {
      role: "Graduate Teaching Assistant",
      company: "University of Maryland, College Park",
      period: "Jan 2025 - May 2025",
      points: [
        "Mentored and instructed undergraduate students in core cybersecurity concepts, along with detailed working knowledge of cybersecurity frameworks such as HIPAA, CCPA, CPRA and GDPR, addressing questions and organizing in-class hands-on activities.",
        "Refined course content by facilitating discussions and collaborating with the professor, ensuring coverage of critical topics and effective application of theoretical concepts to real-world scenarios."
      ]
    },
    {
      role: "Software Engineer",
      company: "Integral Ad Science",
      period: "Apr 2022 - Jul 2023",
      points: [
        "Resolved critical codebase vulnerabilities identified through Cybeats SCA/SBOM platform and SonarQube, contributing to the organization’s vulnerability management and secure development lifecycle.",
        "Achieved a 6% faster response in resolving priority incidents by serving as the SME for API macro mapping. ",
        "Enhanced team productivity and reduced new hire integration time by developing standardized, secure onboarding documentation that streamlined onboarding processes for the entire organization",
        "Improved the client-facing dashboard performance by implementing Agile methodology and enhancing the UI and backend features of the prime application of the organization resulting in 3% increase in customer satisfaction.",
        "Modernized the client-facing dashboard application by migrating the UI tech stack from AngularJS to ReactJS, resulting in improved performance and maintainability."
      ]
    },
    {
      role: "Cybersecurity Analyst",
      company: "Capgemini",
      period: "Aug 2021 - Mar 2022",
      points: [
        "Managed end-to-end deployment process for a mission-critical energy management system by coordinating with cross-functional teams and resources to ensure successful production releases every time.",
        "Conducted comprehensive vulnerability assessments and security checks on production systems, documenting findings with risk ratings and remediation recommendations.",
        "Delivered detailed vulnerability reports to stakeholders on a regular basis, enabling risk-informed prioritization of security improvements and ensuring proactive issue resolution."
      ]
    },
    {
      role: "Security Researcher",
      company: "IIIT Allahabad",
      period: "May 2019 - Jul 2019",
      points: [
        "Performed comprehensive research on Public Key Encryption in Cryptography, focusing on developing more efficient algorithms.",
        "Contributed to the field of cryptography by authoring and publishing a research paper, and presenting findings at the IEEE CICT-2019 conference, leading to broader dissemination and recognition of improved cryptographic methods."
      ]
    }
  ];

  const projects = [
    {
      title: "Windows-based Command-and-Control Framework",
      description: "A C2 framework with a FastAPI server with HTTP channels and a lightweight C agent targeting Windows machines for modular command execution and exfiltration of information.",
      tech: ["Python", "C", "Windows", "FastAPI"],
      link: "https://github.com/thesrikarpaida/Spaghetti-The-C2-Framework"
    },
    {
      title: "StructIQ - AI Construction Tracker",
      description: "Built a VLM-powered video analysis system (FastAPI + React + Three.js + OpenCV + Claude Vision) for construction site monitoring; designed per-frame structured JSON VLM inference and mul-metric smart frame selection pipeline.",
      tech: ["Python", "FastAPI", "React", "Three.js", "OpenCV", "Claude Vision"],
      link: "https://github.com/HavishKolavennu/StructIQ"
    },
    {
      title: "Web Server in Assembly",
      description: "A mini HTTP web server written entirely in x64 Assembly language that handles GET and POST requests.",
      tech: ["x64 Assembly", "Linux", "Sockets"],
      link: "https://github.com/thesrikarpaida/Web-Server-In-Assembly"
    },
    {
      title: "Penetration Testing Enterprise Systems",
      description: "Identified and documented critical vulnerabilities by executing black-box penetration testing on Windows and Linux systems, producing comprehensive technical and executive-level reports that enabled stakeholders to understand and mitigate key security risks.",
      tech: ["Kali Linux", "Metasploit", "Nmap", "Other Pentesting tools"]
    }
  ];

  const skills = {
    "Security Tools": ["Metasploit", "Burp Suite", "Wireshark", "Nmap", "OWASP ZAP"],
    "Reverse Engineering Tools": ["GDB", "Ghidra", "IDA Free", "Binary Ninja", "x64 Assembly"],
    "Programming": ["Python", "Bash", "C", "Assembly", "Java", "SQL"],
    "Platforms & Tools": ["Linux", "Windows", "Docker", "LXC/LXD", "Git", "Jira", "Confluence"],
    // "Frameworks": ["MITRE ATT&CK", "NIST", "ISO 27001", "OWASP Top 10"]
  };

  const certifications = [
    // { name: "OSCP", full: "Offensive Security Certified Professional", year: "2026" },
    { name: "SANS GFACT", full: "GIAC Foundational Cybersecurity Technologies", year: "2026" },
    { name: "Security+", full: "CompTIA Security+", year: "2024" },
    { name: "eJPT", full: "eLearn Junior Penetration Tester", year: "2024" },
    { name: "GSEC*", full: "GIAC Security Essentials (pursuing)", year: "2026" },
    { name: "GCIH*", full: "GIAC Certified Incident Handler (pursuing)", year: "2026" }
  ];

  const ctfAchievements = [
  {
    competition: "UMD Startup Shell x Ironsite",
    rank: "Top 10",
    description: "StructIQ - VLM-powered construction site monitoring system"
  },
  {
    competition: "BSides NoVA 2025 CTF",
    rank: "2nd place",
    description: "Team: RandomHackers2"
  },
  {
    competition: "Amazon x WiCyS CTF 2025",
    rank: "7th place",
    description: ""
  },
  {
    competition: "SANS x WiCyS CTF 2025",
    rank: "Top 10",
    description: ""
  },
  {
    competition: "WiCyS x SANS Scholarship 2025",
    rank: "Recipient",
    description: "Awarded to the top 65 cybersecurity professionals globally, recognizing outstanding performance in the SANS x WiCyS CTF and commitment"
  }
];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200" style={{ fontFamily: 'Share Tech Mono, monospace' }}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/90 backdrop-blur-sm border-b border-slate-800 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="font-mono text-emerald-400 text-lg flex items-center gap-2">
              <Terminal size={20} />
              <span className="hidden sm:inline">{profile.name}</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8 text-sm">
              <a href="#about" className="hover:text-emerald-400 transition-colors">about</a>
              <a href="#experience" className="hover:text-emerald-400 transition-colors">experience</a>
              <a href="#projects" className="hover:text-emerald-400 transition-colors">projects</a>
              <a href="#skills" className="hover:text-emerald-400 transition-colors">skills</a>
              <a href="#achievements" className="hover:text-emerald-400 transition-colors">achievements</a>
              <a href="/blog" className="text-emerald-400 hover:text-ruby-400 transition-colors">blog</a>
              <a href="#contact" className="hover:text-emerald-400 transition-colors">contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-slate-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pt-4 pb-2 flex flex-col gap-3 text-sm">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">about</a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">experience</a>
              <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">projects</a>
              <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">skills</a>
              <a href="#achievements" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">achievements</a>
              <a href="/blog" onClick={() => setMobileMenuOpen(false)} className="text-ruby-400 hover:text-emerald-400 transition-colors">blog</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-4 flex items-center gap-2 text-emerald-400 text-sm">
            <Shield size={16} />
            <span>security professional</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-normal mb-6 text-slate-100" style={{ fontFamily: 'Audiowide, sans-serif' }}>
            {profile.name}
          </h1>
          <p className="text-xl sm:text-2xl text-slate-400 mb-8 font-normal">
            {profile.tagline}
          </p>
          <div className="flex gap-4 flex-wrap">
            <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer" 
               className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded transition-colors">
              <Github size={18} />
              <span className="text-sm">GitHub</span>
            </a>
            <a href={`https://linkedin.com/in/${profile.linkedin}`} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded transition-colors">
              <Linkedin size={18} />
              <span className="text-sm">LinkedIn</span>
            </a>
            <a href={`mailto:${profile.email}`}
               className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded transition-colors">
              <Mail size={18} />
              <span className="text-sm">Contact</span>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-normal mb-8 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; hello there!</h2>
          <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
            {about}
          </p>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-normal mb-12 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; experience</h2>
          <div className="space-y-12">
            {experience.map((job, idx) => (
              <div key={idx} className="border-l-2 border-slate-700 pl-6">
                <h3 className="text-2xl font-semibold mb-1 text-slate-100">{job.role}</h3>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                  <p className="text-emerald-400 font-mono">{job.company}</p>
                  <p className="text-slate-500 font-mono text-sm">{job.period}</p>
                </div>
                <ul className="space-y-2">
                  {job.points.map((point, i) => (
                    <li key={i} className="text-slate-300 flex gap-3">
                      <span className="text-emerald-400 mt-1">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-900 p-6 rounded border border-slate-800 hover:border-emerald-400/50 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-slate-100">{project.title}</h3>
                  {project.link && project.link !== '#' && (
                    <a href={project.link} className="text-slate-400 hover:text-emerald-400 transition-colors">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
                <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded font-mono">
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
      <section id="skills" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; skills</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-xl font-semibold mb-4 text-slate-100">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-800 text-slate-300 rounded text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Achievements Section */}
      <section id="achievements" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-normal mb-12 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; certifications & achievements</h2>
          
          {/* Certifications */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
              <Award size={20} className="text-emerald-400" />
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="bg-slate-800 p-4 rounded border border-slate-700">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-emerald-400 font-semibold">{cert.name}</span>
                    <span className="text-slate-500 text-sm">{cert.year}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{cert.full}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTF & Competitions */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
              <Shield size={20} className="text-emerald-400" />
              CTFs
            </h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Regular participant in Capture The Flag (CTF) competitions, focusing on diverse topics like binary exploitation, reverse engineering, forensics, OSINT and web challenges.
            </p>
            <div className="space-y-4">
              <div className="space-y-4">
                {ctfAchievements.map((achievement, idx) => (
                  <div key={idx} className="bg-slate-900 p-4 rounded border border-slate-800">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <span className="text-lg font-semibold text-slate-100">{achievement.competition}</span>
                      <span className="text-emerald-400 font-mono text-sm">{achievement.rank}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 font-mono text-emerald-400">&gt; get in touch</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            I'm always open to discussing security projects, collaboration opportunities, or potential roles. Feel free to reach out.
          </p>
          <a href={`mailto:${profile.email}`} 
             className="inline-flex items-center gap-2 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 rounded text-lg font-mono transition-colors">
            <Mail size={20} />
            Send Message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto text-center text-slate-500 font-mono text-sm">
          <p>Built with React & Tailwind CSS • Deployed on GitHub Pages</p>
          <p className="mt-2">© 2025 {profile.name}</p>
        </div>
      </footer>
    </div>
  );
}
