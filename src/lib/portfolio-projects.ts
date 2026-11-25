export type PortfolioProject = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  motif: "fraud" | "opportunity" | "price";
  github: string;
  demo?: string;
};

export const projects: PortfolioProject[] = [
  {
    number: "01",
    title: "Credit Card Fraud Detection",
    description:
      "A full-stack fraud detection system combining machine-learning models and a web dashboard to identify and review suspicious transactions.",
    tags: ["Java", "Machine Learning", "Python", "React"],
    motif: "fraud",
    github: "https://github.com/sahilkumar727/credit-card-fraud-detection",
    demo: "https://credit-card-fraud-detection-tan.vercel.app/",
  },
  {
    number: "02",
    title: "OpportunityHub",
    description:
      "A career platform for students to explore internships, jobs, freelance projects, and hackathons, with AI-assisted resume analysis.",
    tags: ["React", "TypeScript", "Career Platform", "Resume Analysis"],
    motif: "opportunity",
    github: "https://github.com/sahilkumar727/opportunityHub",
  },
  {
    number: "03",
    title: "Amazon Product Price Prediction",
    description:
      "A machine-learning project that estimates actual product prices from discount, rating, and review-count signals using linear regression.",
    tags: ["Python", "Pandas", "Scikit-learn", "Linear Regression"],
    motif: "price",
    github: "https://github.com/sahilkumar727/Amazon-Product-Price-Prediction",
  },
];