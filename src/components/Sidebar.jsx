
import { NavLink, useNavigate } from "react-router-dom";

import {
  BrainCircuit,
  LayoutDashboard,
  Video,
  FileText,
  ScanSearch,
  BookOpen,
  Trophy,
  ChartNoAxesCombined,
  UserRound,
  Settings,
  LogOut,
  Sparkles
} from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "MAIN MENU",
      items: [
        {
          name: "Overview",
          icon: LayoutDashboard,
          path: "/dashboard"
        },
        {
          name: "AI Interview",
          icon: Video,
          path: "/interview"
        },
        {
          name: "Resume Builder",
          icon: FileText,
          path: "/resume-builder"
        },
        {
          name: "Resume Analyzer",
          icon: ScanSearch,
          path: "/resume-analyzer"
        },
        {
          name: "Question Bank",
          icon: BookOpen,
          path: "/question-bank"
        },
        {
          name: "Daily Challenges",
          icon: Trophy,
          path: "/challenges"
        },
        {
          name: "Performance",
          icon: ChartNoAxesCombined,
          path: "/analytics"
        }
      ]
    }
  ];

  return (
    <aside className="sidebar">

      {/* LOGO */}

      <div className="sidebar-logo">
        <BrainCircuit size={29} />
        <span>Prep<span className="logo-highlight">AI</span></span>
      </div>

      {/* MENU */}

      <div className="sidebar-menu">

        {menuItems.map((section, index) => (
          <div className="menu-section" key={index}>

            <p className="menu-heading">
              {section.title}
            </p>

            {section.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  to={item.path}
                  key={item.name}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}

          </div>
        ))}

      </div>

      {/* BOTTOM SECTION */}

      <div className="sidebar-bottom">

        <NavLink to="/profile" className="sidebar-link">
          <UserRound size={19} />
          <span>My Profile</span>
        </NavLink>

        <NavLink to="/settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <button
          className="sidebar-link logout-link"
          onClick={() => navigate("/login")}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

        {/* UPGRADE CARD */}

        <div className="sidebar-upgrade">
          <Sparkles size={22} />

          <h4>Level up your career</h4>

          <p>
            Keep practising and improve your interview skills.
          </p>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
