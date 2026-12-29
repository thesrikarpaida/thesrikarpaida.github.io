import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Shield, Lock, Terminal, Database, Cloud, Award, ExternalLink, Menu, X, GraduationCap } from 'lucide-react';

const roles = [
  "Cybersecurity Professional",
  "Software Security Engineer",
  "AI/LLM Security Researcher"
];

export default function CyberPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Typewriter effect for the role badge
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let delay = isDeleting ? 30 : 40;
    if (!isDeleting && displayText === current) {
      delay = 2000; // pause on the completed word
    } else if (isDeleting && displayText === "") {
      delay = 250; // brief pause before next word
    }
    const timeout = setTimeout(() => {
      if (!isDeleting && displayText === current) {
        setIsDeleting(true);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((roleIndex + 1) % roles.length);
      } else {
        setDisplayText(
          isDeleting
            ? current.slice(0, displayText.length - 1)
            : current.slice(0, displayText.length + 1)
        );
      }
    }, delay);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  // Sample data - replace with your actual information
  const profile = {
    name: "Srikar Paida",
    title: "Cybersecurity Professional",
    tagline: "Forever building, breaking, and learning | Active CTF Player",
    email: "hi@srikarpaida.dev",
    github: "thesrikarpaida",
    linkedin: "srikarpaida"
  };

  // const about = `Experienced cybersecurity professional with 2+ years specializing in binary exploitation, reverse engineering, and security operations. Passionate about identifying and mitigating security risks, conducting thorough security audits, and implementing defensive strategies to protect critical infrastructure. Actively participating in CTFs in a diverse range of domains including pwn, forensics, OSINT, binary exploitation and reverse engineering.`;

  const about = `Greetings, individuals. I am Srikar Paida, a curious engineer who lives at the intersection of building and breaking. I write software, break applications, do CTFs, and I bring a security mindset to everything I ship. Always asking questions, solving CTF challenges, trying to understand everything I can. Forever learning, building, breaking, building again, having no idea what I'm doing (like everyone else).
  I love binary exploitation, reverse engineering, and forensics.`;

  type ExperienceEntry = {
    role?: string;
    company: string;
    period: string;
    points?: string[];
    roles?: { role: string; period: string; points: string[] }[];
  };

  const experience: ExperienceEntry[] = [
    {
      role: "Prompt Engineer",
      company: "Handshake LLC",
      period: "Sep 2025 - Jul 2026",
      points: [
        "Performed prompt engineering across a range of model-training projects, designing, iterating on, and validating prompts to elicit correct, well-reasoned model behavior.",
        "Worked on projects built around open-source GitHub repositories, training models on those codebases so they could interpret reported issues and implement working, verifiable fixes.",
        "Trained and fine-tuned large language models on AI/ML and security research papers, and on graduate-level, reasoning-intensive problems.",
        "Crafted adversarial questions and prompts designed to stress-test models and deliberately induce failure, surfacing reasoning failure modes and safety boundary violations.",
        "Built repeatable evaluation harnesses to measure model reasoning quality and iterate on training approaches."
      ]
    },
    {
      company: "Resilience Inc.",
      period: "July 2025 - July 2026",
      roles: [
        {
          role: "Lead Cybersecurity Engineer",
          period: "Dec 2025 - Jul 2026",
          points: [
            "Led the cybersecurity engineering team, driving vulnerability management programs, coordinating cross-functional remediation, and mentoring junior engineers.",
            "Oversaw penetration testing engagements and security posture improvements across the organization.",
            "Managed end-to-end patching workflows using CVSS-based prioritization and structured triage documentation, reducing unresolved critical findings.",
            "Produced detailed vulnerability reports outlining remediation timelines, exploitation contexts, and risk ratings for engineering stakeholders and executive leadership."
          ]
        },
        {
          role: "Cybersecurity Engineer",
          period: "July 2025 - Nov 2025",
          points: [
            "Executed web application penetration testing using BurpSuite, OWASP ZAP, Nessus, and manual techniques, targeting injection flaws, misconfigurations, and insecure API endpoints.",
            "Validated and reproduced vulnerabilities using CVSS-based prioritization and structured triage documentation.",
            "Produced detailed vulnerability reports outlining severity, business impact, and remediation timelines, and collaborated with engineering teams to verify patching and risk reduction."
          ]
        }
      ]
    },
    {
      role: "Graduate Teaching Assistant",
      company: "University of Maryland, College Park",
      period: "Jan 2025 - May 2025",
      points: [
        "Mentored and instructed undergraduate students in core cybersecurity concepts, security tooling, and regulatory compliance frameworks including HIPAA, CCPA, CPRA, and GDPR.",
        "Organized and led hands-on lab sessions translating theoretical concepts into practical, real-world application.",
        "Refined course content by facilitating discussions and collaborating with the professor, ensuring curriculum alignment with current industry standards."
      ]
    },
    // {
    //   role: "Grader",
    //   company: "University of Maryland, College Park",
    //   period: "Aug 2024 - Dec 2024",
    //   points: [
    //     "Evaluated and graded student submissions for cybersecurity coursework."
    //   ]
    // },
    {
      role: "Software Engineer",
      company: "Integral Ad Science",
      period: "Apr 2022 - Jul 2023",
      points: [
        "Reduced priority incident response time by 6% by serving as SME for API macro mapping, using systematic triage and root cause analysis to resolve recurring failure patterns.",
        "Improved platform security and code quality by identifying and resolving critical codebase vulnerabilities via Cybeats SCA/SBOM and SonarQube, contributing to a secure SDLC.",
        "Led the migration of the primary client-facing dashboard from AngularJS to ReactJS, improving performance and maintainability and resulting in a 3% increase in customer satisfaction scores.",
        "Developed standardized, secure onboarding documentation that streamlined integration for new engineers.",
        "Collaborated with cross-functional engineering and product teams across multiple time zones to coordinate feature releases and align on API integrations."
      ]
    },
    {
      role: "Cybersecurity Analyst",
      company: "Capgemini",
      period: "Aug 2021 - Mar 2022",
      points: [
        "Managed end-to-end deployment process for a mission-critical energy management system, coordinating with cross-functional teams to ensure successful production releases.",
        "Conducted comprehensive vulnerability assessments on production systems, delivering risk-rated reports to enable proactive prioritization of security improvements.",
        "Delivered detailed vulnerability reports to stakeholders on a regular basis, enabling risk-informed prioritization and ensuring proactive issue resolution."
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
      title: "mcp-hayabusa - AI-Driven DFIR & Detection Coverage",
      description: "MCP server exposing Hayabusa EVTX forensics and a 4,965-rule Sigma knowledge base to an AI assistant, with ATT&CK coverage rollup across 332 techniques and a sandboxed subprocess choke point.",
      tech: ["Python", "FastMCP", "MCP", "Sigma", "MITRE ATT&CK", "Hayabusa", "pytest"],
      link: "https://github.com/thesrikarpaida/mcp-hayabusa"
    },
    {
      title: "DIGEST - Automated Security Intel Feed",
      description: "Weekly-running GitHub Actions pipeline that aggregates offensive-security RSS feeds, deduplicates them, and uses an LLM to summarize, tag and severity-rate each item into a published feed.",
      tech: ["Python", "GitHub Actions", "LLM", "Jekyll", "RSS", "Automation"],
      link: "https://rm-fr.dev/digest/"
    },
    {
      title: "Windows-based Command-and-Control Framework",
      description: "Built a custom C2 framework from scratch in Python and C: a FastAPI server with HTTP channels and a lightweight Windows C agent for modular command execution and data exfiltration.",
      tech: ["Python", "C", "FastAPI", "Windows"],
      link: "https://github.com/thesrikarpaida/Spaghetti-The-C2-Framework"
    },
    {
      title: "Penetration Testing Enterprise Systems",
      description: "Identified and documented critical vulnerabilities by executing black-box penetration testing on Windows and Linux systems, producing comprehensive technical and executive-level reports that enabled stakeholders to understand and mitigate key security risks.",
      tech: ["Kali Linux", "Metasploit", "Nmap", "Other Pentesting tools"]
    },
    {
      title: "Web Server in Assembly",
      description: "A functional HTTP web server written entirely in x64 Assembly, handling GET and POST requests via raw socket calls. A study in protocol-level systems programming.",
      tech: ["x64 Assembly", "Linux", "Sockets"],
      link: "https://github.com/thesrikarpaida/Web-Server-In-Assembly"
    },
    {
      title: "StructIQ - AI Construction Tracker",
      description: "Full-stack VLM-powered video analysis system (FastAPI + React + Three.js + OpenCV + Claude Vision) for construction site monitoring; designed per-frame structured JSON inference and a multi-metric smart frame selection pipeline.",
      tech: ["Python", "FastAPI", "React", "Three.js", "OpenCV", "Claude Vision"],
      link: "https://github.com/HavishKolavennu/StructIQ"
    }
  ];

  const skillGroups = {
    "Engineering": {
      "Languages": ["Python", "C", "Java", "SQL", "Bash", "Assembly (x64)"],
      "Web & Software Development": ["ReactJS", "AngularJS", "FastAPI", "Three.js", "OpenCV", "REST APIs"],
      "Platforms & DevOps": ["Linux", "Windows", "Docker", "LXC/LXD", "Git", "Agile", "Jira", "Confluence", "Tailscale"],
      "AI / LLM": ["LLM Adversarial Evaluation", "Reasoning Failure Analysis", "LLM Fine-tuning", "VLM Inference Pipelines", "Prompt engineering", "MCP server development", "FastMCP"]
    },
    "Security": {
      "Offensive Security": ["Penetration Testing", "Vulnerability Management", "C2 Development", "Reverse Engineering", "Binary Exploitation"],
      "Incident Response & Forensics": ["Threat Analysis", "Intrusion Pattern Recognition", "CTF Forensics", "Incident Triage"],
      "Security & RE Tools": ["Burp Suite", "Metasploit", "Nmap", "Wireshark", "OWASP ZAP", "Nessus", "GDB", "Ghidra", "IDA Free", "Binary Ninja"]
    }
  };

  const certifications = [
    // { name: "OSCP", full: "Offensive Security Certified Professional", year: "2026" },
    {
      name: "SANS GCIH",
      full: "GIAC Certified Incident Handler",
      year: "2026",
      badge: "https://images.credly.com/images/c3e2745b-2f30-4e6b-9290-f7557a705181/image.png",
      link: "https://www.credly.com/badges/a7dc7edc-8e99-4409-b295-bfcc90912df9/public_url"
    },
    {
      name: "SANS GSEC",
      full: "GIAC Security Essentials Certification",
      year: "2026",
      badge: "https://images.credly.com/images/8e6bde54-8a33-4ec0-9d70-90fcde581bcf/image.png",
      link: "https://www.credly.com/badges/f2ab3a56-45c5-40a5-a977-0cecb1cfa744/public_url"
    },
    {
      name: "SANS GFACT",
      full: "GIAC Foundational Cybersecurity Technologies",
      year: "2026",
      badge: "https://images.credly.com/images/2d9b3293-9295-4ac3-a326-1bb7013225a4/image.png",
      link: "https://www.credly.com/badges/615987d7-b26a-49ec-b0de-a286ebd7008b/public_url"
    },
    {
      name: "Security+",
      full: "CompTIA Security+",
      year: "2024",
      badge: "https://images.credly.com/images/80d8a06a-c384-42bf-ad36-db81bce5adce/blob",
      link: "https://www.credly.com/badges/59cff5d2-c43e-46b0-bf2d-097e210d2913/public_url"
    },
    {
      name: "eJPT",
      full: "eLearn Junior Penetration Tester",
      year: "2024",
      badge: "https://pdf.ms.credential.net/badge/image?env=production&credential=n76145vs",
      link: "https://www.credential.net/40b38e6c-8236-4b6f-b4b9-ab6f4f7f0c43"
    }
  ];

  const ctfAchievements = [
  {
    competition: "WiCyS Mid-Atlantic CTF 2026",
    rank: "1st place",
    description: ""
  },
  {
    competition: "Bloomberg x WiCyS CTF 2026",
    rank: "2nd place",
    description: ""
  },
  {
    competition: "SANS Core NetWars Tournament - North America 2026",
    rank: "Top 5",
    description: ""
  },
  {
    competition: "SANS Core NetWars 12 (Debut, 2026)",
    rank: "Top 10",
    description: ""
  },
  {
    competition: "SANS Core NetWars August 2026",
    rank: "Top 5",
    description: ""
  },
  {
    competition: "Tenable x AWS CTF 2026",
    rank: "Top 10",
    description: ""
  },
  {
    competition: "UMD Startup Shell x Ironsite Hackathon",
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

  const education = [
    {
      school: "University of Maryland, College Park",
      degree: "Master of Engineering (M.Eng.), Cybersecurity Engineering",
      period: "Aug 2023 - May 2025",
      detail: "GPA: 4.0"
    },
    {
      school: "Indian Institute of Information Technology, Design and Manufacturing, Jabalpur",
      degree: "Bachelor of Technology (B.Tech.), Computer Science",
      period: "2017 - 2021",
      detail: ""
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
              <a href="#achievements" className="hover:text-emerald-400 transition-colors">achievements</a>
              <a href="#skills" className="hover:text-emerald-400 transition-colors">skills</a>
              <a href="#education" className="hover:text-emerald-400 transition-colors">education</a>
              <a href="/digest" className="text-emerald-400 hover:text-red-500 transition-colors">digest</a>
              <a href="https://blog.srikarpaida.dev" className="text-red-500 hover:text-emerald-400 transition-colors">blog</a>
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
              <a href="#achievements" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">achievements</a>
              <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">skills</a>
              <a href="#education" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">education</a>
              <a href="/digest" onClick={() => setMobileMenuOpen(false)} className="text-emerald-400 hover:text-red-500 transition-colors">digest</a>
              <a href="https://blog.srikarpaida.dev" onClick={() => setMobileMenuOpen(false)} className="text-red-500 hover:text-emerald-400 transition-colors">blog</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-emerald-400 transition-colors">contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-4 flex items-center gap-2 text-emerald-400 text-sm min-h-[1.5rem]">
            <Shield size={16} className="shrink-0" />
            <span>{displayText}<span className="animate-pulse">█</span></span>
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
                {job.roles ? (
                  <>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
                      <h3 className="text-2xl font-semibold text-emerald-400">{job.company}</h3>
                      <p className="text-slate-500 text-sm">{job.period}</p>
                    </div>
                    <div className="space-y-6 border-l-2 border-slate-800 pl-6 ml-1">
                      {job.roles.map((sub, j) => (
                        <div key={j} className="relative">
                          <span className="absolute -left-[31px] top-2 w-2.5 h-2.5 rounded-full bg-emerald-400" />
                          <h4 className="text-xl font-semibold mb-1 text-slate-100">{sub.role}</h4>
                          <p className="text-slate-500 text-sm mb-3">{sub.period}</p>
                          <ul className="space-y-2">
                            {sub.points.map((point, i) => (
                              <li key={i} className="text-slate-300 flex gap-3">
                                <span className="text-emerald-400 mt-1">▹</span>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-2xl font-semibold mb-1 text-slate-100">{job.role}</h3>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4">
                      <p className="text-emerald-400">{job.company}</p>
                      <p className="text-slate-500 text-sm">{job.period}</p>
                    </div>
                    <ul className="space-y-2">
                      {job.points.map((point, i) => (
                        <li key={i} className="text-slate-300 flex gap-3">
                          <span className="text-emerald-400 mt-1">▹</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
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
                    <span key={i} className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Achievements Section */}
      <section id="achievements" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-normal mb-12 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; certifications & achievements</h2>

          {/* Certifications */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
              <Award size={20} className="text-emerald-400" />
              Certifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {certifications.map((cert, idx) => {
                const inner = (
                  <div className="bg-slate-800 p-4 rounded border border-slate-700 hover:border-emerald-400/50 transition-colors flex flex-col items-center text-center h-full">
                    {cert.badge ? (
                      <img
                        src={cert.badge}
                        alt={cert.full}
                        className="w-24 h-24 object-contain mb-3"
                      />
                    ) : (
                      <div className="w-24 h-24 mb-3 rounded-full border-2 border-dashed border-slate-600 flex items-center justify-center">
                        <Lock size={26} className="text-slate-600" />
                      </div>
                    )}
                    <span className="text-emerald-400 font-semibold text-sm">{cert.name}</span>
                    <p className="text-slate-400 text-xs mt-1 leading-snug">{cert.full}</p>
                    <span className="text-slate-500 text-xs mt-2 font-mono">
                      {cert.pursuing ? "In Progress" : cert.year}
                    </span>
                  </div>
                );
                return cert.link ? (
                  <a key={idx} href={cert.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                    {inner}
                  </a>
                ) : (
                  <div key={idx} className="h-full">{inner}</div>
                );
              })}
            </div>
          </div>

          {/* Professional Recognition */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6 text-slate-100 flex items-center gap-2">
              <Award size={20} className="text-emerald-400" />
              Professional Recognition
            </h3>
            <a
              href="https://www.credly.com/badges/8bb0938f-d7bf-4071-a85b-4b3ca69684c8/public_url"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-5 bg-slate-800 p-5 rounded border border-slate-700 hover:border-emerald-400/50 transition-colors"
            >
              <img
                src="https://images.credly.com/images/efd77bd2-ab34-4323-b427-47b3e7136029/image.png"
                alt="GIAC Advisory Board"
                className="w-24 h-24 object-contain shrink-0"
              />
              <div>
                <span className="text-emerald-400 font-semibold">GIAC Advisory Board</span>
                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                  Member of the GIAC Advisory Board, a distinction earned through top-tier performance on GIAC certification exams.
                </p>
              </div>
            </a>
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
                      <span className="text-emerald-400 text-sm">{achievement.rank}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; skills</h2>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 mb-12">
            {Object.entries(skillGroups).map(([group, categories]) => (
              <div key={group}>
                <h3 className="text-lg text-emerald-400 mb-6 pb-2 border-b border-slate-800">{group}</h3>
                <div className="space-y-6">
                  {Object.entries(categories).map(([category, items]) => (
                    <div key={category}>
                      <h4 className="text-base font-semibold mb-3 text-slate-100">{category}</h4>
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
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-normal mb-12 font-mono text-emerald-400" style={{ fontFamily: 'Audiowide, sans-serif' }}>&gt; education</h2>
          <div className="space-y-8">
            {education.map((edu, idx) => (
              <div key={idx} className="border-l-2 border-slate-700 pl-6">
                <div className="flex items-start gap-2 mb-1">
                  <GraduationCap size={20} className="text-emerald-400 mt-1 shrink-0" />
                  <h3 className="text-xl font-semibold text-slate-100">{edu.school}</h3>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                  <p className="text-emerald-400 text-sm">{edu.degree}</p>
                  <p className="text-slate-500 text-sm">{edu.period}</p>
                </div>
                {edu.detail && <p className="text-slate-400 text-sm mt-1">{edu.detail}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-emerald-400">&gt; get in touch</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            I'm always open to discussing software engineering and security projects, collaboration opportunities, or potential roles. Feel free to reach out.
          </p>
          <a href={`mailto:${profile.email}`} 
             className="inline-flex items-center gap-2 px-8 py-3 bg-emerald-600 hover:bg-emerald-500 rounded text-lg transition-colors">
            <Mail size={20} />
            Send Message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto text-center text-slate-500 font-mono text-sm">
          <p>Built with React & Tailwind CSS • Deployed on GitHub Pages</p>
          <p className="mt-2">© 2026 {profile.name}</p>
        </div>
      </footer>
    </div>
  );
}
