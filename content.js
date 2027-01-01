// Everything the site says lives here. Replace the placeholder text and reload.
// Images: put files in an images/ folder and set the path, e.g. image: "images/project-one.jpg".
// Anything left as "" keeps its placeholder artwork, or shows "coming soon" for links.
const CONTENT = {
  logo: "Atithi",
  name: "Atithi Srivastava",
  role: "Product designer",
  available: "Available for work",
  intro: "One line on what you care about in your work goes here",
  portrait: "",

  // Words between *stars* turn green.
  about: "Leading design across *Growth at OneVasco*, optimizing key funnels, building *Safe Drop* from 0→1 to help users get visa service chosen and rethinking how users discover visa services.",

  projects: [
    // `slug` gives a project its own address and, if STORIES in parent-wallet.js has the same key, its own full page.
    { slug: "parent-wallet", client: "Extramarks", date: "K–12 learning app", title: "Designing a parent-funded wallet so students can buy courses when a parent isn’t there", summary: "I designed a shared wallet for Extramarks. Parents add money and set a limit when they have time, and students buy courses from it on their own.", image: "images/parent-wallet/card.webp", art: "phone" },
    { client: "Client two", date: "Month 2026", title: "Your second project title", summary: "Two or three lines on the problem, who it was for, and what changed because of your work.", image: "", art: "desktop" },
    { client: "Client three", date: "Month 2026", title: "Your third project title", summary: "Two or three lines on the problem, who it was for, and what changed because of your work.", image: "", art: "boards" },
    { client: "Client four", date: "Month 2026", title: "Your fourth project title", summary: "Two or three lines on the problem, who it was for, and what changed because of your work.", image: "", art: "tablet" },
  ],
  featured: 3, // how many of the projects above appear on the home page

  // Case study pages use these sections unless a project has its own `sections` list.
  caseStudy: {
    facts: [["Role", "Your role"], ["Team", "Who you worked with"], ["Timeline", "How long it took"]],
    sections: [
      { title: "The problem", text: "What was going wrong, for whom, and how you knew. One short paragraph is enough." },
      { title: "What I did", text: "The decisions that mattered, what you tried, and what you chose to leave out." },
      { title: "What changed", text: "The result, with a number if you have one, and what you would do differently." },
    ],
  },

  services: [
    { title: "Interaction design", icon: "interaction" },
    { title: "User research", icon: "research" },
    { title: "AI prototyping", icon: "ai" },
    { title: "Motion design", icon: "motion" },
  ],

  testimonials: [
    { quote: "Add a quote from someone you have worked with. Two or three sentences about what you were like to work with read best here.", name: "Their name", role: "Role, Company", image: "" },
    { quote: "Add a second quote here, ideally from a different kind of colleague, such as an engineer or a researcher.", name: "Their name", role: "Role, Company", image: "" },
    { quote: "Add a third quote here. A specific moment or result is more convincing than general praise.", name: "Their name", role: "Role, Company", image: "" },
  ],

  aboutPage: {
    title: "A headline about how you think and work.",
    text: "A few lines on your path so far: what you have focused on, what you are good at, and what you are looking for next.",
    photos: [{ image: "", caption: "Your photo" }, { image: "", caption: "A place you love" }, { image: "", caption: "Something you made" }],
  },

  // Put a number in `value` to replace the X. `fill` is how much of the ruler is dark, 0 to 20.
  stats: [
    { value: null, label: "Years of experience", fill: 6 },
    { value: null, label: "Projects worked", fill: 20 },
    { value: null, label: "Industries served", fill: 14 },
  ],

  career: [
    { company: "Company one", role: "Your role", place: "City", dates: "Year — Year", text: "What you worked on here and what you learned, in two or three lines." },
    { company: "Company two", role: "Your role", place: "City", dates: "Year — Year", text: "What you worked on here and what you learned, in two or three lines." },
    { company: "Company three", role: "Your role", place: "City", dates: "Year — Year", text: "What you worked on here and what you learned, in two or three lines." },
    { company: "Company four", role: "Your role", place: "City", dates: "Year — Year", text: "What you worked on here and what you learned, in two or three lines." },
    { company: "Company five", role: "Your role", place: "City", dates: "Year — Present", text: "What you are working on now, in two or three lines.", current: true },
  ],

  email: "you@example.com",
  resume: "", // e.g. "resume.pdf"
  socials: { X: "", YouTube: "", LinkedIn: "", Instagram: "" },
};
