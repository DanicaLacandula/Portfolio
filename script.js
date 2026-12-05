function el(tag, text, attrs) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}

const main = document.getElementById("main");
const nav = document.getElementById("nav");

function section(id, title) {
  const s = el("section", "", { id });
  s.append(el("h2", title));
  main.append(s);
  nav.append(el("a", title, { href: "#" + id }));
  return s;
}

function card(parent, title, lines, link) {
  const c = el("article");
  c.append(el("h3", title));
  lines.filter(Boolean).forEach(line => c.append(el("p", line)));
  if (link) c.append(el("a", "View", { href: link, target: "_blank", rel: "noopener" }));
  parent.append(c);
}

document.title = SITE.name + " | Portfolio";

const hero = el("header");
hero.append(SITE.photo
  ? el("img", "", { src: SITE.photo, alt: "Photo of " + SITE.name, class: "photo" })
  : el("div", "Your photo", { class: "photo" }));
const intro = el("div");
intro.append(el("h1", SITE.name), el("p", SITE.headline));
const buttons = el("div", "", { class: "buttons" });
if (SITE.resume) buttons.append(el("a", "Download Resume", { href: SITE.resume, download: "" }));
buttons.append(el("a", "Contact Me", { href: "#contact" }));
intro.append(buttons);
hero.append(intro);
main.append(hero);

if (SITE.about) section("about", "About").append(el("p", SITE.about));

if (SITE.education.length) {
  const s = section("education", "Education");
  SITE.education.forEach(e => card(s, e.school, [e.degree, e.detail, e.date]));
}

if (SITE.projects.length) {
  const s = section("projects", "Projects");
  SITE.projects.forEach(p => card(s, p.title, [p.description], p.link));
}

const skillGroups = Object.entries(SITE.skills);
if (skillGroups.length) {
  const s = section("skills", "Skills");
  skillGroups.forEach(([group, items]) => {
    s.append(el("h3", group));
    const list = el("ul");
    items.forEach(item => list.append(el("li", item)));
    s.append(list);
  });
}

if (SITE.certifications.length) {
  const s = section("certifications", "Certifications & Seminars");
  SITE.certifications.forEach(c => card(s, c.title, [c.issuer, c.date], c.link));
}

if (SITE.blog.length) {
  const s = section("blog", "Blog");
  SITE.blog.forEach(b => card(s, b.title, [b.date, b.body]));
}

const contact = section("contact", "Contact");
const info = SITE.contact || {};
let found = false;
[["Email", info.email], ["LinkedIn", info.linkedin], ["GitHub", info.github]].forEach(([label, value]) => {
  const text = (value || "").trim();
  if (!text) return;
  found = true;
  const href = label === "Email"
    ? "mailto:" + text.replace(/^mailto:/, "")
    : (/^https?:\/\//.test(text) ? text : "https://" + text);
  const line = el("p", label + ": ");
  line.append(el("a", text, { href }));
  contact.append(line);
});
if (!found) contact.append(el("p", "[Add your contact details in data.js]"));
