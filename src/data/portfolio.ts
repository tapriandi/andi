import { z } from "zod";

const text = z.string().trim().min(1);
const https = text.refine(value => {
  try { const url = new URL(value); return url.protocol === "https:" && !!url.hostname && !url.username && !url.password; }
  catch { return false; }
}, "Use HTTPS URL without credentials");
const period = text.regex(/^\d{4}(?:-(0[1-9]|1[0-2]))?$/);
const date = text.refine(value => {
  if (!/^\d{4}-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?$/.test(value)) return false;
  const iso = value.length === 7 ? `${value}-01` : value;
  const parsed = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === iso;
}, "Invalid calendar date");
// ponytail: no approved media yet; register local files with rights before adding images.
export const approvedImages: readonly { src: string; rights: string }[] = [];
const image = z.object({ src: text.refine(src => approvedImages.some(i => i.src === src && i.rights.trim()), "Image not approved"), alt: text }).strict();
const strings = z.array(text);
const references = z.array(text).optional();
const education = z.object({ institution: text, degree: text, startDate: period, endDate: period.optional(), gpa: text.optional() }).strict().refine(e => !e.endDate || e.endDate >= e.startDate, "End date precedes start date");
const project = z.object({
  id: text, title: text, description: text, category: text, thumbnail: image.optional(), gallery: z.array(image).optional(),
  technologies: strings, role: text, contributions: strings, status: text,
  demoUrl: https.optional(), repositoryUrl: https.optional(), featured: z.boolean().optional(),
}).strict();
export const portfolioSchema = z.object({
  profile: z.object({ name: text, headline: text, biography: text.optional(), location: text.optional(), avatar: image.optional(), interests: strings.optional(), philosophy: text.optional(), education: z.array(education).optional() }).strict(),
  skills: z.array(z.object({ id: text, name: text, category: z.enum(["frontend", "backend", "ui", "creative-3d", "tools", "other"]), description: text.optional(), relatedProjects: references }).strict()),
  projects: z.array(project),
  experience: z.array(z.object({
    id: text, company: text, position: text, startDate: period, endDate: period.optional(), ongoing: z.boolean().optional(),
    responsibilities: strings, technologies: strings, contributions: strings.optional(), relatedProjects: references,
  }).strict().refine(e => !e.endDate || e.endDate >= e.startDate, "End date precedes start date").refine(e => !(e.ongoing && e.endDate), "Ongoing experience cannot have end date")),
  achievements: z.array(z.object({ id: text, title: text, description: text.optional(), date: date.optional(), verificationUrl: https.optional() }).strict()),
  contact: z.object({
    email: z.email().optional(), linkedIn: https.optional(), github: https.optional(),
    whatsapp: https.refine(value => { try { return new URL(value).hostname === "wa.me"; } catch { return false; } }, "Use wa.me URL").optional(),
    socialLinks: z.array(z.object({ id: text, label: text, url: https }).strict()).optional(),
  }).strict(),
}).strict().superRefine((data, ctx) => {
  for (const [name, entries] of Object.entries({ skills: data.skills, projects: data.projects, experience: data.experience, achievements: data.achievements, socialLinks: data.contact.socialLinks ?? [] })) {
    const ids = new Set<string>();
    entries.forEach((entry, i) => {
      if (ids.has(entry.id)) ctx.addIssue({ code: "custom", message: "Duplicate ID", path: name === "socialLinks" ? ["contact", name, i, "id"] : [name, i, "id"] });
      ids.add(entry.id);
    });
  }
  const projects = new Set(data.projects.map(p => p.id));
  for (const name of ["skills", "experience"] as const) data[name].forEach((entry, i) => {
    entry.relatedProjects?.forEach(id => { if (!projects.has(id)) ctx.addIssue({ code: "custom", message: "Unknown project reference", path: [name, i, "relatedProjects"] }); });
  });
});
export type PortfolioContent = z.infer<typeof portfolioSchema>;

const projects = [
  { id: "bomber-golfer-platforms", title: "POS, Reservation & Administration Platforms", description: "Mobile reservation, web reservation, POS, and web administration products listed under Bomber & Golfer Projects.", category: "Professional platforms", technologies: ["React Native", "Next.js", "React.js", "Tailwind CSS", "Redux Toolkit"], role: "Scrum Master / QA Engineer / Developer", contributions: ["Mobile Reservation App", "Web Reservation Platform", "POS System", "Web Admin Panel"], status: "Status not stated in resume" },
  { id: "barito-platforms", title: "LIFE.id and WIZ Platforms", description: "Web and mobile applications listed under Barito Integra Teknologi.", category: "Digital transformation", technologies: ["Next.js", "React.js", "React Native", "Tailwind CSS", "Redux", "Redux Toolkit", "Redux-Saga"], role: "Frontend Engineer", contributions: ["LIFE.id Web Application (IFG)", "LIFE.id Mobile App", "WIZ Web Admin (Bank DKI)", "WIZ Mobile App"], status: "Status not stated in resume" },
  { id: "aitindo-web-projects", title: "Aitindo Web and E-commerce Projects", description: "Websites and e-commerce platforms listed under Aitindo (Aiti Prima Indonesia).", category: "Web and e-commerce", technologies: ["Next.js", "Vue.js", "Laravel", "Drupal", "JavaScript", "Tailwind CSS", "SCSS", "jQuery", "Easy Peasy"], role: "Frontend Developer", contributions: ["JD Sports Webstore", "Wellings Webstore", "Mensa Webstore", "Pervetti Van Melle Website", "Nature Website & Webstore", "Neozep Forte, Decolgen, Insto & Astria Websites"], status: "Status not stated in resume" },
  { id: "freelance-personal-projects", title: "Freelance & Personal Projects", description: "Freelance and personal projects listed in the supplied resume.", category: "Freelance and personal", technologies: ["Next.js", "PHP", "Laravel", "Filament", "WordPress", "HTML", "CSS", "JavaScript", "Storybook"], role: "Developer", contributions: ["Bailey Capel Website", "Screenboard", "Cuanbull Telegram Notification System", "AssertSMKMaharati Inventory Tools", "PulauLima Reservation Website", "RMHC.or.id", "OkBank Article Website", "Bingkaimuda.co.id", "Dringeputri.com.au", "GoAboardExpo.com", "Binabakti.com"], status: "Status not stated in resume" },
] as const;

