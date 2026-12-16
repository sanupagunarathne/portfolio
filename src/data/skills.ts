export type LearningStatus = "Working With" | "Learning" | "Exploring";
export type Skill = { name: string; icon: string; category: string; status: LearningStatus | null; usage?: string | null; description: string; relatedProjects: string[] };

// The brief supplies this toolkit, not individual proficiency claims. Confirm statuses before publishing them.
const groups: { category: string; items: [string, string, string, string[]][] }[] = [
  { category: "Languages", items: [
    ["Java", "java", "Application development and backend systems.", ["paddock-labs", "campus-slot"]],
    ["Python", "python", "Data analysis and machine learning experiments.", ["paddock-labs"]],
    ["JavaScript", "javascript", "Interactive experiences on the web.", ["eatwhat"]],
    ["TypeScript", "typescript", "Typed interfaces and components in this portfolio and the CSE analyzer.", ["cse-analyzer", "portfolio"]],
    ["C#", "csharp", "Windows applications and the .NET ecosystem.", ["nex-installer"]],
  ] },
  { category: "Frontend", items: [
    ["HTML", "html5", "Semantic structure for accessible web pages.", ["eatwhat", "portfolio"]], ["CSS", "css3", "Responsive layouts and considered visual details.", ["eatwhat", "portfolio"]],
    ["React", "react", "Reusable interfaces; used to build this portfolio and the CSE analyzer, and proposed for the Paddock Labs dashboard.", ["paddock-labs", "cse-analyzer", "portfolio"]],
    ["Next.js", "nextjs", "Routing and server-rendered pages in this portfolio.", ["portfolio"]],
    ["Tailwind CSS", "tailwindcss", "The styling toolchain in this portfolio and the CSE analyzer.", ["cse-analyzer", "portfolio"]],
    ["Vite", "vite", "The development server and build tool for the CSE analyzer.", ["cse-analyzer"]],
  ] },
  { category: "Libraries", items: [
    ["Motion", "motion", "Motion and reduced-motion-aware reveals in this portfolio.", ["portfolio"]],
    ["Three.js", "threejs", "3D concept previews on this portfolio's design-review page.", ["portfolio"]],
  ] },
  { category: "Backend", items: [
    ["Node.js", "nodejs", "JavaScript on the server.", ["eatwhat", "cse-analyzer"]], ["Spring Boot", "spring", "Java-based application services.", ["paddock-labs", "campus-slot"]],
    ["ASP.NET Core", "dotnetcore", "Web applications within the .NET ecosystem.", []],
  ] },
  { category: "Databases", items: [
    ["PostgreSQL", "postgresql", "Relational data for application workflows.", ["paddock-labs", "eatwhat"]], ["MySQL", "mysql", "Relational database design and queries.", []],
  ] },
  { category: "Tools", items: [
    ["Git", "git", "Version control and a traceable development process.", ["portfolio"]], ["GitHub", "github", "Repositories and collaboration.", ["portfolio"]],
    ["VS Code", "vscode", "An editor for development and experimentation.", []], ["IntelliJ IDEA", "intellij", "Tools for Java application development.", []],
    ["Visual Studio", "visualstudio", "Development in the .NET ecosystem.", ["nex-installer"]], ["Figma", "figma", "Interface exploration and visual design.", []],
    ["Postman", "postman", "Exploring and testing API requests.", []], ["Vitest", "vitest", "Automated tests for the CSE analyzer's calculations and data rules.", ["cse-analyzer"]], ["Google Colab", "googlecolab", "Notebook-based data experiments.", ["paddock-labs"]],
  ] },
];
export const skillCategories = groups.map(group => group.category);
export const skills: Skill[] = groups.flatMap(group => group.items.map(([name, icon, description, relatedProjects]) => ({ name, icon: `/images/technologies/${icon}.svg`, category: group.category, status: null, description, relatedProjects })));
