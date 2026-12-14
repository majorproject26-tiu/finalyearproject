
import { useState } from "react";

import {
  Settings as SettingsIcon,
  UserRound,
  LockKeyhole,
  Bell,
  Palette,
  ShieldCheck,
  Video,
  Save,
  Moon,
  Sun,
  Mail,
  Smartphone,
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Award
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import { getCurrentUser } from "../lib/currentUser";

function Settings() {

  const [activeTab, setActiveTab] = useState("account");
  const [savedMessage, setSavedMessage] = useState("");

  const [account, setAccount] = useState(() => {
    const user = getCurrentUser();
    return {
      name: user?.fullName || "",
      email: user?.email || ""
    };
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: ""
  });

  const [showPasswords, setShowPasswords] = useState(false);

  const [appearance, setAppearance] = useState({
    theme: localStorage.getItem("prepaiTheme") || "dark",
    compact: false
  });

  const selectTheme = (theme) => {
    localStorage.setItem("prepaiTheme", theme);
    document.documentElement.dataset.theme = theme;
    setAppearance((current) => ({ ...current, theme }));
  };

  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    practiceReminders: true,
    challengeAlerts: true,
    performanceReports: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisibility: "private",
    shareProgress: false
  });

  const [preferences, setPreferences] = useState({
    role: "Frontend Developer",
    difficulty: "Intermediate",
    mode: "Text"
  });

  const [deleteConfirmation, setDeleteConfirmation] = useState(false);

  const tabs = [
    { id: "account", label: "Account", icon: UserRound },
    { id: "security", label: "Security", icon: LockKeyhole },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy", icon: ShieldCheck },
    { id: "interview", label: "Interview Preferences", icon: Video }
  ];

  const showSaved = (message) => {
    setSavedMessage(message);

    setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  const toggleNotification = (field) => {
    setNotifications((previous) => ({
      ...previous,
      [field]: !previous[field]
    }));
    setSavedMessage("");
  };

  const togglePrivacy = (field) => {
    setPrivacy((previous) => ({
      ...previous,
      [field]: !previous[field]
    }));
    setSavedMessage("");
  };

  const savePassword = (e) => {
    e.preventDefault();

    if (!password.current || !password.newPassword || !password.confirm) {
      showSaved("Please complete all password fields.");
      return;
    }

    if (password.newPassword.length < 8) {
      showSaved("Your new password must contain at least 8 characters.");
      return;
    }

    if (password.newPassword !== password.confirm) {
      showSaved("Your new passwords do not match.");
      return;
    }

    showSaved("Password form validated. Backend integration is required to change your password.");

    setPassword({
      current: "",
      newPassword: "",
      confirm: ""
    });
  };

  const renderToggle = (checked, onChange) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={`settings-switch ${checked ? "enabled" : ""}`}
      onClick={onChange}
    >
      <span />
    </button>
  );

  const renderAccount = () => (
    <div className="settings-content-card">

      <div className="settings-content-heading">
        <div className="settings-heading-icon">
          <UserRound size={20} />
        </div>

        <div>
          <h2>Account Settings</h2>
          <p>Manage your basic account information.</p>
        </div>
      </div>

      <div className="settings-fields">

        <div className="settings-field">
          <label>Full Name</label>

          <input
            value={account.name}
            onChange={(e) =>
              setAccount({ ...account, name: e.target.value })
            }
          />
        </div>

        <div className="settings-field">
          <label>Email Address</label>

          <input
            type="email"
            value={account.email}
            onChange={(e) =>
              setAccount({ ...account, email: e.target.value })
            }
          />
        </div>

      </div>

      <div className="settings-info-box">
        <Mail size={17} />
        <p>
          Your email address is used for account communication
          and important PrepAI updates.
        </p>
      </div>

      <div className="settings-save-row">
        <button
          className="primary-btn settings-save-btn"
          onClick={() => showSaved("Account preferences updated in this session.")}
        >
          <Save size={16} />
          Save Changes
        </button>
      </div>

    </div>
  );

  const renderSecurity = () => (
    <div className="settings-content-card">

      <div className="settings-content-heading">
        <div className="settings-heading-icon">
          <LockKeyhole size={20} />
        </div>

        <div>
          <h2>Password & Security</h2>
          <p>Manage your password and account protection.</p>
        </div>
      </div>

      <form onSubmit={savePassword}>

        <div className="settings-fields settings-password-fields">

          {[
            { id: "current", label: "Current Password" },
            { id: "newPassword", label: "New Password" },
            { id: "confirm", label: "Confirm New Password" }
          ].map((field) => (

            <div className="settings-field" key={field.id}>
              <label>{field.label}</label>

              <div className="settings-password-input">
                <input
                  type={showPasswords ? "text" : "password"}
                  value={password[field.id]}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      [field.id]: e.target.value
                    })
                  }
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPasswords(!showPasswords)}
                  aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                >
                  {showPasswords
                    ? <EyeOff size={17} />
                    : <Eye size={17} />}
                </button>
              </div>
            </div>

          ))}

        </div>

        <p className="settings-helper-text">
          Use at least 8 characters for your new password.
        </p>

        <div className="settings-save-row">
          <button type="submit" className="primary-btn settings-save-btn">
            <LockKeyhole size={16} />
            Update Password
          </button>
        </div>

      </form>

      <div className="settings-security-note">
        <ShieldCheck size={20} />

        <div>
          <h4>Account protection</h4>
          <p>
            Secure authentication, password storage and account
            recovery will be configured during backend integration.
          </p>
        </div>
      </div>

    </div>
  );

  const renderAppearance = () => (
    <div className="settings-content-card">

      <div className="settings-content-heading">
        <div className="settings-heading-icon">
          <Palette size={20} />
        </div>

        <div>
          <h2>Appearance</h2>
          <p>Choose how PrepAI looks on your device.</p>
        </div>
      </div>

      <div className="settings-option-section">
        <h3>Theme Preference</h3>
        <p>Select your preferred interface appearance.</p>

        <div className="settings-theme-options">

          <button
            className={`settings-theme-card ${appearance.theme === "dark" ? "selected" : ""}`}
            onClick={() => selectTheme("dark")}
          >
            <div className="theme-preview dark-preview">
              <Moon size={25} />
              <span />
              <span />
            </div>

            <div className="theme-option-label">
              <Moon size={15} />
              Dark Mode
            </div>

            {appearance.theme === "dark" && (
              <CheckCircle2 size={17} className="theme-selected-icon" />
            )}
          </button>

          <button
            className={`settings-theme-card ${appearance.theme === "light" ? "selected" : ""}`}
            onClick={() => selectTheme("light")}
          >
            <div className="theme-preview light-preview">
              <Sun size={25} />
              <span />
              <span />
            </div>

            <div className="theme-option-label">
              <Sun size={15} />
              Light Mode
            </div>

            {appearance.theme === "light" && (
              <CheckCircle2 size={17} className="theme-selected-icon" />
            )}
          </button>

        </div>

        <p className="settings-helper-text">
          Your selection applies throughout PrepAI and is saved on this device.
        </p>
      </div>

      <div className="settings-option-divider" />

      <div className="settings-toggle-row">
        <div>
          <h3>Compact Layout</h3>
          <p>Prefer a more condensed interface.</p>
        </div>

        {renderToggle(
          appearance.compact,
          () => setAppearance({
            ...appearance,
            compact: !appearance.compact
          })
        )}
      </div>

      <div className="settings-save-row">
        <button
          className="primary-btn settings-save-btn"
          onClick={() => showSaved("Appearance preferences updated in this session.")}
        >
          <Save size={16} />
          Save Preferences
        </button>
      </div>

    </div>
  );

  const renderNotifications = () => (
    <div className="settings-content-card">

      <div className="settings-content-heading">
        <div className="settings-heading-icon">
          <Bell size={20} />
        </div>

        <div>
          <h2>Notifications</h2>
          <p>Choose which updates you want to receive.</p>
        </div>
      </div>

      <div className="settings-toggle-list">

        <div className="settings-toggle-row">
          <div className="settings-toggle-icon">
            <Mail size={18} />
          </div>

          <div className="settings-toggle-description">
            <h3>Email Updates</h3>
            <p>Receive important account and platform updates.</p>
          </div>

          {renderToggle(
            notifications.emailUpdates,
            () => toggleNotification("emailUpdates")
          )}
        </div>

        <div className="settings-toggle-row">
          <div className="settings-toggle-icon">
            <Smartphone size={18} />
          </div>

          <div className="settings-toggle-description">
            <h3>Practice Reminders</h3>
            <p>Get reminders to maintain your practice routine.</p>
          </div>

          {renderToggle(
            notifications.practiceReminders,
            () => toggleNotification("practiceReminders")
          )}
        </div>

        <div className="settings-toggle-row">
          <div className="settings-toggle-icon">
            <TrophyIcon />
          </div>

          <div className="settings-toggle-description">
            <h3>Challenge Alerts</h3>
            <p>Stay informed about new daily challenges.</p>
          </div>

          {renderToggle(
            notifications.challengeAlerts,
            () => toggleNotification("challengeAlerts")
          )}
        </div>

        <div className="settings-toggle-row">
          <div className="settings-toggle-icon">
            <CheckCircle2 size={18} />
          </div>

          <div className="settings-toggle-description">
            <h3>Performance Reports</h3>
            <p>Receive summaries of your learning progress.</p>
          </div>

          {renderToggle(
            notifications.performanceReports,
            () => toggleNotification("performanceReports")
          )}
        </div>

      </div>

      <div className="settings-save-row">
        <button
          className="primary-btn settings-save-btn"
          onClick={() => showSaved("Notification preferences updated in this session.")}
        >
          <Save size={16} />
          Save Preferences
        </button>
      </div>

    </div>
  );

  const renderPrivacy = () => (
    <div className="settings-content-card">

      <div className="settings-content-heading">
        <div className="settings-heading-icon">
          <ShieldCheck size={20} />
        </div>

        <div>
          <h2>Privacy & Security</h2>
          <p>Manage your profile visibility and data preferences.</p>
        </div>
      </div>

      <div className="settings-field">
        <label>Profile Visibility</label>

        <select
          value={privacy.profileVisibility}
          onChange={(e) => {
            setPrivacy({
              ...privacy,
              profileVisibility: e.target.value
            });
            setSavedMessage("");
          }}
        >
          <option value="private">Private</option>
          <option value="public">Public</option>
        </select>

        <span className="settings-helper-text">
          Choose whether your profile should be visible to other users.
        </span>
      </div>

      <div className="settings-option-divider" />

      <div className="settings-toggle-row">
        <div>
          <h3>Share Learning Progress</h3>
          <p>Allow your progress to be shared in supported features.</p>
        </div>

        {renderToggle(
          privacy.shareProgress,
          () => togglePrivacy("shareProgress")
        )}
      </div>

      <div className="settings-privacy-note">
        <ShieldCheck size={19} />
        <p>
          These are interface preferences only. Actual privacy
          enforcement will require backend access controls.
        </p>
      </div>

      <div className="settings-save-row">
        <button
          className="primary-btn settings-save-btn"
          onClick={() => showSaved("Privacy preferences updated in this session.")}
        >
          <Save size={16} />
          Save Preferences
        </button>
      </div>

    </div>
  );

  const renderInterview = () => (
    <div className="settings-content-card">

      <div className="settings-content-heading">
        <div className="settings-heading-icon">
          <Video size={20} />
        </div>

        <div>
          <h2>Interview Preferences</h2>
          <p>Set your default mock interview preferences.</p>
        </div>
      </div>

      <div className="settings-fields">

        <div className="settings-field">
          <label>Preferred Job Role</label>

          <select
            value={preferences.role}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                role: e.target.value
              })
            }
          >
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Full Stack Developer</option>
            <option>Software Developer</option>
            <option>Python Developer</option>
            <option>Java Developer</option>
            <option>Data Analyst</option>
          </select>
        </div>

        <div className="settings-field">
          <label>Default Difficulty</label>

          <select
            value={preferences.difficulty}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                difficulty: e.target.value
              })
            }
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div className="settings-field">
          <label>Preferred Interview Mode</label>

          <select
            value={preferences.mode}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                mode: e.target.value
              })
            }
          >
            <option>Text</option>
            <option>Voice</option>
          </select>
        </div>

      </div>

      <div className="settings-info-box">
        <Video size={18} />
        <p>
          These preferences will be used as defaults when
          starting a new mock interview.
        </p>
      </div>

      <div className="settings-save-row">
        <button
          className="primary-btn settings-save-btn"
          onClick={() => showSaved("Interview preferences updated in this session.")}
        >
          <Save size={16} />
          Save Preferences
        </button>
      </div>

    </div>
  );

  const renderActiveContent = () => {
    switch (activeTab) {
      case "account":
        return renderAccount();
      case "security":
        return renderSecurity();
      case "appearance":
        return renderAppearance();
      case "notifications":
        return renderNotifications();
      case "privacy":
        return renderPrivacy();
      case "interview":
        return renderInterview();
      default:
        return renderAccount();
    }
  };

  return (
    <DashboardLayout>

      <div className="settings-page">

        <div className="settings-page-heading">
          <div>
            <span className="settings-eyebrow">
              PERSONALISE YOUR EXPERIENCE
            </span>

            <h1>Settings</h1>

            <p>
              Manage your account, preferences and security.
            </p>
          </div>

          <div className="settings-page-icon">
            <SettingsIcon size={27} />
          </div>
        </div>

        {savedMessage && (
          <div className="settings-feedback">
            <CheckCircle2 size={17} />
            {savedMessage}
          </div>
        )}

        <div className="settings-layout">

          <aside className="settings-sidebar">

            <h3>Preferences</h3>

            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.id}
                  className={`settings-tab ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSavedMessage("");
                  }}
                >
                  <Icon size={17} />
                  <span>{tab.label}</span>
                </button>
              );
            })}

          </aside>

          <main className="settings-main">
            {renderActiveContent()}
          </main>

        </div>

        {/* DANGER ZONE */}

        <div className="settings-danger-card">

          <div className="settings-danger-heading">
            <div>
              <AlertTriangle size={20} />
            </div>

            <section>
              <h3>Danger Zone</h3>
              <p>
                Account deletion is permanent and cannot be undone.
              </p>
            </section>
          </div>

          {!deleteConfirmation ? (

            <button
              className="settings-delete-btn"
              onClick={() => setDeleteConfirmation(true)}
            >
              Delete Account
            </button>

          ) : (

            <div className="settings-delete-confirmation">

              <p>
                Are you sure? This is only a confirmation preview.
                Actual account deletion is not connected yet.
              </p>

              <div>
                <button
                  className="secondary-btn"
                  onClick={() => setDeleteConfirmation(false)}
                >
                  Cancel
                </button>

                <button
                  className="settings-delete-btn"
                  onClick={() => {
                    setDeleteConfirmation(false);
                    showSaved("Account deletion is not available in demo mode.");
                  }}
                >
                  Confirm Preview
                </button>
              </div>

            </div>

          )}

        </div>

        <p className="settings-footer-note">
          <ShieldCheck size={14} />
          PrepAI Settings · Frontend demonstration
        </p>

      </div>

    </DashboardLayout>
  );
}

function TrophyIcon() {
  return <Award size={18} />;
}

export default Settings;