export const portfolio = portfolioSchema.parse({
  profile: {
    name: "Tapri Andi",
    headline: "Full-stack Developer – Frontend Specialist",
    biography: "Full-Stack Developer experienced in building and maintaining web and mobile applications with modern JavaScript frameworks and backend technologies. Frontend focus includes React.js, Next.js, Vue.js, and React Native, with additional experience in PHP, Laravel, API integration, and CMS development. Resume also describes cross-functional collaboration, developer mentoring, and Agile software delivery support as Scrum Master.",
    education: [{ institution: "Universitas Singaperbangsa Karawang (UNSIKA)", degree: "Bachelor of Computer Science", startDate: "2012", endDate: "2017", gpa: "3.14" }],
  },
  skills: [
    { id: "frontend", name: "Frontend development", category: "frontend", description: "HTML, CSS/SCSS, JavaScript, TypeScript, React.js, Next.js, Vue.js, React Native, Tailwind CSS, Storybook." },
    { id: "backend", name: "Backend development", category: "backend", description: "PHP, Laravel, Filament, Golang, Nest.js, Node.js, REST API Integration." },
    { id: "tools-libraries", name: "Tools & libraries", category: "tools", description: "Git, REST API, GSAP, Framer Motion, Slick, Swiper, Three.js." },
    { id: "cms-commerce", name: "CMS & e-commerce", category: "other", description: "WordPress, Shopify, Drupal, CMS Integration, E-commerce Development." },
    { id: "design-collaboration", name: "Design & collaboration", category: "ui", description: "Figma, Adobe XD, Adobe Photoshop, Agile/Scrum, QA Coordination, Technical Mentoring." },
  ],
  projects,
  experience: [
    { id: "bomber-golfer", company: "Bomber & Golfer Projects", position: "Scrum Master / QA Engineer / Developer", startDate: "2023", ongoing: true, responsibilities: ["Coordinate development activities across POS, mobile reservation, web reservation, and web administration products.", "Facilitate sprint planning, daily stand-ups, task tracking, and cross-functional coordination.", "Coordinate product managers, designers, developers, and QA engineers to clarify requirements, manage dependencies, and resolve delivery blockers.", "Support quality assurance activities, including feature verification, regression testing coordination, and release readiness.", "Contribute frontend and mobile development when needed."], technologies: ["React Native", "Next.js", "React.js", "Tailwind CSS", "Redux Toolkit"], relatedProjects: ["bomber-golfer-platforms"] },
    { id: "dibimbing", company: "Dibimbing.id", position: "Frontend Engineer / Freelance Mentor", startDate: "2023-03", ongoing: true, responsibilities: ["Mentor students in JavaScript fundamentals, React.js, and React Native development.", "Guide students in frontend architecture, component-based development, and practical implementation.", "Provide technical guidance and feedback to improve coding practices and problem-solving skills."], technologies: [] },
    { id: "barito", company: "Barito Integra Teknologi", position: "Frontend Engineer", startDate: "2022-09", endDate: "2023-02", responsibilities: ["Developed and integrated web and mobile applications with backend services using Next.js and React Native.", "Collaborated with designers, backend engineers, and stakeholders to implement application features and maintain consistency across platforms.", "Contributed to digital transformation projects LIFE.id by IFG and WIZ by Bank DKI."], technologies: ["Next.js", "React.js", "React Native", "Tailwind CSS", "Redux", "Redux Toolkit", "Redux-Saga"], relatedProjects: ["barito-platforms"] },
    { id: "aitindo", company: "Aitindo (Aiti Prima Indonesia)", position: "Frontend Developer", startDate: "2019-11", endDate: "2022-06", responsibilities: ["Developed and maintained websites and e-commerce platforms using modern JavaScript frameworks and PHP-based technologies.", "Integrated frontend interfaces with backend APIs and CMS platforms, including Laravel and Drupal.", "Collaborated with designers, project managers, copywriters, and fellow developers to deliver project requirements and support product launches.", "Worked across multiple client projects in retail, consumer goods, and e-commerce."], technologies: ["Next.js", "Vue.js", "Laravel", "Drupal", "JavaScript", "Tailwind CSS", "SCSS", "jQuery"], relatedProjects: ["aitindo-web-projects"] },
    { id: "jvc", company: "JVC Electronics Indonesia", position: "Purchasing Leader", startDate: "2017", endDate: "2018", responsibilities: ["Coordinated supplier orders and delivery schedules to support mass-production assembly operations.", "Monitored purchasing activities and reported daily operational updates to a supervisor."], technologies: [] },
  ],
  achievements: [],
  contact: {
    email: "tapriandi@gmail.com",
    github: "https://github.com/tapriandi",
    linkedIn: "https://linkedin.com/in/tapriandi",
    whatsapp: "https://wa.me/6285780410429",

  },
});
export type SectionId = "about" | "skills" | "projects" | "experience" | "achievements" | "contact";
export function sectionAvailable(id: SectionId, content: PortfolioContent = portfolio) {
  return id !== "achievements" || content.achievements.length > 0;
}
