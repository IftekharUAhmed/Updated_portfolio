import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050B14] text-slate-300 font-sans selection:bg-sky-500/30 overflow-x-hidden">
      {/* FontAwesome */}
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#050B14]/80 backdrop-blur-md border-b border-white/5 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="#" className="text-2xl font-bold tracking-tighter text-white">
            IFTI<span className="text-sky-400">.</span>
          </Link>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold tracking-wide">About</a>
            <a href="#skills" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold tracking-wide">Skills</a>
            <a href="#projects" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold tracking-wide">Projects</a>
            <a href="#contact" className="text-slate-400 hover:text-white transition-colors text-sm font-semibold tracking-wide">Contact</a>
          </div>
          <div className="flex gap-4 items-center">
            <a href="mailto:ifti43905@gmail.com" className="hidden md:inline-flex px-5 py-2 rounded-lg border border-white/10 hover:border-sky-400 hover:text-sky-400 transition-all text-sm font-medium">
              Hire Me
            </a>
            <a href="/resume.pdf" download="Iftekhar_Uddin_Ahmed_Resume.pdf" className="hidden md:inline-flex px-5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-sm font-medium text-white items-center gap-2">
              <i className="fas fa-download"></i> Resume
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-6 min-h-screen flex items-center relative max-w-7xl mx-auto">
        {/* Background glow similar to screenshot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-900/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        
        <div className="w-full grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 z-10">
            <h1 className="text-6xl md:text-7xl font-extrabold mb-2 tracking-tight text-white leading-tight">
              IFTEKHAR UDDIN <br/>
              <span className="text-sky-400">AHMED</span>
            </h1>
            <p className="text-xl text-slate-400 font-mono mb-8 border-l-2 border-sky-400 pl-4">
              Software Engineering Exp |
            </p>
            <p className="text-slate-400 mb-10 max-w-lg leading-relaxed text-lg">
              I build innovative, real-world solutions using C#, Python, and .NET Framework. Currently studying CSE at AIUB with a strong focus on Database Architecture and SQA.
            </p>
            
            {/* Zihan Style Hero Buttons */}
            <div className="flex flex-wrap gap-4 items-center">
              <a href="#projects" className="px-6 py-4 rounded-xl bg-white text-black hover:bg-slate-200 transition-colors font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
                View Projects <i className="fas fa-arrow-right -rotate-45"></i>
              </a>
              <a href="/resume.pdf" download="Iftekhar_Uddin_Ahmed_Resume.pdf" className="px-6 py-4 rounded-xl bg-[#111A2C] border border-white/10 hover:border-sky-400/50 transition-colors font-medium text-white flex items-center gap-3">
                <i className="fas fa-download text-sky-400"></i> Download Resume
              </a>
              <a href="mailto:ifti43905@gmail.com" className="px-6 py-4 rounded-xl bg-[#111A2C] border border-white/10 hover:border-sky-400/50 transition-colors font-medium text-white flex items-center gap-3">
                <i className="far fa-envelope text-slate-400"></i> Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 mt-10">
                <a href="https://github.com/IftekharUAhmed" target="_blank" className="text-slate-500 hover:text-white transition-colors text-xl"><i className="fab fa-github"></i></a>
                <a href="https://linkedin.com/in/iftekhar-uddin-ahmed-b75713266/" target="_blank" className="text-slate-500 hover:text-sky-400 transition-colors text-xl"><i className="fab fa-linkedin-in"></i></a>
                <a href="https://www.facebook.com/share/1ENmWqKbjv/" target="_blank" className="text-slate-500 hover:text-blue-500 transition-colors text-xl"><i className="fab fa-facebook"></i></a>
                <a href="https://www.instagram.com/ifti_a_56?igsh=MXB6cGtlZ2wyeDB6Yg==" target="_blank" className="text-slate-500 hover:text-pink-500 transition-colors text-xl"><i className="fab fa-instagram"></i></a>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative group w-72 h-72 md:w-96 md:h-96">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 border border-white/10 rounded-full animate-pulse z-0" style={{ transform: 'scale(1.1)' }}></div>
              <div className="absolute inset-0 border border-sky-500/20 rounded-full z-0" style={{ transform: 'scale(1.2)' }}></div>
              
              <div className="relative w-full h-full bg-[#111A2C] rounded-full overflow-hidden z-10 border-4 border-white/5 group-hover:border-sky-400/30 transition-colors duration-500 shadow-2xl shadow-sky-900/20">
                {/* YOUR IMAGE */}
                <Image 
                  src="/profile.jpg" 
                  alt="Iftekhar Uddin Ahmed" 
                  fill 
                  className="object-cover"
                />
              </div>
              
              {/* Floating Node points similar to Zihan's graph idea */}
              <div className="absolute top-10 right-10 w-4 h-4 bg-sky-400 rounded-full shadow-[0_0_15px_#38bdf8] z-20"></div>
              <div className="absolute bottom-20 left-10 w-3 h-3 bg-indigo-400 rounded-full shadow-[0_0_15px_#818cf8] z-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ZIHAN STYLE SKILLS SECTION */}
      <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Technical Skills</h2>
        
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Box 1: Programming & Web (Dark Card) */}
          <div className="bg-[#0B1121] border border-white/5 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-6 bg-sky-500 rounded-full"></div>
              <h3 className="text-xl font-bold text-white">Programming & Web</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Python */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fab fa-python text-3xl text-[#3776AB]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">PYTHON</span>
              </div>
              {/* C# */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <span className="text-3xl font-extrabold text-[#9B4F96]">C#</span>
                <span className="text-xs font-bold text-slate-300 tracking-wider">C#</span>
              </div>
              {/* Java */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fab fa-java text-3xl text-[#ED8B00]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">JAVA</span>
              </div>
              {/* C++ */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <span className="text-3xl font-extrabold text-[#00599C]">C++</span>
                <span className="text-xs font-bold text-slate-300 tracking-wider">C++</span>
              </div>
              {/* JavaScript */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fab fa-js text-3xl text-[#F7DF1E]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">JAVASCRIPT</span>
              </div>
              {/* PHP */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fab fa-php text-3xl text-[#777BB4]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">PHP</span>
              </div>
              {/* HTML5 */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fab fa-html5 text-3xl text-[#E34F26]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">HTML5</span>
              </div>
              {/* CSS3 */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fab fa-css3-alt text-3xl text-[#1572B6]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">CSS3</span>
              </div>
            </div>
          </div>

          {/* Box 2: Frameworks & Arch */}
          <div className="bg-[#0B1121] border border-white/5 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-6 bg-purple-500 rounded-full"></div>
              <h3 className="text-xl font-bold text-white">Frameworks & Arch.</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* .NET */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-cube text-3xl text-[#512BD4]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider text-center">.NET FRAMEW.</span>
              </div>
              {/* FastAPI */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-bolt text-3xl text-[#009688]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">FASTAPI</span>
              </div>
              {/* MVC */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-sitemap text-3xl text-slate-400"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">MVC PATTERN</span>
              </div>
              {/* Scrum */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-sync text-3xl text-green-500"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">SCRUM</span>
              </div>
              {/* Appium */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-mobile-alt text-3xl text-rose-500"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider text-center">APPIUM (SQT)</span>
              </div>
              {/* OOP */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-project-diagram text-3xl text-yellow-500"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">OOP</span>
              </div>
            </div>
          </div>

          {/* Box 3: Databases & Tools */}
          <div className="bg-[#0B1121] border border-white/5 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1.5 h-6 bg-teal-500 rounded-full"></div>
              <h3 className="text-xl font-bold text-white">Database & Tools</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Oracle */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-database text-3xl text-[#F80000]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">ORACLE DB</span>
              </div>
              {/* MySQL */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-database text-3xl text-[#4479A1]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">MYSQL</span>
              </div>
              {/* MS SQL */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-server text-3xl text-slate-300"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">MS SQL</span>
              </div>
              {/* VS Code */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-code text-3xl text-[#007ACC]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">VS CODE</span>
              </div>
              {/* Git/Github */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fab fa-github text-3xl text-white"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">GIT/GITHUB</span>
              </div>
              {/* Cisco PT */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-network-wired text-3xl text-[#049FD9]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider text-center">PACKET TRACER</span>
              </div>
              {/* Arduino */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-microchip text-3xl text-[#00979D]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider text-center">ARDUINO IDE</span>
              </div>
              {/* MATLAB */}
              <div className="bg-[#131C31] hover:bg-[#1A2642] border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center gap-3 transition-all">
                <i className="fas fa-square-root-alt text-3xl text-[#D9534F]"></i>
                <span className="text-xs font-bold text-slate-300 tracking-wider">MATLAB</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Key Projects</h2>

        <div className="space-y-12">
          
          {/* Project 1: Shop Management */}
          <div className="bg-[#0B1121] rounded-2xl overflow-hidden border border-white/5 shadow-xl hover:border-sky-400/30 transition-all duration-300 group">
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-2 relative h-64 md:h-auto bg-[#131C31] overflow-hidden flex items-center justify-center border-r border-white/5">
                 <i className="fas fa-store text-6xl text-slate-600 group-hover:scale-110 group-hover:text-sky-400/50 transition-all duration-500"></i>
              </div>
              <div className="md:col-span-3 p-10 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-3xl font-bold text-white group-hover:text-sky-400 transition-colors">Shop Management System</h3>
                    <p className="text-sky-400 font-mono text-sm mt-2">Desktop Application</p>
                  </div>
                  <div className="flex gap-4">
                    <a href="#" className="text-slate-400 hover:text-white transition-colors"><i className="fab fa-github text-2xl"></i></a>
                  </div>
                </div>
                
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Developed a comprehensive desktop application for inventory and sales tracking. Implemented automated billing processes and integrated secure login features with role-based access control.
                </p>

                <div className="flex flex-wrap gap-3 mt-auto">
                  <span className="px-4 py-1.5 bg-[#1A2642] text-sky-400 rounded-full text-xs font-bold tracking-wider">C#</span>
                  <span className="px-4 py-1.5 bg-[#1A2642] text-slate-300 rounded-full text-xs font-bold tracking-wider">.NET</span>
                </div>
              </div>
            </div>
          </div>

          {/* Project 2: University Portal */}
          <div className="bg-[#0B1121] rounded-2xl overflow-hidden border border-white/5 shadow-xl hover:border-sky-400/30 transition-all duration-300 group">
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-2 relative h-64 md:h-auto bg-[#131C31] overflow-hidden flex items-center justify-center border-r border-white/5 order-1 md:order-2 md:border-l md:border-r-0">
                 <i className="fas fa-terminal text-6xl text-slate-600 group-hover:scale-110 group-hover:text-sky-400/50 transition-all duration-500"></i>
              </div>
              <div className="md:col-span-3 p-10 flex flex-col justify-center order-2 md:order-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-3xl font-bold text-white group-hover:text-sky-400 transition-colors">University Portal Management</h3>
                    <p className="text-sky-400 font-mono text-sm mt-2">Command Line Interface</p>
                  </div>
                  <div className="flex gap-4">
                    <a href="#" className="text-slate-400 hover:text-white transition-colors"><i className="fab fa-github text-2xl"></i></a>
                  </div>
                </div>
                
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Created a CLI application successfully mimicking the core AIUB student portal. Engineered dedicated modules handling real-time student registration and an automated grade viewing system.
                </p>

                <div className="flex flex-wrap gap-3 mt-auto">
                  <span className="px-4 py-1.5 bg-[#1A2642] text-sky-400 rounded-full text-xs font-bold tracking-wider">PYTHON</span>
                  <span className="px-4 py-1.5 bg-[#1A2642] text-slate-300 rounded-full text-xs font-bold tracking-wider">CLI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Grid Layout for other projects */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            
            {/* VHC */}
            <div className="bg-[#0B1121] p-8 rounded-2xl border border-white/5 hover:border-sky-400/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full">
              <div className="flex justify-between items-center mb-6">
                <i className="far fa-folder-open text-4xl text-sky-400"></i>
                <a href="#" className="text-slate-400 hover:text-white"><i className="fab fa-github text-xl"></i></a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">Virtual Health Clinic (VHC)</h3>
              <p className="text-slate-400 text-sm mb-8 flex-grow leading-relaxed">
                Authored complete SRS document for a telemedicine system. Designed complex UML diagrams and defined HIPAA-compliant security protocols (SRE Project).
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-bold tracking-wider text-slate-500 bg-[#1A2642] px-3 py-1 rounded-full">UML</span>
                <span className="text-xs font-bold tracking-wider text-slate-500 bg-[#1A2642] px-3 py-1 rounded-full">SRS</span>
              </div>
            </div>

            {/* HAS */}
            <div className="bg-[#0B1121] p-8 rounded-2xl border border-white/5 hover:border-sky-400/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full">
              <div className="flex justify-between items-center mb-6">
                <i className="far fa-folder-open text-4xl text-sky-400"></i>
                <a href="#" className="text-slate-400 hover:text-white"><i className="fab fa-github text-xl"></i></a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">Smart Health Assistant (HAS)</h3>
              <p className="text-slate-400 text-sm mb-8 flex-grow leading-relaxed">
                Created comprehensive Test Plan (STP) and executed Unit and System testing utilizing Appium for automation and precise bug tracking (SQT Project).
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-bold tracking-wider text-slate-500 bg-[#1A2642] px-3 py-1 rounded-full">APPIUM</span>
                <span className="text-xs font-bold tracking-wider text-slate-500 bg-[#1A2642] px-3 py-1 rounded-full">QA TESTING</span>
              </div>
            </div>

            {/* Oracle DB */}
            <div className="bg-[#0B1121] p-8 rounded-2xl border border-white/5 hover:border-sky-400/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full">
              <div className="flex justify-between items-center mb-6">
                <i className="far fa-folder-open text-4xl text-sky-400"></i>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">Saloon Management</h3>
              <p className="text-slate-400 text-sm mb-8 flex-grow leading-relaxed">
                Designed a robust relational database system for managing appointments, organizing customer records, and efficient service tracking.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-bold tracking-wider text-sky-400 bg-sky-400/10 px-3 py-1 rounded-full">ORACLE SQL</span>
              </div>
            </div>

            {/* Weather App */}
            <div className="bg-[#0B1121] p-8 rounded-2xl border border-white/5 hover:border-sky-400/30 hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full">
              <div className="flex justify-between items-center mb-6">
                <i className="far fa-folder-open text-4xl text-sky-400"></i>
                <a href="#" className="text-slate-400 hover:text-white"><i className="fas fa-external-link-alt text-xl"></i></a>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">Weather App</h3>
              <p className="text-slate-400 text-sm mb-8 flex-grow leading-relaxed">
                Built a responsive web app that dynamically fetches and displays real-time weather data for specific global locations via REST APIs.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs font-bold tracking-wider text-slate-500 bg-[#1A2642] px-3 py-1 rounded-full">HTML/JS/PHP</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Education & Beyond Section */}
      <section id="education" className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Education Timeline */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-10 border-b border-white/5 pb-4">Education</h2>
            <div className="space-y-10 border-l-2 border-sky-900 ml-3">
              <div className="relative pl-8">
                <div className="absolute w-4 h-4 bg-sky-400 rounded-full -left-[9px] top-1 shadow-[0_0_15px_#38bdf8]"></div>
                <span className="text-sky-400 font-mono text-sm mb-2 block font-bold tracking-wider">2022 - PRESENT</span>
                <h3 className="text-2xl font-bold text-white mb-1">BSc in Computer Science & Engineering</h3>
                <h4 className="text-slate-400 font-medium mb-4">American International University-Bangladesh (AIUB)</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  <span className="text-slate-300 font-semibold">Major:</span> Software Engineering<br/><br/>
                  <span className="text-slate-300 font-semibold">Coursework:</span> Algorithms & Data Structures, OOP, Database, Programming with Python, .NET, Software Quality Testing, Software Requirement Engineering.
                </p>
              </div>

              <div className="relative pl-8 opacity-70">
                <div className="absolute w-4 h-4 bg-slate-700 rounded-full -left-[9px] top-1"></div>
                <span className="text-slate-500 font-mono text-sm mb-2 block font-bold tracking-wider">2021</span>
                <h3 className="text-xl font-bold text-white mb-1">HSC (Science)</h3>
                <h4 className="text-slate-400 text-sm">Moulavi Shamsul Karim College (Cumilla)</h4>
              </div>

              <div className="relative pl-8 opacity-70">
                <div className="absolute w-4 h-4 bg-slate-700 rounded-full -left-[9px] top-1"></div>
                <span className="text-slate-500 font-mono text-sm mb-2 block font-bold tracking-wider">2018</span>
                <h3 className="text-xl font-bold text-white mb-1">SSC (Science)</h3>
                <h4 className="text-slate-400 text-sm">Karerhat K.M High School (Chattogram)</h4>
              </div>
            </div>
          </div>

          {/* Activities */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-10 border-b border-white/5 pb-4">Beyond the Code</h2>
            <div className="space-y-6">
              
              <div className="bg-[#0B1121] p-8 rounded-2xl border border-white/5 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-sky-900/30 text-sky-400 rounded-xl flex items-center justify-center text-xl">
                    <i className="fas fa-users"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white">Leadership & Community</h3>
                </div>
                <ul className="text-slate-400 space-y-2 list-none">
                  <li><i className="fas fa-check text-sky-500/50 mr-3"></i><strong className="text-slate-200">Captain</strong>, CS Main Cricket Team (AIUB).</li>
                  <li><i className="fas fa-check text-sky-500/50 mr-3"></i>General Member at Office of Sports (AIUB).</li>
                  <li><i className="fas fa-check text-sky-500/50 mr-3"></i>Member of CBDC (Chhagalnaiya Blood Donors Club).</li>
                </ul>
              </div>

              <div className="bg-[#0B1121] p-8 rounded-2xl border border-white/5 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-900/30 text-yellow-500 rounded-xl flex items-center justify-center text-xl">
                    <i className="fas fa-trophy"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white">Awards & Certifications</h3>
                </div>
                <ul className="text-slate-400 space-y-2 list-none">
                  <li><i className="fas fa-star text-yellow-500/50 mr-3"></i><strong className="text-slate-200">Champion:</strong> APL (AIUB Premier League) (2023)</li>
                  <li><i className="fas fa-certificate text-yellow-500/50 mr-3"></i><strong className="text-slate-200">Certification:</strong> IT Essentials Course, Cisco (Dec 2023)</li>
                </ul>
              </div>

              <div className="bg-[#0B1121] p-8 rounded-2xl border border-white/5 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-900/30 text-emerald-500 rounded-xl flex items-center justify-center text-xl">
                    <i className="fas fa-laptop-code"></i>
                  </div>
                  <h3 className="text-xl font-bold text-white">Problem Solving & Sports</h3>
                </div>
                <ul className="text-slate-400 space-y-2 list-none">
                  <li><i className="fas fa-code text-emerald-500/50 mr-3"></i>Solved algorithmic problems on <strong className="text-slate-200">Codeforces</strong>.</li>
                  <li><i className="fas fa-running text-emerald-500/50 mr-3"></i>Player at AIUB Main Cricket Team & Campaigned at <strong className="text-slate-200">BKSP</strong>.</li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Clean & Unique Footer */}
      <footer id="contact" className="py-20 px-6 text-center max-w-4xl mx-auto border-t border-white/5 mt-10">
        <h3 className="text-5xl font-extrabold mb-8 text-white">Let's Connect</h3>
        <p className="text-slate-400 mb-10 max-w-lg mx-auto text-lg leading-relaxed">
          Currently open to new opportunities, collaborations, or simply a quick chat. Feel free to reach out and I'll get back to you!
        </p>
        
        {/* Large Email Button */}
        <a href="mailto:ifti43905@gmail.com" className="inline-flex items-center gap-3 px-10 py-5 rounded-xl bg-white text-black hover:bg-slate-200 transition-all font-bold mb-16 text-lg shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
          <i className="far fa-envelope"></i> ifti43905@gmail.com
        </a>

        {/* Clean Bottom Section (Replaces References & Copyright) */}
        <div className="flex flex-col items-center gap-4 mt-8">
          {/* Social Links */}
          <div className="flex gap-6">
            <a href="https://github.com/IftekharUAhmed" target="_blank" className="text-slate-500 hover:text-white transition-colors text-2xl"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com/in/iftekhar-uddin-ahmed-b75713266/" target="_blank" className="text-slate-500 hover:text-sky-400 transition-colors text-2xl"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://www.facebook.com/share/1ENmWqKbjv/" target="_blank" className="text-slate-500 hover:text-blue-500 transition-colors text-2xl"><i className="fab fa-facebook"></i></a>
            <a href="https://www.instagram.com/ifti_a_56?igsh=MXB6cGtlZ2wyeDB6Yg==" target="_blank" className="text-slate-500 hover:text-pink-500 transition-colors text-2xl"><i className="fab fa-instagram"></i></a>
          </div>
          
          {/* Real Location Info */}
          <p className="text-slate-500 text-sm font-mono mt-4 flex items-center justify-center gap-2">
            <i className="fas fa-map-marker-alt text-sky-500/70"></i> Uttara, Dhaka, Bangladesh
          </p>
        </div>
      </footer>
    </div>
  );
}