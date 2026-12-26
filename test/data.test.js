import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  contact,
  github,
  projects,
  filters,
  filterProjects,
  skills,
  education,
  certifications
} from "../src/data.js";

test("default view shows all four projects", () => assert.equal(filterProjects("All projects").length, 4));

test("each filter includes only matching projects", () => {
  for (const filter of filters.slice(1)) {
    const items = filterProjects(filter);
    assert.ok(items.length > 0 && items.every((project) => project.category === filter));
  }
});

test("project IDs are unique and source links are valid GitHub paths", () => {
  assert.equal(new Set(projects.map((project) => project.id)).size, projects.length);
  for (const project of projects) {
    assert.ok(project.url.startsWith(github + "/"));
    assert.ok(project.technologies.length && project.highlights.length);
    if (project.demo) {
      const index = "public/" + project.demo.slice(2) + "index.html";
      assert.ok(existsSync(index));
      const html = readFileSync(index, "utf8");
      for (const match of html.matchAll(/(?:src|href)="\.\/([^"]+\.(?:js|css))"/g)) {
        assert.ok(existsSync(index.replace("index.html", match[1])));
      }
    }
  }
});

test("education and certifications match the supplied records", () => {
  assert.deepEqual(education.map((e) => e.metric), [
    "8.8 / 10",
    "78.6%",
    "91.8%"
  ]);
  assert.equal(certifications.length, 3);
  assert.equal(new Set(certifications.map((c) => c.id)).size, 3);
});

test("contact contains only approved details", () => {
  assert.equal(contact.phone, "+91 6203974227");
  assert.equal(contact.email, "bittukumar629929@gmail.com");
  assert.equal(contact.linkedin, "https://www.linkedin.com/in/bittu-kumar-773b20267/");
  assert.ok(!Object.keys(contact).some((key) => /address|birthday|birthdate/i.test(key)));
});

test("resume is a valid local PDF and skills are nonempty", () => {
  assert.ok(readFileSync("public/resume.pdf").subarray(0, 5).toString() === "%PDF-");
  assert.ok(skills.every((group) => group.items.length > 0));
});

test("resume opens for viewing, education dates are clean, and photo is badge-free", () => {
  const app = readFileSync("src/App.jsx", "utf8");
  assert.equal(education[0].period, "2024 — 2028");
  assert.doesNotMatch(app, /Expected graduation|className="portrait-note"|download="Bittu_Kumar_Resume.pdf"/);
  assert.match(app, /href="\.\/resume\.pdf"\s+target="_blank"\s+rel="noopener noreferrer"/);
  assert.match(app, /View Résumé/);
  assert.equal(certifications.length, 3);
});

test("web development skills use concise standard names", () => {
  const webSkills = skills.find(group => group.title === "Web development");
  assert.deepEqual(webSkills.items, ["React.js", "HTML", "CSS", "REST APIs"]);
});


test("homepage name and stats match the approved presentation", () => {
  const app = readFileSync("src/App.jsx", "utf8");
  assert.match(app, /<h1>Bittu Kumar\.<\/h1>/);
  assert.doesNotMatch(app, /Class of 2028/);
  const stats = app.slice(app.indexOf('className="hero-stats"'), app.indexOf('function SectionTitle'));
  assert.match(stats, /Current CGPA/);
  assert.match(stats, /Graduation year/);
  assert.doesNotMatch(stats, /<span>Oracle certifications<\/span>/);
});

test("every certificate has an original PDF and a viewable image", () => {
  for (const certificate of certifications) {
    const base = "public/certificates/" + certificate.id;
    assert.equal(readFileSync(base + ".pdf").subarray(0, 5).toString(), "%PDF-");
    assert.deepEqual([...readFileSync(base + ".jpg").subarray(0, 2)], [255, 216]);
  }
  const app = readFileSync("src/App.jsx", "utf8");
  assert.match(app, /View Certificate/);
  assert.match(app, /showModal\(\)/);
});
