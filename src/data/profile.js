export const profile = {
  name: "B S Manan",
  role: "Software Engineer | Full-Stack Developer",
  location: "Bengaluru, Karnataka",
  phone: "+91 77953 82177",
  email: "manubarikar@gmail.com",
  linkedin: "https://www.linkedin.com/in/b-s-manan", 
  github: "https://github.com/manubarikar", 
  summary:
    "Detail-oriented Software Engineer skilled in Java, Python, C/C++, SQL, and full-stack web development. Experienced in building interactive systems and scalable applications with a strong foundation in OOP, DSA, and SDLC.",
  skills: {
    languages: ["Java", "Python", "C", "C++", "SQL"],
    web: ["HTML", "CSS", "JavaScript", "React", "Firebase", "Node", "Express"],
    tools: ["Git", "GitHub", "VS Code", "AWS"],
    databases: ["MySQL", "MongoDB"],
    core: [
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms (DSA)",
      "Software Development Life Cycle (SDLC)",
    ],
    soft: ["Communication", "Time Management", "Teamwork", "Problem Solving"],
  },
  education: [
    {
      degree: "Bachelor of Engineering in Computer Science and Engineering",
      institute: "Atria Institute of Technology",
      location: "Bangalore, Karnataka",
      duration: "Dec 2021 – June 2025",
      cgpa: "8.78 / 10",
    },
  ],
  projects: [
    {
      name: "Multiple Heart Disease Prediction",
      tech: ["Python", "Machine Learning", "Pandas", "NumPy", "Scikit-learn", "TensorFlow/Keras", "HTML", "CSS", "JavaScript"],
      description:
        "Built a predictive ML model to analyze patient health data and provide heart disease predictions via a web-based interface.",
      details: [
        "Designed and developed a predictive ML model using Pandas, NumPy, and Scikit-learn.",
        "Implemented data preprocessing, model training, and evaluation using TensorFlow/Keras.",
        "Created a web UI for user inputs (age, blood pressure, cholesterol, etc.).",
        "Integrated visualizations using Matplotlib and Seaborn for better data insights.",
      ],
      link: "https://github.com/manubarikar/Multiple-Heart-Disease-Prediction", // project repo
    },
    {
      name: "Hand Controlled Media Player",
      tech: ["Python", "OpenCV", "MediaPipe"],
      description:
        "Gesture-based media control interface enabling play, pause, and volume changes through hand tracking.",
      details: [
        "Implemented computer vision algorithms with OpenCV and gesture detection using MediaPipe.",
        "Optimized real-time performance for smooth human-computer interaction.",
        "Refined interaction thresholds to improve responsiveness and usability.",
      ],
      link: "https://github.com/manubarikar/Hand-Controlled-Media-Player", // project repo
    },
    {
      name: "CrowdFund Platform",
      tech: ["React", "Firebase", "Redux"],
      description:
        "Modern crowdfunding platform with real-time campaign tracking and secure authentication.",
      details: [
        "Enabled users to create campaigns, upload images, and track fundraising progress in real time.",
        "Integrated Firebase Authentication for secure email/password login and user management.",
        "Used Firebase Realtime Database and Storage for donations and media handling.",
        "Managed global state using Redux for seamless user interactions.",
      ],
      link: "https://github.com/manubarikar/funding_app", // project repo
    },
  ],
  certificates: [
    "UI/UX Design with Figma",
    "Java Fundamentals – Infosys",
  ],
};
