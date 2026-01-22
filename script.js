// ==========================
// GLOBAL STATE
// ==========================
const state = {
  skills: [],
  projects: [],
  experience: [],
  education: [],
  certifications: []
};

// ==========================
// HELPERS
// ==========================
const $ = (id) => document.getElementById(id);

function saveDraft() {
  localStorage.setItem("resumeDraft", JSON.stringify(state));
  alert("Draft saved locally ✅");
}

function loadDraft() {
  const draft = localStorage.getItem("resumeDraft");
  if (!draft) return;
  Object.assign(state, JSON.parse(draft));
  renderAll();
}

// ==========================
// LIVE PREVIEW (BASIC INFO)
// ==========================
$("full-name").addEventListener("input", e => {
  $("preview-name").textContent = e.target.value || "Your Name";
});

["email", "phone", "location", "linkedin", "portfolio"].forEach(id => {
  $(id).addEventListener("input", updateContact);
});

function updateContact() {
  const contact = [
    $("email").value,
    $("phone").value,
    $("location").value,
    $("linkedin").value,
    $("portfolio").value
  ].filter(Boolean).join(" | ");
  $("preview-contact").textContent = contact;
}

// ==========================
// SUMMARY
// ==========================
$("summary").addEventListener("input", e => {
  $("preview-summary-text").textContent = e.target.value;
});

// AI Summary (placeholder)
$("ai-summary-btn").addEventListener("click", () => {
  $("summary").value = "AI-generated professional summary (placeholder).";
  $("preview-summary-text").textContent = $("summary").value;
});

// ==========================
// SKILLS
// ==========================
$("ai-skills-btn").addEventListener("click", () => {
  const suggested = ["JavaScript", "HTML", "CSS", "Git", "Problem Solving"];
  state.skills = [...new Set([...state.skills, ...suggested])];
  renderSkills();
});

$("skills-input").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === ",") {
    e.preventDefault();
    const value = e.target.value.replace(",", "").trim();
    if (!value) return;
    state.skills.push(value);
    e.target.value = "";
    renderSkills();
  }
});

function renderSkills() {
  $("skills-list").innerHTML = "";
  $("preview-skills-list").innerHTML = "";

  state.skills.forEach((skill, index) => {
    const li = document.createElement("li");
    li.textContent = skill;
    li.onclick = () => {
      state.skills.splice(index, 1);
      renderSkills();
    };
    $("skills-list").appendChild(li);

    const pli = document.createElement("li");
    pli.textContent = skill;
    $("preview-skills-list").appendChild(pli);
  });
}

// ==========================
// DYNAMIC SECTIONS (GENERIC)
// ==========================
function addEntry(containerId, templateId, stateArray, previewId, renderFn) {
  const tpl = $(templateId).content.cloneNode(true);
  const container = $(containerId);

  tpl.querySelector(".remove-entry-btn")?.addEventListener("click", e => {
    e.target.closest("article").remove();
    renderFn();
  });

  container.appendChild(tpl);
  renderFn();
}

// ==========================
// PROJECTS
// ==========================
$("add-project-btn").addEventListener("click", () =>
  addEntry("projects-container", "project-template", state.projects, "preview-projects-list", renderProjects)
);

function renderProjects() {
  $("preview-projects-list").innerHTML = "";
  document.querySelectorAll(".project-entry").forEach(entry => {
    const name = entry.querySelector("[name='project-name']").value;
    const desc = entry.querySelector("[name='project-description']").value;
    if (!name && !desc) return;

    const div = document.createElement("div");
    div.innerHTML = `<strong>${name}</strong><p>${desc}</p>`;
    $("preview-projects-list").appendChild(div);
  });
}

// ==========================
// EXPERIENCE
// ==========================
$("add-experience-btn").addEventListener("click", () =>
  addEntry("experience-container", "experience-template", state.experience, "preview-experience-list", renderExperience)
);

function renderExperience() {
  $("preview-experience-list").innerHTML = "";
  document.querySelectorAll(".experience-entry").forEach(entry => {
    const title = entry.querySelector("[name='job-title']").value;
    const company = entry.querySelector("[name='company']").value;
    const desc = entry.querySelector("[name='job-description']").value;
    if (!title && !company) return;

    const div = document.createElement("div");
    div.innerHTML = `<strong>${title} - ${company}</strong><p>${desc}</p>`;
    $("preview-experience-list").appendChild(div);
  });
}

// ==========================
// EDUCATION
// ==========================
$("add-education-btn").addEventListener("click", () =>
  addEntry("education-container", "education-template", state.education, "preview-education-list", renderEducation)
);

function renderEducation() {
  $("preview-education-list").innerHTML = "";
  document.querySelectorAll(".education-entry").forEach(entry => {
    const degree = entry.querySelector("[name='degree']").value;
    const inst = entry.querySelector("[name='institution']").value;
    if (!degree && !inst) return;

    const div = document.createElement("div");
    div.innerHTML = `<strong>${degree}</strong><p>${inst}</p>`;
    $("preview-education-list").appendChild(div);
  });
}

// ==========================
// CERTIFICATIONS
// ==========================
$("add-certification-btn").addEventListener("click", () =>
  addEntry("certifications-container", "certification-template", state.certifications, "preview-certifications-list", renderCerts)
);

function renderCerts() {
  $("preview-certifications-list").innerHTML = "";
  document.querySelectorAll(".certification-entry").forEach(entry => {
    const name = entry.querySelector("[name='cert-name']").value;
    const org = entry.querySelector("[name='cert-org']").value;
    if (!name) return;

    const div = document.createElement("div");
    div.textContent = `${name} - ${org}`;
    $("preview-certifications-list").appendChild(div);
  });
}

// ==========================
// TEMPLATE SWITCHING
// ==========================
document.querySelectorAll("input[name='template']").forEach(radio => {
  radio.addEventListener("change", e => {
    $("resume-preview").className = e.target.value;
  });
});

// ==========================
// EXPORT (PLACEHOLDERS)
// ==========================
$("download-pdf-btn").addEventListener("click", () => {
  alert("PDF export integration goes here (html2pdf / jsPDF).");
});

$("download-docx-btn").addEventListener("click", () => {
  alert("DOCX export integration placeholder.");
});

$("copy-text-btn").addEventListener("click", () => {
  navigator.clipboard.writeText($("resume-preview").innerText);
  alert("Resume copied as text 📋");
});

$("save-draft-btn").addEventListener("click", saveDraft);

// ==========================
// INIT
// ==========================
loadDraft();
