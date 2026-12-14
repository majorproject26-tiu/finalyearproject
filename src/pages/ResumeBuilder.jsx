
import { useState } from "react";
import { Download, FileText, Eye, Sparkles } from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout";
import { callAI } from "../lib/aiApi";

function ResumeBuilder() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    title: "",
    summary: "",
    education: "",
    college: "",
    graduation: "",
    skills: "",
    experience: "",
    projects: "",
    certifications: ""
  });
  const [aiBusy, setAiBusy] = useState("");
  const [aiError, setAiError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDownload = () => {
    window.print();
  };

  const improveSection = async (field) => {
    if (!form[field].trim()) {
      setAiError("Write a draft first, then ask AI to improve it.");
      return;
    }
    setAiBusy(field);
    setAiError("");
    try {
      const result = await callAI("resumes/improve", {
        section: field,
        text: form[field],
        role: form.title
      });
      setForm((previous) => ({ ...previous, [field]: result.text }));
    } catch (err) {
      setAiError(err.message);
    } finally {
      setAiBusy("");
    }
  };

  const fields = [
    { label: "Full Name", name: "name", placeholder: "Your full name" },
    { label: "Email Address", name: "email", placeholder: "your@email.com" },
    { label: "Phone Number", name: "phone", placeholder: "+91 9876543210" },
    { label: "Location", name: "location", placeholder: "City, Country" },
    { label: "LinkedIn Profile", name: "linkedin", placeholder: "LinkedIn URL" },
    { label: "Professional Title", name: "title", placeholder: "e.g. Frontend Developer" }
  ];

  return (
    <DashboardLayout>
      <div className="resume-builder-page">

        <div className="resume-page-heading">
          <div>
            <p className="module-eyebrow">BUILD YOUR CAREER</p>
            <h1>Resume Builder</h1>
            <p>Create a professional resume that highlights your skills.</p>
          </div>

          <button className="resume-download-btn" onClick={handleDownload}>
            <Download size={17} />
            Download PDF
          </button>
        </div>

        {aiError && <p className="form-error">{aiError}</p>}

        <div className="resume-builder-grid">

          {/* FORM SECTION */}

          <div className="resume-form">

            <div className="resume-section-card">
              <h3><FileText size={18} /> Personal Information</h3>

              {fields.map((field) => (
                <div className="resume-field" key={field.name}>
                  <label>{field.label}</label>
                  <input
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                  />
                </div>
              ))}
            </div>

            <div className="resume-section-card">
              <h3>Professional Summary</h3>
              <textarea
                name="summary"
                value={form.summary}
                onChange={handleChange}
                placeholder="Write a short professional introduction..."
                rows={5}
              />
              <button type="button" className="resume-download-btn" onClick={() => improveSection("summary")} disabled={Boolean(aiBusy)}>
                <Sparkles size={16} /> {aiBusy === "summary" ? "Improving..." : "Improve with AI"}
              </button>
            </div>

            <div className="resume-section-card">
              <h3>Education</h3>

              <div className="resume-field">
                <label>Degree / Qualification</label>
                <input name="education" value={form.education} onChange={handleChange} placeholder="BCA, B.Tech, etc." />
              </div>

              <div className="resume-field">
                <label>College / University</label>
                <input name="college" value={form.college} onChange={handleChange} placeholder="Institution name" />
              </div>

              <div className="resume-field">
                <label>Graduation Year</label>
                <input name="graduation" value={form.graduation} onChange={handleChange} placeholder="2027" />
              </div>
            </div>

            <div className="resume-section-card">
              <h3>Skills</h3>
              <textarea
                name="skills"
                value={form.skills}
                onChange={handleChange}
                placeholder="React, JavaScript, Python, SQL..."
                rows={3}
              />
              <p className="resume-hint">Separate your skills with commas.</p>
            </div>

            <div className="resume-section-card">
              <h3>Experience / Internships</h3>
              <textarea
                name="experience"
                value={form.experience}
                onChange={handleChange}
                placeholder="Mention your internships, job roles and responsibilities..."
                rows={5}
              />
              <button type="button" className="resume-download-btn" onClick={() => improveSection("experience")} disabled={Boolean(aiBusy)}>
                <Sparkles size={16} /> {aiBusy === "experience" ? "Improving..." : "Improve with AI"}
              </button>
            </div>

            <div className="resume-section-card">
              <h3>Projects</h3>
              <textarea
                name="projects"
                value={form.projects}
                onChange={handleChange}
                placeholder="Project name, technologies used and description..."
                rows={5}
              />
              <button type="button" className="resume-download-btn" onClick={() => improveSection("projects")} disabled={Boolean(aiBusy)}>
                <Sparkles size={16} /> {aiBusy === "projects" ? "Improving..." : "Improve with AI"}
              </button>
            </div>

            <div className="resume-section-card">
              <h3>Certifications</h3>
              <textarea
                name="certifications"
                value={form.certifications}
                onChange={handleChange}
                placeholder="List your certificates and achievements..."
                rows={4}
              />
            </div>

          </div>


          {/* LIVE RESUME PREVIEW */}

          <div className="resume-preview-wrapper">

            <div className="preview-heading">
              <h3><Eye size={17} /> Live Resume Preview</h3>
              <span>Updates automatically</span>
            </div>

            <div className="resume-paper" id="resume-paper">

              <div className="paper-header">
                <h1>{form.name || "Your Name"}</h1>
                <h3>{form.title || "Professional Title"}</h3>

                <p>
                  {[form.email, form.phone, form.location, form.linkedin]
                    .filter(Boolean)
                    .join(" | ") || "Email | Phone | Location"}
                </p>
              </div>

              <div className="paper-section">
                <h2>PROFESSIONAL SUMMARY</h2>
                <p>{form.summary || "Your professional summary will appear here."}</p>
              </div>

              <div className="paper-section">
                <h2>EDUCATION</h2>
                <h4>{form.education || "Your Degree"}</h4>
                <p>{form.college || "College / University"}</p>
                <p>{form.graduation || "Graduation Year"}</p>
              </div>

              <div className="paper-section">
                <h2>TECHNICAL SKILLS</h2>
                <p>{form.skills || "Your skills will appear here."}</p>
              </div>

              <div className="paper-section">
                <h2>EXPERIENCE</h2>
                <p>{form.experience || "Your work experience will appear here."}</p>
              </div>

              <div className="paper-section">
                <h2>PROJECTS</h2>
                <p>{form.projects || "Your projects will appear here."}</p>
              </div>

              <div className="paper-section">
                <h2>CERTIFICATIONS</h2>
                <p>{form.certifications || "Your certifications will appear here."}</p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}

export default ResumeBuilder;
