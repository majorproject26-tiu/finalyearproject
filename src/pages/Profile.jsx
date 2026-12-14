
import { useState } from "react";

import {
  UserRound,
  Mail,
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  MapPin,
  Pencil,
  Save,
  X,
  Camera,
  CheckCircle2,
  Award
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import { getCurrentUser } from "../lib/currentUser";


function Profile() {

  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState(() => {
    const user = getCurrentUser();
    let savedDetails;
    try {
      savedDetails = JSON.parse(localStorage.getItem("prepaiProfile") || "{}");
    } catch {
      savedDetails = {};
    }
    return {
      name: user?.fullName || savedDetails.name || "",
      email: user?.email || savedDetails.email || "",
      phone: savedDetails.phone || "",
      location: savedDetails.location || "",
      education: user?.education || savedDetails.education || "",
      institution: savedDetails.institution || "",
      graduation: savedDetails.graduation || "",
      role: user?.jobRole || savedDetails.role || "",
      experience: savedDetails.experience || "",
      bio: savedDetails.bio || "",
      skills: savedDetails.skills || ""
    };
  });

  const [savedProfile, setSavedProfile] = useState(profile);

  const [photo, setPhoto] = useState(null);

  const [saved, setSaved] = useState(false);

  const updateField = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value
    }));
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedProfile(profile);
    localStorage.setItem("prepaiProfile", JSON.stringify(profile));
    setEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setProfile(savedProfile);
    setEditing(false);
    setSaved(false);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (file && file.type.startsWith("image/")) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  const skills = savedProfile.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const completionFields = [
    profile.name,
    profile.email,
    profile.phone,
    profile.location,
    profile.education,
    profile.institution,
    profile.graduation,
    profile.role,
    profile.bio,
    profile.skills
  ];

  const completion = Math.round(
    (completionFields.filter((field) => field.trim()).length /
      completionFields.length) * 100
  );

  return (
    <DashboardLayout>

      <div className="profile-page">

        {/* HEADER */}

        <div className="profile-page-heading">
          <div>
            <span className="profile-eyebrow">
              YOUR PERSONAL SPACE
            </span>

            <h1>My Profile</h1>

            <p>
              Manage your personal information and career details.
            </p>
          </div>

          {!editing ? (
            <button
              className="primary-btn profile-edit-button"
              onClick={() => {
                setEditing(true);
                setSaved(false);
              }}
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          ) : (
            <button
              className="secondary-btn profile-edit-button"
              onClick={handleCancel}
            >
              <X size={16} />
              Cancel
            </button>
          )}
        </div>


        {saved && (
          <div className="profile-success-message">
            <CheckCircle2 size={17} />
            Your profile has been saved successfully.
          </div>
        )}


        <div className="profile-layout">

          {/* LEFT PROFILE CARD */}

          <div className="profile-sidebar-card">

            <div className="profile-avatar-area">

              <div className="profile-avatar">

                {photo ? (
                  <img src={photo} alt="Profile" />
                ) : (
                  <span>
                    {savedProfile.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                )}

              </div>

              {editing && (
                <label className="profile-camera-button">
                  <Camera size={15} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                  />
                </label>
              )}

            </div>

            <h2>{savedProfile.name}</h2>

            <p className="profile-role">
              {savedProfile.role}
            </p>

            <p className="profile-email">
              <Mail size={14} />
              {savedProfile.email}
            </p>

            <div className="profile-sidebar-divider" />

            <div className="profile-completion">

              <div className="profile-completion-heading">
                <span>Profile Completion</span>
                <strong>{completion}%</strong>
              </div>

              <div className="profile-completion-track">
                <div style={{ width: `${completion}%` }} />
              </div>

              <p>
                Complete your profile to make the most of PrepAI.
              </p>

            </div>

            <div className="profile-sidebar-divider" />

            <div className="profile-mini-info">
              <MapPin size={15} />
              <span>{savedProfile.location}</span>
            </div>

            <div className="profile-mini-info">
              <GraduationCap size={16} />
              <span>{savedProfile.education}</span>
            </div>

          </div>


          {/* RIGHT PROFILE DETAILS */}

          <div className="profile-details">

            <form onSubmit={handleSave}>

              {/* PERSONAL INFORMATION */}

              <div className="profile-section-card">

                <div className="profile-section-heading">
                  <div className="profile-section-icon">
                    <UserRound size={19} />
                  </div>

                  <div>
                    <h3>Personal Information</h3>
                    <p>Your basic personal details.</p>
                  </div>
                </div>


                <div className="profile-form-grid">

                  <div className="profile-field">
                    <label>Full Name</label>

                    <input
                      value={profile.name}
                      onChange={(e) =>
                        updateField("name", e.target.value)
                      }
                      disabled={!editing}
                      required
                    />
                  </div>


                  <div className="profile-field">
                    <label>Email Address</label>

                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        updateField("email", e.target.value)
                      }
                      disabled={!editing}
                      required
                    />
                  </div>


                  <div className="profile-field">
                    <label>Phone Number</label>

                    <input
                      value={profile.phone}
                      onChange={(e) =>
                        updateField("phone", e.target.value)
                      }
                      disabled={!editing}
                    />
                  </div>


                  <div className="profile-field">
                    <label>Location</label>

                    <input
                      value={profile.location}
                      onChange={(e) =>
                        updateField("location", e.target.value)
                      }
                      disabled={!editing}
                    />
                  </div>

                </div>


                <div className="profile-field profile-bio-field">
                  <label>About Me</label>

                  <textarea
                    value={profile.bio}
                    onChange={(e) =>
                      updateField("bio", e.target.value)
                    }
                    disabled={!editing}
                    rows={4}
                  />
                </div>

              </div>


              {/* EDUCATION */}

              <div className="profile-section-card">

                <div className="profile-section-heading">
                  <div className="profile-section-icon">
                    <GraduationCap size={20} />
                  </div>

                  <div>
                    <h3>Education</h3>
                    <p>Your academic background.</p>
                  </div>
                </div>


                <div className="profile-form-grid">

                  <div className="profile-field">
                    <label>Qualification</label>

                    <input
                      value={profile.education}
                      onChange={(e) =>
                        updateField("education", e.target.value)
                      }
                      disabled={!editing}
                    />
                  </div>


                  <div className="profile-field">
                    <label>Institution</label>

                    <input
                      value={profile.institution}
                      onChange={(e) =>
                        updateField("institution", e.target.value)
                      }
                      disabled={!editing}
                    />
                  </div>


                  <div className="profile-field">
                    <label>Graduation Year</label>

                    <input
                      value={profile.graduation}
                      onChange={(e) =>
                        updateField("graduation", e.target.value)
                      }
                      disabled={!editing}
                    />
                  </div>

                </div>

              </div>


              {/* CAREER INFORMATION */}

              <div className="profile-section-card">

                <div className="profile-section-heading">
                  <div className="profile-section-icon">
                    <BriefcaseBusiness size={19} />
                  </div>

                  <div>
                    <h3>Career Preferences</h3>
                    <p>Your professional interests.</p>
                  </div>
                </div>


                <div className="profile-form-grid">

                  <div className="profile-field">
                    <label>Preferred Job Role</label>

                    <select
                      value={profile.role}
                      onChange={(e) =>
                        updateField("role", e.target.value)
                      }
                      disabled={!editing}
                    >
                      <option>Frontend Developer</option>
                      <option>Backend Developer</option>
                      <option>Full Stack Developer</option>
                      <option>Software Developer</option>
                      <option>Python Developer</option>
                      <option>Java Developer</option>
                      <option>Data Analyst</option>
                      <option>UI/UX Designer</option>
                    </select>
                  </div>


                  <div className="profile-field">
                    <label>Experience Level</label>

                    <select
                      value={profile.experience}
                      onChange={(e) =>
                        updateField("experience", e.target.value)
                      }
                      disabled={!editing}
                    >
                      <option>Fresher</option>
                      <option>Less than 1 year</option>
                      <option>1-2 years</option>
                      <option>3-5 years</option>
                      <option>5+ years</option>
                    </select>
                  </div>

                </div>

              </div>


              {/* SKILLS */}

              <div className="profile-section-card">

                <div className="profile-section-heading">
                  <div className="profile-section-icon">
                    <Code2 size={19} />
                  </div>

                  <div>
                    <h3>Technical Skills</h3>
                    <p>Your current technical skill set.</p>
                  </div>
                </div>


                {editing ? (
                  <div className="profile-field">
                    <label>Skills (separated by commas)</label>

                    <textarea
                      value={profile.skills}
                      onChange={(e) =>
                        updateField("skills", e.target.value)
                      }
                      rows={3}
                      placeholder="Example: HTML, CSS, JavaScript, React"
                    />
                  </div>
                ) : (
                  <div className="profile-skills-list">
                    {skills.map((skill, index) => (
                      <span key={`${skill}-${index}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

              </div>


              {/* SAVE BUTTON */}

              {editing && (
                <div className="profile-save-area">

                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="primary-btn"
                  >
                    <Save size={16} />
                    Save Changes
                  </button>

                </div>
              )}

            </form>

          </div>

        </div>


        {/* FOOTER */}

        <div className="profile-footer-card">
          <div>
            <Award size={23} />
          </div>

          <section>
            <h3>Build your professional identity.</h3>
            <p>
              Keep your information updated to get a better
              preparation experience.
            </p>
          </section>
        </div>

      </div>

    </DashboardLayout>
  );
}

export default Profile;
