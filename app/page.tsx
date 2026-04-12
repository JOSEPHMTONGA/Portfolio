"use client"

import type React from "react"

import { motion } from "framer-motion"
import {
  Download,
  ExternalLink,
  Mail,
  Linkedin,
  Briefcase,
  Code2,
  Phone,
  MapPin,
  Moon,
  Sun,
  X,
  Github,
  Menu,
} from "lucide-react"
import { useState, useEffect } from "react"
import AnimatedBackground from "@/components/animated-background"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const [isDark, setIsDark] = useState(false)
  const [showEmailDialog, setShowEmailDialog] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false) // Added state for mobile menu
  const [floatingPosition, setFloatingPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [emailForm, setEmailForm] = useState({
    email: "",
    company: "",
    subject: "",
    message: "",
  })
  const [currentTime, setCurrentTime] = useState<Date | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "skills", "experience", "projects", "contact"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    // Set initial time after component mounts to avoid hydration mismatch
    setCurrentTime(new Date())

    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragOffset({
      x: e.clientX - floatingPosition.x,
      y: e.clientY - floatingPosition.y,
    })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    setFloatingPosition({
      x: e.clientX - dragOffset.x,
      y: e.clientY - dragOffset.y,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    const touch = e.touches[0]
    setDragOffset({
      x: touch.clientX - floatingPosition.x,
      y: touch.clientY - floatingPosition.y,
    })
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    const touch = e.touches[0]
    setFloatingPosition({
      x: touch.clientX - dragOffset.x,
      y: touch.clientY - dragOffset.y,
    })
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  const handleDownloadResume = () => {
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Joseph_Mtonga_Resume.pdf"
    link.click()
  }

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault()
    // Create mailto link with form data
    const mailtoLink = `mailto:Josephmtonga981@gmail.com?subject=${encodeURIComponent(emailForm.subject)}&body=${encodeURIComponent(
      `From: ${emailForm.email}\nCompany: ${emailForm.company}\n\n${emailForm.message}`,
    )}`
    window.location.href = mailtoLink
    setShowEmailDialog(false)
    setEmailForm({ email: "", company: "", subject: "", message: "" })
  }

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  }

  const workExperience = [
    {
      title: "Specialist Training Simulators",
      company: "Kansanshi Mining Plc",
      date: "January 2026 - Current",
      image: "/training_specialist_simulator.png",
      duties: [
        "Conducted data analysis to support decision-making and improve operational performance.",
        "Ensure that all the appliances are up to date and functional",
        "Complete the checklist before starting work to ensure its functional",
        "Switching the simulators on once in a while when not in use.",
        "Troubleshooting the fault computers to ensure they are functional."
      ],
    },

    {
      title: "Intern Training and Development - Content Development",
      company: "Kansanshi Mining Plc",
      date: "March 2025 - December 2025",
      image: "/e-learning-online-course-development-with-storylin.jpg",
      duties: [
        "Designing and developing online courses using Storyline 360 (Procedures, Competencies, Compliances)",
        "Assigning courses to specific roles and ensuring courses are reviewed before publishing (INX Intuition)",
        "Creating user profiles and login credentials for training platform (INX Intuition & INX Moodle)",
        "Adding courses to specified roles and managing venue facilitation",
      ],
    },

    {
      title: "Software Developer",
      company: "CodeNet Developers",
      date: "2023 - 2024",
      image: "/software-developer-coding-on-computer-with-multipl.jpg",
      duties: [
        "Software design and development using modern frameworks",
        "Software testing and quality assurance",
        "Creating technical documentation including user manuals",
        "Collaboration and communication with team members on various projects",
      ],
    },
    {
      title: "Enumerator",
      company: "ZamStats",
      date: "August 2022 - September 2022",
      image: "/census-data-collection-survey-interviewer-with-tab.jpg",
      duties: [
        "Visited households and housing units to collect census information from residents",
        "Conducted interviews using census questionnaires and recorded responses accurately",
        "Ensured completed questionnaires were error-free and maintained data consistency",
        "Handled collected data with confidentiality and prepared follow-up visits for missing data",
      ],
    },
  ]

  const projects = [
    {
      title: "E-Learning Course Development",
      description:
        "Comprehensive online training courses with interactive elements, assessments, and progress tracking for mining industry procedures and compliance.",
      techStack: ["Storyline 360", "INX Intuition", "INX Moodle", "LMS"],
      image: "/elearning-course-development-interactive-training-modul.jpg",
      url: "#",
    },
    {
      title: "Data Analytics training",
      description:
        "I am undertaking a comprehensive data analytics training course, mastering tools like Power BI and SQL. I am developing the technical skills to transform complex datasets into clear, actionable business insights.",
      techStack: ["Database Design", "SQL", "Power BI", "Data Security"],
      image: "/database-management-system-with-tables-and-queries.jpg",
      url: "#",
    },
    {
      title: "Training Booking system",
      description:
        "I developed a streamlined booking system designed to simplify scheduling and improve efficiency. This solution automates the reservation process, reduces manual errors, and provides a seamless experience for all users.",
      image: "/training-platform-integration-lms-dashboard-interface.jpg",
      url: "#",
    },
    {
      title: "Documentation System",
      description:
        "Technical documentation platform for creating user manuals, training guides, and standard operating procedures.",
      image: "/technical-documentation-system-user-manual-interface.jpg",
      url: "#",
    },
    {
      title: "Venue Management System",
      description:
        "Computer lab management system for tracking equipment status, troubleshooting issues, and maintaining training venue checklists.",
      techStack: ["Data Entry", "Record Keeping", "Troubleshooting", "Reporting"],
      image: "/venue-management-computer-lab-equipment-tracking.jpg",
      url: "#",
    },
    {
      title: "Census Data Collection",
      description:
        "Mobile data collection application for conducting household surveys with offline capabilities and data validation.",
      techStack: ["Data Collection", "Data Validation", "Mobile Forms", "Quality Control"],
      image: "/census-mobile-data-collection-app-survey-form.jpg",
      url: "#",
    },
  ]

  const skills = [
    {
      category: "Technical Skills",
      items: [
        "Web Design and Development",
        "Database Development",
        "Software Testing",
        "E-Learning Development (Storyline 360)",
        "LMS Management (INX Intuition, INX Moodle)",
      ],
    },
    {
      category: "Administrative Skills",
      items: [
        "Strong Administrative Skills",
        "Data Entry",
        "Good Record Keeping",
        "Technical Documentation",
        "User Profile Management",
      ],
    },
    {
      category: "Soft Skills",
      items: [
        "Fast Learner",
        "Accommodative to New Skills",
        "Collaboration and Communication",
        "Problem Solving",
        "Attention to Detail",
      ],
    },
  ]

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-gray-900" : "bg-stone-50"}`}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <AnimatedBackground isDark={isDark} />

      <div className="relative z-10">
        {/* Navigation */}
        <nav
          className={`fixed top-0 left-0 right-0 backdrop-blur-md z-50 border-b transition-colors ${isDark ? "bg-gray-800/80 border-gray-700" : "bg-white/80 border-gray-200"
            }`}
        >
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-center md:justify-between">
            {/* Menu button for mobile */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className={`md:hidden absolute left-6 p-2 rounded-lg transition-colors ${isDark ? "text-white hover:bg-gray-700" : "text-gray-900 hover:bg-gray-100"
                }`}
            >
              <Menu size={24} />
            </button>

            {/* Navigation items - centered on mobile, left on desktop */}
            <div className="hidden md:flex items-center gap-8">
              {["home", "skills", "experience", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${activeSection === section
                    ? isDark
                      ? "text-white font-semibold"
                      : "text-gray-900 font-semibold"
                    : isDark
                      ? "text-gray-300 hover:text-white"
                      : "text-gray-600 hover:text-gray-900"
                    }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Centered navigation text for mobile */}
            <div className="md:hidden text-sm font-semibold">
              {isDark ? "text-white" : "text-gray-900"}
            </div>

            {/* Theme toggle on desktop only */}
            <button
              onClick={() => setIsDark(!isDark)}
              className={`hidden md:flex p-2 rounded-lg transition-colors ${isDark ? "bg-gray-700 text-yellow-400 hover:bg-gray-600" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          {/* Mobile menu dropdown */}
          {showMobileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`md:hidden border-t ${isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}
            >
              <div className="px-6 py-4 space-y-3">
                {["home", "skills", "experience", "projects", "contact"].map((section) => (
                  <button
                    key={section}
                    onClick={() => {
                      scrollToSection(section)
                      setShowMobileMenu(false)
                    }}
                    className={`block w-full text-left capitalize py-2 transition-colors ${activeSection === section
                      ? isDark
                        ? "text-white font-semibold"
                        : "text-gray-900 font-semibold"
                      : isDark
                        ? "text-gray-300 hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                      }`}
                  >
                    {section}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </nav>

        {/* Floating dark/light mode toggle for mobile */}
        <div
          className="md:hidden fixed bottom-8 right-8 z-40 cursor-grab active:cursor-grabbing"
          style={{
            transform: `translate(${floatingPosition.x}px, ${floatingPosition.y}px)`,
            transition: isDragging ? "none" : "transform 0.2s ease-out",
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <motion.button
            onClick={() => setIsDark(!isDark)}
            className={`p-3 rounded-full shadow-lg transition-colors ${isDark ? "bg-gray-700 text-yellow-400 hover:bg-gray-600" : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
              }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
          </motion.button>
        </div>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUpVariants} transition={{ duration: 0.6 }}>
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="/professional-headshot-portrait-joseph-mtonga.jpg"
                  alt="Joseph Mtonga"
                  className="w-40 h-40 rounded-full mx-auto object-cover shadow-lg border-4 border-white"
                />
              </motion.div>
              <motion.div
                className={`mb-8 flex flex-col items-center gap-3`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div
                  className={`font-mono text-5xl md:text-6xl font-bold tracking-wider px-8 py-4 rounded-2xl shadow-lg ${isDark
                    ? "bg-gradient-to-br from-gray-800 to-gray-900 text-green-400 shadow-green-500/20"
                    : "bg-gradient-to-br from-white to-gray-50 text-gray-900 shadow-gray-300/50"
                    }`}
                >
                  {currentTime ? formatTime(currentTime) : "--:--:--"}
                </div>
                <div className={`text-lg font-medium tracking-wide ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {currentTime ? formatDate(currentTime) : "Loading..."}
                </div>
              </motion.div>
              <h1
                className={`text-5xl md:text-6xl font-bold mb-6 text-balance ${isDark ? "text-white" : "text-gray-900"}`}
              >
                Hi, I'm <span className={isDark ? "text-gray-300" : "text-gray-700"}>Joseph Mtonga</span>
              </h1>
              <p
                className={`text-xl md:text-2xl mb-4 max-w-2xl mx-auto text-balance ${isDark ? "text-gray-300" : "text-gray-600"}`}
              >
                Specialist Training, Simulators,<br />
                Software Developer & Content Development Specialist with hands-on experience in e-learning, and technical documentation.
              </p>
              <div
                className={`flex items-center justify-center gap-6 mb-8 ${isDark ? "text-gray-300" : "text-gray-600"}`}
              >
                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  <span>Solwezi, Zambia</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={18} />
                  <span>+260 777289489 /</span>
                  <span>+260 765701105</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  onClick={() => scrollToSection("projects")}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 ${isDark ? "bg-white text-gray-900 hover:bg-gray-100" : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Work
                </motion.button>
                <motion.button
                  onClick={handleDownloadResume}
                  className={`px-6 py-3 rounded-lg font-semibold border-2 transition-all hover:scale-105 flex items-center justify-center gap-2 ${isDark
                    ? "bg-gray-800 text-white border-white hover:bg-gray-700"
                    : "bg-white text-gray-900 border-gray-900 hover:bg-gray-50"
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Download size={20} />
                  Download Resume
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className={`py-20 px-6 ${isDark ? "bg-gray-800/50" : "bg-white/50"}`}>
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-12">
                <Code2 className={isDark ? "text-white" : "text-gray-900"} size={32} />
                <h2 className={`text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Skills</h2>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {skills.map((skillGroup, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`rounded-xl p-6 border ${isDark ? "bg-gray-900 border-gray-700" : "bg-[#FAFAF9] border-gray-200"
                    }`}
                >
                  <h3 className={`text-xl font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
                    {skillGroup.category}
                  </h3>
                  <ul className="space-y-3">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <li
                        key={skillIndex}
                        className={`flex items-start gap-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}
                      >
                        <span className={`mt-1 ${isDark ? "text-gray-500" : "text-gray-400"}`}>•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Work Experience Section */}
        <section id="experience" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-12">
                <Briefcase className={isDark ? "text-white" : "text-gray-900"} size={32} />
                <h2 className={`text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Work Experience</h2>
              </div>
            </motion.div>

            <div className="space-y-12">
              {workExperience.map((job, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative pl-8 border-l-2 ${isDark ? "border-gray-600" : "border-gray-300"}`}
                >
                  <div
                    className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full ${isDark ? "bg-white" : "bg-gray-900"}`}
                  />
                  <div
                    className={`rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow ${isDark ? "bg-gray-800" : "bg-white"
                      }`}
                  >
                    <img
                      src={job.image || "/placeholder.svg"}
                      alt={job.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <h3 className={`text-2xl font-bold mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                      {job.title}
                    </h3>
                    <div className={isDark ? "text-gray-300" : "text-gray-600"}>{job.company}</div>
                    <div className={`text-sm mb-4 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{job.date}</div>
                    <ul className="space-y-2">
                      {job.duties.map((duty, dutyIndex) => (
                        <li key={dutyIndex} className={`flex gap-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                          <span className={isDark ? "text-gray-500 mt-1" : "text-gray-400 mt-1"}>•</span>
                          <span>{duty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className={`py-20 px-6 ${isDark ? "bg-gray-800/50" : "bg-white/50"}`}>
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-12">
                <Code2 className={isDark ? "text-white" : "text-gray-900"} size={32} />
                <h2 className={`text-4xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Projects</h2>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`rounded-xl p-6 hover:shadow-lg transition-all hover:scale-105 border ${isDark ? "bg-gray-900 border-gray-700" : "bg-[#FAFAF9] border-gray-200"
                    }`}
                >
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className={`text-xl font-bold mb-3 ${isDark ? "text-white" : "text-gray-900"}`}>
                    {project.title}
                  </h3>
                  <p className={`mb-4 text-sm leading-relaxed text-justify ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack?.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`text-xs px-3 py-1 rounded-full border ${isDark
                          ? "bg-gray-800 text-gray-200 border-gray-600"
                          : "bg-white text-gray-700 border-gray-300"
                          }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 font-semibold hover:gap-3 transition-all ${isDark ? "text-white" : "text-gray-900"
                      }`}
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariants}
              transition={{ duration: 0.6 }}
            >
              <h2 className={`text-4xl font-bold mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>Get In Touch</h2>
              <p
                className={`text-xl mb-12 max-w-2xl mx-auto text-balance ${isDark ? "text-gray-300" : "text-gray-600"}`}
              >
                I'm always open to new opportunities and collaborations. Feel free to reach out!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <motion.button
                  onClick={() => setShowEmailDialog(true)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg transition-all hover:scale-105 border ${isDark
                    ? "bg-white text-gray-900 border-white hover:bg-gray-100"
                    : "bg-white text-gray-900 border-gray-300 hover:bg-gray-50 shadow-sm"
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Mail size={18} />
                  Email Me
                </motion.button>
                <motion.a
                  href="tel:+260777289489"
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border transition-all hover:scale-105 ${isDark
                    ? "bg-white text-gray-900 border-white hover:bg-gray-100"
                    : "bg-white text-gray-900 border-gray-300 hover:bg-gray-50 shadow-sm"
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone size={18} />
                  Call Me
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/joseph-mtonga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border transition-all hover:scale-105 ${isDark
                    ? "bg-white text-gray-900 border-white hover:bg-gray-100"
                    : "bg-white text-gray-900 border-gray-300 hover:bg-gray-50 shadow-sm"
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Linkedin size={18} />
                  LinkedIn
                </motion.a>
                <motion.a
                  href="https://github.com/josephmtonga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg border transition-all hover:scale-105 ${isDark
                    ? "bg-white text-gray-900 border-white hover:bg-gray-100"
                    : "bg-white text-gray-900 border-gray-300 hover:bg-gray-50 shadow-sm"
                    }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Github size={18} />
                  GitHub
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className={`py-8 px-6 border-t text-center ${isDark ? "bg-gray-800/50 border-gray-700" : "bg-white/50 border-gray-200"
            }`}
        >
          <p>© 2025 Joseph Mtonga. All rights reserved.</p>
        </footer>
      </div>

      {/* Email Dialog */}
      {showEmailDialog && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowEmailDialog(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`rounded-xl p-6 max-w-md w-full ${isDark ? "bg-gray-800" : "bg-white"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Send me a message</h3>
              <button
                onClick={() => setShowEmailDialog(false)}
                className={`p-2 rounded-lg transition-colors ${isDark ? "hover:bg-gray-700 text-gray-300" : "hover:bg-gray-100 text-gray-600"
                  }`}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmitEmail} className="space-y-4">
              <div>
                <label className={`block mb-1 text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={emailForm.email}
                  onChange={(e) => setEmailForm({ ...emailForm, email: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border transition-colors ${isDark
                    ? "bg-gray-700 border-gray-600 text-white focus:border-white"
                    : "bg-white border-gray-300 text-gray-900 focus:border-gray-900"
                    }`}
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className={`block mb-1 text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Company
                </label>
                <input
                  type="text"
                  value={emailForm.company}
                  onChange={(e) => setEmailForm({ ...emailForm, company: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border transition-colors ${isDark
                    ? "bg-gray-700 border-gray-600 text-white focus:border-white"
                    : "bg-white border-gray-300 text-gray-900 focus:border-gray-900"
                    }`}
                  placeholder="Your Company"
                />
              </div>
              <div>
                <label className={`block mb-1 text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={emailForm.subject}
                  onChange={(e) => setEmailForm({ ...emailForm, subject: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg border transition-colors ${isDark
                    ? "bg-gray-700 border-gray-600 text-white focus:border-white"
                    : "bg-white border-gray-300 text-gray-900 focus:border-gray-900"
                    }`}
                  placeholder="Project Inquiry"
                />
              </div>
              <div>
                <label className={`block mb-1 text-sm font-medium ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Message
                </label>
                <textarea
                  required
                  value={emailForm.message}
                  onChange={(e) => setEmailForm({ ...emailForm, message: e.target.value })}
                  rows={4}
                  className={`w-full px-4 py-2 rounded-lg border transition-colors ${isDark
                    ? "bg-gray-700 border-gray-600 text-white focus:border-white"
                    : "bg-white border-gray-300 text-gray-900 focus:border-gray-900"
                    }`}
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${isDark ? "bg-white text-gray-900 hover:bg-gray-100" : "bg-gray-900 text-white hover:bg-gray-800"
                  }`}
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}
