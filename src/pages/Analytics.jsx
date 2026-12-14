
import { useEffect, useMemo, useState } from "react";

import {
  TrendingUp,
  Target,
  Video,
  Trophy,
  BrainCircuit,
  CheckCircle2,
  Clock,
  BarChart3
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

import DashboardLayout from "../layouts/DashboardLayout";
import { getAI } from "../lib/aiApi";


function Analytics() {

  const [timeRange, setTimeRange] = useState("week");
  const [reports, setReports] = useState([]);

  useEffect(() => {
    getAI("interviews/reports")
      .then((result) => setReports(result.reports || []))
      .catch(() => setReports([]));
  }, []);

  const chartData = useMemo(() => [...reports].reverse().slice(timeRange === "week" ? -7 : -30).map((report) => ({
    day: new Date(report.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    score: report.score
  })), [reports, timeRange]);
  const averageScore = reports.length
    ? Math.round(reports.reduce((total, report) => total + report.score, 0) / reports.length)
    : "N/A";
  const skillData = [...new Set(reports.map((report) => report.category))].map((category) => {
    const categoryReports = reports.filter((report) => report.category === category);
    return { skill: category, score: Math.round(categoryReports.reduce((total, report) => total + report.score, 0) / categoryReports.length) };
  });
  const interviewHistory = reports;

  return (
    <DashboardLayout>

      <div className="analytics-page">

        {/* HEADING */}

        <div className="analytics-heading">
          <div>
            <p className="module-eyebrow">TRACK YOUR GROWTH</p>
            <h1>Performance Analytics</h1>
            <p>
              Understand your progress and identify areas
              where you can improve.
            </p>
          </div>

          <div className="analytics-heading-icon">
            <BarChart3 size={29} />
          </div>
        </div>


        {/* OVERVIEW CARDS */}

        <div className="analytics-stats-grid">

          <div className="analytics-stat-card">
            <div className="analytics-stat-top">
              <div className="analytics-icon purple">
                <Target size={21} />
              </div>
              <span className="analytics-neutral">No data</span>
            </div>

            <h2>{averageScore}<span>/100</span></h2>
            <p>Average Performance</p>
            <small>Complete an interview to get a score</small>
          </div>


          <div className="analytics-stat-card">
            <div className="analytics-stat-top">
              <div className="analytics-icon blue">
                <Video size={21} />
              </div>
              <span className="analytics-neutral">No data</span>
            </div>

            <h2>{reports.length}</h2>
            <p>Total Interviews</p>
            <small>Practice sessions completed</small>
          </div>


          <div className="analytics-stat-card">
            <div className="analytics-stat-top">
              <div className="analytics-icon green">
                <Trophy size={21} />
              </div>
              <span className="analytics-neutral">No data</span>
            </div>

            <h2>0</h2>
            <p>Challenges Completed</p>
            <small>Learning achievements</small>
          </div>


          <div className="analytics-stat-card">
            <div className="analytics-stat-top">
              <div className="analytics-icon orange">
                <Clock size={21} />
              </div>
              <span className="analytics-neutral">
              No activity yet
              </span>
            </div>

            <h2>0<span> hrs</span></h2>
            <p>Practice Time</p>
            <small>Total learning time</small>
          </div>

        </div>


        {/* PERFORMANCE CHART */}

        <div className="analytics-main-grid">

          <div className="analytics-panel">

            <div className="analytics-panel-heading">

              <div>
                <h3>Performance Trend</h3>
                <p>Monitor your interview scores over time.</p>
              </div>

              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>

            </div>


            <div className="analytics-chart-summary">
              <h2>{averageScore}/100</h2>

              <span>
                No interview scores yet
              </span>
            </div>


            <div className="analytics-area-chart">

              <ResponsiveContainer width="100%" height="100%">

                <AreaChart data={chartData}>

                  <defs>
                    <linearGradient
                      id="analyticsGradient"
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
                    fontSize={10}
                  />

                  <YAxis
                    domain={[0, 100]}
                    stroke="#858ba0"
                    tickLine={false}
                    axisLine={false}
                    fontSize={10}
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
                    fill="url(#analyticsGradient)"
                    activeDot={{ r: 6 }}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </div>


          {/* PERFORMANCE SUMMARY */}

          <div className="analytics-panel performance-summary">

            <h3>Performance Summary</h3>
            <p>Your current learning progress.</p>

            <div className="summary-score-circle">
              <div>
                <h2>—</h2>
                <span>No scores yet</span>
              </div>
            </div>

            <div className="summary-indicator">
              <span>Technical Knowledge</span>
              <strong>—</strong>
            </div>

            <div className="summary-track">
              <div style={{ width: "0%" }} />
            </div>

            <div className="summary-indicator">
              <span>Communication</span>
              <strong>—</strong>
            </div>

            <div className="summary-track">
              <div style={{ width: "0%" }} />
            </div>

            <div className="summary-indicator">
              <span>Confidence</span>
              <strong>—</strong>
            </div>

            <div className="summary-track">
              <div style={{ width: "0%" }} />
            </div>

          </div>

        </div>


        {/* SKILL PERFORMANCE */}

        <div className="analytics-panel skill-performance-panel">

          <div className="analytics-panel-heading">
            <div>
              <h3>Skill Performance</h3>
              <p>Explore your performance across different skills.</p>
            </div>

            <BrainCircuit size={22} color="#a99aff" />
          </div>


          <div className="skill-performance-chart">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart
                data={skillData}
                layout="vertical"
                margin={{ left: 10, right: 25 }}
              >

                <CartesianGrid
                  stroke="#30364b"
                  strokeDasharray="4 4"
                  horizontal={false}
                />

                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="#858ba0"
                  tickLine={false}
                  axisLine={false}
                  fontSize={10}
                />

                <YAxis
                  type="category"
                  dataKey="skill"
                  width={115}
                  stroke="#aeb4c5"
                  tickLine={false}
                  axisLine={false}
                  fontSize={10}
                />

                <Tooltip
                  contentStyle={{
                    background: "#191d2e",
                    border: "1px solid #393f55",
                    borderRadius: "9px",
                    color: "#fff"
                  }}
                />

                <Bar
                  dataKey="score"
                  fill="#8170f5"
                  radius={[0, 6, 6, 0]}
                  barSize={17}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* STRENGTHS AND IMPROVEMENTS */}

        <div className="analytics-insights-grid">

          <div className="analytics-insight-card">

            <div className="insight-heading">
              <CheckCircle2 size={21} />
              <h3>Your Strengths</h3>
            </div>

            <p>
              Areas where you're performing well.
            </p>

            <ul>
              <li>Complete an interview to see your strengths.</li>
            </ul>

          </div>


          <div className="analytics-insight-card improvement-card">

            <div className="insight-heading">
              <TrendingUp size={21} />
              <h3>Areas to Improve</h3>
            </div>

            <p>
              Focus on these areas to improve your results.
            </p>

            <ul>
              <li>Your improvement suggestions will appear after your first interview.</li>
            </ul>

          </div>

        </div>


        {/* INTERVIEW HISTORY */}

        <div className="analytics-panel analytics-history">

          <div className="analytics-panel-heading">
            <div>
              <h3>Interview History</h3>
              <p>Your recent interview performance.</p>
            </div>
          </div>

          <div className="analytics-history-list">

            {interviewHistory.map((item, index) => (

              <div className="analytics-history-row" key={index}>

                <div className="history-role-icon">
                  <Video size={17} />
                </div>

                <div className="history-role">
                  <h4>{item.role}</h4>
                  <p>{new Date(item.createdAt).toLocaleDateString()}</p>
                </div>

                <div className="history-duration">
                  <Clock size={14} />
                  {item.questionsAnswered} questions
                </div>

                <div className="history-score">
                  {item.score}/100
                </div>

              </div>

            ))}

          </div>

        </div>


        <p className="analytics-demo-note">
          <CheckCircle2 size={14} />
          Interview reports are saved after AI evaluation. Challenge history will appear here when challenge tracking is added.
        </p>

      </div>

    </DashboardLayout>
  );
}

export default Analytics;
