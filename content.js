/* =====================================================================
   YOUR PORTFOLIO CONTENT
   This is the only file you need to edit.
   Change the text between the quotes "like this", save, and refresh.
   Every style (theme) reads from this file, so you only fill it in once.
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------- STYLE ----------
     Pick your look: "terminal", "clean", or "story".
     showThemePicker: true shows the style switcher in the corner.
     Set it to false once you've picked your favorite.            */
  theme: "terminal",
  showThemePicker: false,

  /* ---------- ABOUT YOU ---------- */
  name: "Juan Villa",
  initials: "JV",                       // shown if you don't add a photo
  photo: "",                            // optional: "images/headshot.jpg"
  headline: "Electrical and Computer Engineering student interested in robotics and embedded systems.",
  tagline: "I build systems that turn hardware, code, and measurements into working products.",   // used by the Story style
  school: "ECE at UT Austin, class of 2030",
  location: "Austin, TX",
  status: "Looking for Summer 2027 internships",             // leave "" to hide

  about: "I'm an Electrical and Computer Engineering student at UT Austin with experience in robotics, PCB assembly, embedded programming, and competitive programming. I enjoy working across hardware and software to design, test, and improve systems.",

  /* ---------- CONTACT ---------- */
  email: "jcv.jjv@icloud.com",
  resume: "resume.pdf",                 // upload your resume with this exact name, or "" to hide
  links: [
    { label: "LinkedIn", url: "https://linkedin.com/in/juan-villa2622" },
    { label: "GitHub",   url: "https://github.com/Slitsterr" },
  ],

  /* ---------- EXPERIENCE ----------
     Newest first. Copy a { ... }, block to add another.
     Jobs, internships, research, org leadership, and your own
     business all count.                                           */
  experience: [
    {
      role: "Member",
      org: "Society of Hispanic Professional Engineers",
      place: "UT Austin",
      dates: "Aug 2026 – Present",
      summary: "Active member of SHPE at UT Austin, participating in a professional community focused on engineering growth and leadership.",
      tags: ["Professional development", "Community"],
    },
    {
      role: "Captain",
      org: "DCHS Robotics Team",
      place: "Denver City, TX",
      dates: "Aug 2022 – May 2026",
      summary: "Led projects for a 4-time state-qualifying robotics team, accumulating over 100 hours each in Java programming and CAD design for competitive robotic systems.",
      tags: ["Java", "Onshape", "Tinkercad", "Leadership", "Robotics"],
    },
    {
      role: "Team Member",
      org: "DCHS Computer Science Team",
      place: "Denver City, TX",
      dates: "Aug 2022 – May 2026",
      summary: "Led after-school programming practices and team strategy, qualifying for state once and regionals three times. Developed and debugged Java scoreboard and grading applications.",
      tags: ["Java", "Competitive programming", "Leadership"],
    },
    {
      role: "Trumpet Section Leader",
      org: "DCHS Marching Band",
      place: "Denver City, TX",
      dates: "Aug 2022 – May 2026",
      summary: "Served as trumpet section leader and first chair while qualifying twice for State Solo & Ensemble.",
      tags: ["Leadership", "Mentoring", "Music"],
    },
    {
      role: "Cook",
      org: "Pizza Hut",
      place: "Seminole, TX",
      dates: "Jun 2025 – Aug 2026",
      summary: "Handled multiple high-volume orders at once while keeping accuracy, quality, and safety standards under tight time limits.",
      tags: ["Teamwork", "Time management"],
    },
  ],
 
  /* ---------- PROJECTS ----------
     To add project photos, upload them into images/ and list their paths
     below, for example: images: ["images/robot.jpg", "images/robot-demo.png"] */
  projects: [
    {
      name: "Autonomous Pathing",
      when: "DCHS Robotics",
      images: ["images/IMG_3016.png"],
      stack: ["Java", "Odometry", "Bezier curves"],
      summary: "A motion-planning and path-following system that uses pose estimation, Bezier-curve trajectories, and closed-loop feedback to drive a robot along predefined paths.",
      result: "Uses three odometry pods for pose estimation and real-time trajectory correction.",
      url: "",
    },
    {
      name: "Synchronous Buck Converter",
      when: "UT Austin ECE 402 Lab",
      images: ["images/IMG_0668.png"],
      stack: ["PCB Assembly", "Soldering", "Oscilloscope", "LTspice"],
      summary: "Assembled and soldered a DC-DC buck converter with a MOSFET gate driver, LC output filter, and op-amp current-sensing circuit.",
      result: "Measured switching waveforms at 50 and 100 kHz and calculated output current across several duty cycles and input voltages.",
      url: "",
    },
    {
      name: "LC-3 Keyboard Interrupts",
      when: "UT Austin ECE 406 · In Progress",
      images: [],
      stack: ["LC-3 Assembly", "Interrupts", "Memory-mapped I/O"],
      summary: "Collaborating with a teammate to build an interrupt service routine that filters keystrokes through memory-mapped I/O and integrates with an LC-3 codon detection routine.",
      result: "In progress",
      url: "",
    },
  ],
 
  /* ---------- SKILLS ---------- */
  skills: [
    { group: "Languages", items: ["Java", "Python", "LC-3 Assembly"] },
    { group: "Design Tools", items: ["Onshape", "Tinkercad", "LTspice", "KiCad"] },
    { group: "Electronics", items: ["PCB assembly", "Soldering", "Oscilloscope measurements"] },
    { group: "Robotics", items: ["Odometry", "Pose estimation", "Closed-loop path following"] },
  ],
 
  /* ---------- AWARDS ---------- */
  awards: [
    "4-Time State Qualifier, Robotics",
    "1-Time State & 3-Time Regionals Qualifier, Computer Science",
    "2-Time State Solo & Ensemble Qualifier",
  ],
};
 