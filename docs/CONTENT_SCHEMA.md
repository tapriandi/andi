# Shared content schema — implemented contract

Implemented in `src/data/portfolio.ts` and shared by Explore and Classic. Phase 3 checks: `docs/PHASE_3_REPORT.md`; Phase 4 parity checks: `docs/PHASE_4_REPORT.md`. Local image paths are allowlisted through `approvedImages`; `npm test` checks every registered path resolves to a file inside `public/`. HTTPS image hosting is not enabled. The runtime schema validates image approval and nonempty alt text; the automated check verifies manifest paths exist.

No runtime data files created in Phase 0. Implement under `src/data/portfolio.ts` in Phase 3; Classic and Explore import the same source and semantic section renderer. Never infer content from sibling projects or installed dependencies.

## Types
```ts
type DestinationId = "about" | "skills" | "projects" | "experience" | "achievements" | "contact";
type Image = { src: string; alt: string }; // verified local file or approved HTTPS source

type Profile = {
  name: string;
  headline: string;
  biography?: string;
  location?: string;
  avatar?: Image;
  interests?: string[];
  philosophy?: string;
education?: { institution: string; degree: string; startDate: string; endDate?: string; gpa?: string }[]; // YYYY or YYYY-MM; preserve supplied precision
};
type Skill = {
  id: string;
  name: string;
  category: "frontend" | "backend" | "ui" | "creative-3d" | "tools" | "other";
  description?: string;
  relatedProjects?: string[];
};
type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail?: Image;
  gallery?: Image[];
  technologies: string[];
  role: string;
  contributions: string[];
  status: string; // verified owner wording; do not infer completion
  demoUrl?: string;
  repositoryUrl?: string;
  featured?: boolean;
};
type Experience = {
  id: string;
  company: string;
  position: string;
  startDate: string; // YYYY or YYYY-MM; preserve supplied precision
  endDate?: string;
  ongoing?: boolean; // true only when source explicitly states Present; cannot coexist with endDate
  responsibilities: string[];
  technologies: string[];
  contributions?: string[];
  relatedProjects?: string[];
};
type Achievement = {
  id: string;
  title: string;
  description?: string;
  date?: string; // YYYY-MM or YYYY-MM-DD, validated calendar date
  verificationUrl?: string;
};
type Contact = {
  email?: string;
  linkedIn?: string;
  github?: string;
  whatsapp?: string;
  socialLinks?: { id: string; label: string; url: string }[];
};
type Portfolio = {
  profile: Profile;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  achievements: Achievement[];
  contact: Contact;
};
```

## Validation and rendering policy
- Zod at content ingestion/build boundary; trim required strings, unique nonempty IDs, validate relatedProjects references. Plain text only unless sanitized rich content becomes an explicit need.
- External website links must parse as absolute HTTPS URLs, with nonempty hostname, no embedded username/password; reject javascript/data/file and protocol-relative URLs. General social links cannot bypass this policy. New-window links use `rel="noopener noreferrer"`.
- Email validated separately; generate `mailto:` only from validated address. WhatsApp accepts verified HTTPS `wa.me` URL, not guessed number. No arbitrary scheme field.
- Local image paths must resolve to existing public assets, with alt text and recorded rights; external images require approved host/config and availability check before use. Never render missing files.
- Optional links omitted, not `href="#"` or disabled demo buttons. Missing achievements hide both modes' section/navigation and active world destination. Empty sections may show honest preparation notice in development; do not publish placeholders as verified claims.
- Dates validate real calendar months/days; end >= start. Ongoing employment must be confirmed, not inferred from missing data.
- Contact lives once, not duplicated inside profile. Both modes resolve same contact object. No proficiency percentages, fake metrics or fabricated clients.
- Resume content mapped locally from owner-supplied `Resume Andi update.pdf` (3 pages): profile, five skill categories, education, five experience entries, four project groups and four contact channels. Year-only dates remain year-only; `Present` renders only with explicit `ongoing: true`. Project completion status, media rights and employer/client disclosure approval remain unverified. Achievements stay empty; ambiguous social handles omitted. No publication authorized.

## Required checks when implemented
Valid/invalid URL schemes and credentials; malformed date/range; duplicate IDs; dangling project references; empty achievements visibility parity; missing images; both modes rendering same supplied fixture; no contact links emitted from missing fields. Content tests must never require real private data.
