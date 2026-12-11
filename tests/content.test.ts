import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { existsSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { approvedImages, portfolio, portfolioSchema, sectionAvailable } from "../src/data/portfolio";
import PortfolioSection from "../src/components/portfolio/PortfolioSection";

const project = { id: "sample", title: "Sample", description: "Synthetic test fixture", category: "test", technologies: ["Test"], role: "Test role", contributions: ["Test contribution"], status: "Test only" };
const experience = { id: "job", company: "Test company", position: "Test role", startDate: "2024-01", responsibilities: ["Test"], technologies: [] };
const render = (id: Parameters<typeof PortfolioSection>[0]["id"], content = portfolio) => renderToStaticMarkup(createElement(PortfolioSection, { id, content }));
function hasPublicImage(src: string) {
  if (!src.startsWith("/") || src.startsWith("//") || src.includes("\\") || src.includes("?") || src.includes("#")) return false;
  const root = resolve(process.cwd(), "public");
  const file = resolve(root, `.${src}`);
  if (isAbsolute(relative(root, file)) || relative(root, file).startsWith(`..${sep}`) || !existsSync(file)) return false;
  try { return statSync(file).isFile() && realpathSync(file).startsWith(`${realpathSync(root)}${sep}`); }
  catch { return false; }
}
describe("portfolio content trust boundary", () => {
  it("keeps approved local images present and inside public", () => {
    for (const image of approvedImages) expect(hasPublicImage(image.src), image.src).toBe(true);
    for (const src of ["/missing.png", "/../package.json", "//example.com/image.png", "/missing.png?x=1", "invalid"]) expect(hasPublicImage(src), src).toBe(false);
  });
  it("renders supplied resume content and hides unsupported achievements", () => {
    expect(portfolio.profile.name).toBe("Tapri Andi");
    expect(portfolio.projects.length).toBeGreaterThan(0);
    expect(render("about")).toContain("Full-Stack Developer");
    expect(render("about")).toContain("Education");
    expect(portfolioSchema.safeParse({ ...portfolio, experience: [{ ...experience, startDate: "2023", endDate: "2024" }] }).success).toBe(true);
    expect(portfolioSchema.safeParse({ ...portfolio, experience: [{ ...experience, startDate: "2023-13" }] }).success).toBe(false);
    for (const id of ["skills", "projects", "experience", "contact"] as const) expect(render(id)).not.toContain("pending verification");
    expect(sectionAvailable("achievements")).toBe(false);
    expect(render("achievements")).toBe("");
  });
  it("rejects missing identity, unknown fields, duplicate IDs and dangling references", () => {
    expect(portfolioSchema.safeParse({ ...portfolio, profile: { name: " " } }).success).toBe(false);
    expect(portfolioSchema.safeParse({ ...portfolio, projects: [project, project] }).success).toBe(false);
    expect(portfolioSchema.safeParse({ ...portfolio, skills: [{ id: "s", name: "Test", category: "frontend", relatedProjects: ["missing"] }] }).success).toBe(false);
    expect(portfolioSchema.safeParse({ ...portfolio, skills: [{ id: "s", name: "Test", category: "frontend", proficiency: 90 }] }).success).toBe(false);
  });
  it("rejects unsafe URLs, credentials, email injection and unapproved media", () => {
    for (const url of ["javascript:alert(1)", "http://example.com", "https://user:pass@example.com", "/relative", "invalid"]) {
      expect(portfolioSchema.safeParse({ ...portfolio, projects: [{ ...project, demoUrl: url }] }).success).toBe(false);
      expect(portfolioSchema.safeParse({ ...portfolio, contact: { whatsapp: url } }).success).toBe(false);
    }
    expect(portfolioSchema.safeParse({ ...portfolio, contact: { email: "x@example.com\r\nBcc:other@example.com" } }).success).toBe(false);
    expect(portfolioSchema.safeParse({ ...portfolio, contact: { whatsapp: "https://example.com" } }).success).toBe(false);
    expect(portfolioSchema.safeParse({ ...portfolio, profile: { ...portfolio.profile, avatar: { src: "/missing.png", alt: "Test" } } }).success).toBe(false);
  });
  it("validates calendar dates and avoids inferred ongoing employment", () => {
    for (const value of ["2025-02-29", "2024-04-31", "2024-13", "2024-00", "2024-01-00"]) expect(portfolioSchema.safeParse({ ...portfolio, achievements: [{ id: "a", title: "Test", date: value }] }).success).toBe(false);
    expect(portfolioSchema.safeParse({ ...portfolio, achievements: [{ id: "a", title: "Test", date: "2024-02-29" }] }).success).toBe(true);
    expect(portfolioSchema.safeParse({ ...portfolio, experience: [{ ...experience, endDate: "2023-12" }] }).success).toBe(false);
    const parsed = portfolioSchema.parse({ ...portfolio, experience: [experience] });
    expect(render("experience", parsed)).toContain("End date pending verification");
    expect(render("experience", parsed)).not.toContain("Present");
    const ongoing = portfolioSchema.parse({ ...portfolio, experience: [{ ...experience, ongoing: true }] });
    expect(render("experience", ongoing)).toContain("Present");
    expect(portfolioSchema.safeParse({ ...portfolio, experience: [{ ...experience, ongoing: true, endDate: "2024-12" }] }).success).toBe(false);
  });
  it("validates education periods without inventing month precision", () => {
    const education = { institution: "Test university", degree: "Test degree", startDate: "2012", endDate: "2017", gpa: "3.14" };
    const content = { ...portfolio, profile: { name: "Test person", headline: "Test role", education: [education] } };
    expect(portfolioSchema.safeParse(content).success).toBe(true);
    expect(render("about", portfolioSchema.parse(content))).toContain("2012 — 2017 · GPA 3.14");
    for (const entry of [{ ...education, endDate: "2011" }, { ...education, startDate: "2012-13" }]) {
      expect(portfolioSchema.safeParse({ ...content, profile: { ...content.profile, education: [entry] } }).success).toBe(false);
    }
  });
  it("renders semantic details, safe links and escaped plain text from validated fixtures", () => {
    const parsed = portfolioSchema.parse({ ...portfolio, experience: [], projects: [{ ...project, title: "<script>bad</script>", demoUrl: "https://example.com/demo" }], contact: { email: "test@example.com", github: "https://example.com/profile" } });
    const markup = render("projects", parsed);
    expect(markup).toContain("<details>");
    expect(markup).toContain("&lt;script&gt;");
    expect(markup).not.toContain("<script>");
    expect(markup).toContain('rel="noopener noreferrer"');
    expect(render("contact", parsed)).toContain('href="mailto:test@example.com"');
  });
});
