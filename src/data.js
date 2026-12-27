export const profile = {
  name: "Virendra Kshirsagar",
  phone: "+91 99752 48468",
  email: "virendra04032004@gmail.com",
  github: "https://github.com/virendra04032004",
  linkedin: "https://www.linkedin.com/in/virendra-kshirsagar",
  location: "Pune, India",
};
export const experience = [
  {
    role: "Intern",
    employer: "Pinnacle Technologies",
    date: "2026 · 6-month internship",
    text: "Developed full-stack modules with React, Node.js, Express and MongoDB. Optimized database queries and responsive interfaces. The same API patterns I used to connect these modules can serve ML predictions to a web app.",
  },
  {
    role: "Intern",
    employer: "Naviotech Technologies",
    date: "Feb–Apr 2026",
    text: "Completed web development training and worked on responsive applications, including a task manager and an expense tracker. Both involved turning user input into structured records for analysis.",
  },
  {
    role: "Python Intern",
    employer: "IIT Delhi",
    date: "Mar–May 2023",
    text: "Developed a desktop banking management system using Python, Tkinter and SQLite, under academic guidance. Used over 100 simulated transactions to test how the system handled financial data.",
  },
];
export const skills = [
  {
    name: "Machine learning",
    keywords: [
      "Python",
      "Scikit-learn",
      "PyCaret",
      "Pandas",
      "NumPy",
      "EDA",
      "Feature engineering",
      "Model evaluation",
      "Hyperparameter tuning",
    ],
  },
  {
    name: "Software & APIs",
    keywords: [
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "Kotlin",
      "Android",
    ],
  },
  {
    name: "Data & tooling",
    keywords: [
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Git",
      "Docker",
      "Postman",
      "Linux",
    ],
  },
  {
    name: "Currently exploring",
    keywords: [
      "Deep learning",
      "PyTorch",
      "TensorFlow",
      "LLMs",
      "RAG",
      "Embeddings",
      "Vector databases",
    ],
  },
];
export const certifications = [
  ["Intermediate Machine Learning", "Kaggle", "2026"],
  ["Deep Learning", "IIT Ropar · NPTEL", "2025"],
  ["Data Analytics Essentials", "Cisco Networking Academy", "2026"],
  ["Prompt Engineering", "Infosys Springboard", "2023"],
  ["Mini-Tab Data Analytics", "Infosys Springboard", "2024"],
  ["Web Development Training", "Naviotech Solutions", "2026"],
];
export const films = [
  ["Arrival", "Science fiction", "2016"],
  ["Interstellar", "Space adventure", "2014"],
  ["Spirited Away", "Fantasy", "2001"],
  ["Your Name", "Romance", "2016"],
  ["3 Idiots", "Comedy", "2009"],
  ["The Lunchbox", "Drama", "2013"],
  ["Parasite", "Thriller", "2019"],
  ["Train to Busan", "Horror", "2016"],
];
export function choose(list, index) {
  return [...list.slice(2), list[index]];
}
