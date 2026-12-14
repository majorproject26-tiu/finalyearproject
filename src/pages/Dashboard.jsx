
import {
  Video,
  FileText,
  ScanSearch,
  ArrowUpRight,
  ArrowRight,
  Flame,
  Target,
  Trophy,
  Clock,
  Sparkles,
  CircleCheck,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { getCurrentUser } from "../lib/currentUser";
import { getAI } from "../lib/aiApi";


function Dashboard() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [reports, setReports] = useState([]);

  useEffect(() => {
    getAI("interviews/reports")
      .then((result) => setReports(result.reports || []))
      .catch(() => setReports([]));
  }, []);

  const averageScore = reports.length
    ? Math.round(reports.reduce((total, report) => total + report.score, 0) / reports.length)
    : "N/A";
  const chartData = useMemo(() => [...reports].reverse().slice(-7).map((report) => ({
    day: new Date(report.createdAt).toLocaleDateString(undefined, { weekday: "short" }),
    score: report.score
  })), [reports]);

  return (
    <DashboardLayout>

      {/* WELCOME SECTION */}

      <div className="welcome-section">

        <div>
          <p className="welcome-date">{new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" }).toUpperCase()}</p>

          <h1>
            Welcome back, <span>{user?.fullName || "there"}!</span> 👋
          </h1>

          <p className="welcome-description">
            Ready to take another step towards your dream career?
            Let's make today productive.
          </p>
        </div>

        <button
          className="primary-btn welcome-btn"
          onClick={() => navigate("/interview")}
        >
          <Video size={17} />
          Start Interview
        </button>

      </div>


      {/* PROFILE COMPLETION */}

      <div className="profile-completion">

        <div className="completion-icon">
          <Sparkles size={23} />
        </div>

        <div className="completion-info">
          <h3>Complete your profile</h3>

          <p>
            Add your skills and career preferences to get
            personalised interview recommendations.
          </p>

          <div className="progress-track">
            <div className="progress-fill"></div>
          </div>

          <span>Profile details come from your account</span>
        </div>

        <button
          className="completion-btn"
          onClick={() => navigate("/profile")}
        >
          Complete Profile <ArrowRight size={16} />
        </button>

      </div>


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon purple">
              <Video size={21} />
            </div>
            <span className="stat-change">New</span>
          </div>

          <h2>{reports.length}</h2>
          <p>Total Interviews</p>
          <span className="stat-subtitle">Complete an interview to get a score</span>
        </div>


        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon blue">
              <Target size={21} />
            </div>
            <span className="stat-change">New</span>
          </div>

          <h2>{averageScore}<span className="stat-unit">/100</span></h2>
          <p>Average Score</p>
          <span className="stat-subtitle">Your overall performance</span>
        </div>


        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon orange">
              <Flame size={21} />
            </div>
            <span className="stat-change">No activity</span>
          </div>

          <h2>0 Days</h2>
          <p>Practice Streak</p>
          <span className="stat-subtitle">Keep the momentum going!</span>
        </div>


        <div className="stat-card">
          <div className="stat-top">
            <div className="stat-icon green">
              <Trophy size={21} />
            </div>
            <span className="stat-change">+3</span>
          </div>

          <h2>0</h2>
          <p>Challenges Completed</p>
          <span className="stat-subtitle">Keep learning every day</span>
        </div>

      </div>


      {/* CHART AND DAILY CHALLENGE */}

      <div className="dashboard-middle">

        <div className="dashboard-panel performance-panel">

          <div className="panel-heading">
            <div>
              <h3>Performance Overview</h3>
              <p>Track your interview performance</p>
            </div>

            <select defaultValue="week">
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <div className="chart-summary">
            <h2>{averageScore}<span>/100</span></h2>
          </div>

          <div className="performance-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>

                <defs>
                  <linearGradient
                    id="performanceGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="#8170ff"
                      stopOpacity={0.35}
                    />

                    <stop
                      offset="100%"
                      stopColor="#8170ff"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  stroke="#30364b"
                  strokeDasharray="4 4"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  stroke="#858ba0"
                  tickLine={false}
                  axisLine={false}
                  fontSize={11}
                />

                <YAxis
                  stroke="#858ba0"
                  tickLine={false}
                  axisLine={false}
                  fontSize={11}
                  domain={[0, 100]}
                />

                <Tooltip
                  contentStyle={{
                    background: "#191d2e",
                    border: "1px solid #393f55",
                    borderRadius: "9px",
                    color: "#fff"
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#8b7aff"
                  strokeWidth={3}
                  fill="url(#performanceGradient)"
                  activeDot={{ r: 6 }}
                />

              </AreaChart>
            </ResponsiveContainer>
          </div>

        </div>


        {/* DAILY CHALLENGE */}

        <div className="dashboard-panel challenge-panel">

          <div className="challenge-label">
            <Trophy size={17} />
            DAILY CHALLENGE
          </div>

          <div className="challenge-illustration">
            <Target size={48} />
          </div>

          <h3>Test your technical skills!</h3>

          <p>
            Answer 5 Python programming questions and
            improve your problem-solving abilities.
          </p>

          <div className="challenge-meta">
            <span><Clock size={14} /> 10 minutes</span>
            <span><CircleCheck size={14} /> 5 questions</span>
          </div>

          <button
            className="challenge-btn"
            onClick={() => navigate("/challenges")}
          >
            Start Challenge <ArrowRight size={16} />
          </button>

        </div>

      </div>


      {/* RECENT INTERVIEWS */}

      <div className="dashboard-panel recent-panel">

        <div className="panel-heading">

          <div>
            <h3>Recent Interviews</h3>
            <p>Your latest interview practice sessions</p>
          </div>

          <button
            className="view-all-btn"
            onClick={() => navigate("/analytics")}
          >
            View All <ArrowRight size={15} />
          </button>

        </div>


          <div className="interview-table">

          <div className="interview-table-header">
            <span>INTERVIEW</span>
            <span>DATE</span>
            <span>DURATION</span>
            <span>SCORE</span>
            <span>STATUS</span>
          </div>

          {reports.slice(0, 3).map((item) => (
            <div className="interview-row" key={item._id || item.id}>
              <div className="interview-role"><div className="interview-icon"><Video size={17} /></div><strong>{item.role} ({item.category})</strong></div>
              <span>{new Date(item.createdAt).toLocaleDateString()}</span>
              <span>{item.questionsAnswered} questions</span>
              <strong className="interview-score">{item.score}/100</strong>
              <span className="interview-status">Completed</span>
            </div>
          ))}
          {!reports.length && <div className="interview-row"><span>No interview reports yet. Complete an AI interview to get your first report.</span></div>}

        </div>

      </div>


      {/* QUICK ACTIONS */}

      <div className="quick-actions-section">

        <h3>Quick Actions</h3>

        <div className="quick-actions-grid">

          <button
            className="quick-action-card"
            onClick={() => navigate("/interview")}
          >
            <div className="quick-icon purple">
              <Video size={21} />
            </div>

            <div>
              <h4>AI Mock Interview</h4>
              <p>Practice with AI-powered interviews</p>
            </div>

            <ArrowUpRight size={18} />
          </button>


          <button
            className="quick-action-card"
            onClick={() => navigate("/resume-builder")}
          >
            <div className="quick-icon blue">
              <FileText size={21} />
            </div>

            <div>
              <h4>Build Your CV</h4>
              <p>Create a professional resume</p>
            </div>

            <ArrowUpRight size={18} />
          </button>


          <button
            className="quick-action-card"
            onClick={() => navigate("/resume-analyzer")}
          >
            <div className="quick-icon green">
              <ScanSearch size={21} />
            </div>

            <div>
              <h4>Analyze Resume</h4>
              <p>Get feedback on your resume</p>
            </div>

            <ArrowUpRight size={18} />
          </button>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;
