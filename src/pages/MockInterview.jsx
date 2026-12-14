
import { useState } from "react";

import {
  Video,
  Mic,
  MessageSquare,
  Clock,
  BriefcaseBusiness,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Sparkles,
  Target,
  X
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import { callAI } from "../lib/aiApi";

const questionBank = {
  "Web Developer": [
    "Tell me about yourself and your experience with web development.",
    "What is the difference between HTML, CSS and JavaScript?",
    "Explain the concept of React components.",
    "What is the difference between props and state in React?",
    "How would you improve the performance of a website?"
  ],

  "Python Developer": [
    "Tell me about yourself and your Python experience.",
    "What are lists and tuples in Python?",
    "Explain the difference between == and is.",
    "What are Python decorators?",
    "How do you handle exceptions in Python?"
  ],

  "Data Analyst": [
    "Tell me about yourself and your interest in data analysis.",
    "What is the difference between SQL and Excel?",
    "What is data cleaning and why is it important?",
    "Explain the difference between mean, median and mode.",
    "How would you handle missing values in a dataset?"
  ],

  "Java Developer": [
    "Tell me about yourself and your Java experience.",
    "What is the difference between JDK, JRE and JVM?",
    "Explain the concept of object-oriented programming.",
    "What is inheritance in Java?",
    "What is the difference between an interface and an abstract class?"
  ],

  "Software Developer": [
    "Tell me about yourself and your interest in software development.",
    "What is the software development life cycle?",
    "What is the difference between frontend and backend development?",
    "Explain the concept of object-oriented programming.",
    "How do you approach debugging a program?"
  ]
};

function MockInterview() {
  const [role, setRole] = useState("Web Developer");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [interviewType, setInterviewType] = useState("Technical");

  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = questions[questionIndex];

  const progress = ((questionIndex + 1) / questions.length) * 100;

  const answeredCount = Object.values(answers).filter(
    answer => answer.trim().length > 0
  ).length;

  const handleAnswer = (value) => {
    setAnswers({
      ...answers,
      [questionIndex]: value
    });
  };

  const startInterview = async () => {
    setQuestionIndex(0);
    setAnswers({});
    setCompleted(false);
    setReport(null);
    setError("");
    setIsLoading(true);
    try {
      const result = await callAI("interviews/questions", { role, difficulty, category: interviewType, count: 5 });
      setQuestions(result.questions);
      setStarted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const nextQuestion = async () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
    } else {
      setError("");
      setIsLoading(true);
      try {
        const result = await callAI("interviews/evaluate", {
          role,
          difficulty,
          category: interviewType,
          answers: questions.map((question, index) => ({ question, answer: answers[index] || "" }))
        });
        setReport(result);
        setStarted(false);
        setCompleted(true);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const previousQuestion = () => {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1);
    }
  };

  const resetInterview = () => {
    setStarted(false);
    setCompleted(false);
    setQuestionIndex(0);
    setAnswers({});
    setReport(null);
    setError("");
  };

  return (
    <DashboardLayout>
      <div className="mock-interview-page">

        {!started && !completed && (
          <>
            <div className="module-heading">
              <div>
                <p className="module-eyebrow">PRACTICE AND IMPROVE</p>
                <h1>AI Mock Interview</h1>
                <p>
                  Prepare for your next opportunity with personalised
                  interview practice.
                </p>
              </div>

              <div className="module-heading-icon">
                <Video size={29} />
              </div>
            </div>

            <div className="interview-setup-grid">

              <div className="interview-setup-card">

                <div className="setup-title">
                  <Sparkles size={20} />
                  <h2>Configure your interview</h2>
                </div>

                <p className="setup-description">
                  Customise your practice session according to your
                  career goals.
                </p>

                <div className="setup-field">
                  <label>Choose your job role</label>

                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    {Object.keys(questionBank).map(item => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="setup-field">
                  <label>Difficulty level</label>

                  <div className="difficulty-options">
                    {["Beginner", "Intermediate", "Advanced"].map(level => (
                      <button
                        key={level}
                        className={
                          difficulty === level
                            ? "difficulty-option selected"
                            : "difficulty-option"
                        }
                        onClick={() => setDifficulty(level)}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setup-field">
                  <label>Interview category</label>

                  <div className="interview-type-options">
                    <button
                      className={
                        interviewType === "Technical"
                          ? "type-option selected"
                          : "type-option"
                      }
                      onClick={() => setInterviewType("Technical")}
                    >
                      <BriefcaseBusiness size={19} />
                      <span>Technical</span>
                    </button>

                    <button
                      className={
                        interviewType === "HR"
                          ? "type-option selected"
                          : "type-option"
                      }
                      onClick={() => setInterviewType("HR")}
                    >
                      <MessageSquare size={19} />
                      <span>HR Interview</span>
                    </button>
                  </div>
                </div>

                <div className="setup-field">
                  <label>Interview mode</label>

                  <div className="mode-card selected">
                    <MessageSquare size={20} />

                    <div>
                      <h4>Text-based interview</h4>
                      <p>Type your answers to the questions.</p>
                    </div>

                    <CheckCircle2 size={19} className="mode-check" />
                  </div>

                  <div className="mode-card disabled">
                    <Mic size={20} />

                    <div>
                      <h4>Voice interview</h4>
                      <p>Speak your answers using your microphone.</p>
                    </div>

                    <span className="coming-soon">Coming soon</span>
                  </div>
                </div>

                <button
                  className="start-interview-btn"
                  onClick={startInterview}
                  disabled={isLoading}
                >
                  <Video size={18} />
                  {isLoading ? "Generating questions..." : "Start Interview"}
                  <ChevronRight size={18} />
                </button>
                {error && <p className="form-error">{error}</p>}

              </div>

              <div className="interview-info-column">

                <div className="interview-info-card">
                  <div className="info-card-icon">
                    <Target size={25} />
                  </div>

                  <h3>What you'll practise</h3>

                  <ul>
                    <li>Job-specific interview questions</li>
                    <li>Technical knowledge and concepts</li>
                    <li>Problem-solving skills</li>
                    <li>Professional communication</li>
                  </ul>
                </div>

                <div className="session-info-card">
                  <h3>Session Overview</h3>

                  <div>
                    <span><BriefcaseBusiness size={16} /> Job Role</span>
                    <strong>{role}</strong>
                  </div>

                  <div>
                    <span><Target size={16} /> Difficulty</span>
                    <strong>{difficulty}</strong>
                  </div>

                  <div>
                    <span><MessageSquare size={16} /> Category</span>
                    <strong>{interviewType}</strong>
                  </div>

                  <div>
                    <span><Clock size={16} /> Questions</span>
                    <strong>5 Questions</strong>
                  </div>
                </div>

              </div>
            </div>
          </>
        )}

        {started && (
          <div className="active-interview">

            <div className="active-interview-top">
              <div>
                <p className="module-eyebrow">INTERVIEW SESSION</p>
                <h1>{role} Interview</h1>
              </div>

              <button
                className="exit-interview-btn"
                onClick={resetInterview}
              >
                <X size={17} />
                Exit Interview
              </button>
            </div>

            <div className="question-progress-card">
              <div className="question-progress-heading">
                <span>Interview Progress</span>
                <strong>
                  Question {questionIndex + 1} of {questions.length}
                </strong>
              </div>

              <div className="question-progress-track">
                <div
                  className="question-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="question-card">

              <div className="question-card-top">
                <span className="question-number">
                  QUESTION {String(questionIndex + 1).padStart(2, "0")}
                </span>

                <span className="question-category">
                  {interviewType}
                </span>
              </div>

              <h2>{currentQuestion}</h2>

              <p className="question-instruction">
                Take your time and provide a clear, well-structured answer.
              </p>

              <label htmlFor="interview-answer">Your Answer</label>

              <textarea
                id="interview-answer"
                value={answers[questionIndex] || ""}
                onChange={(e) => handleAnswer(e.target.value)}
                placeholder="Type your answer here..."
                rows={8}
              />

              <div className="answer-footer">
                <span>
                  {(answers[questionIndex] || "").trim().length} characters
                </span>
                <span>Text interview mode</span>
              </div>

              <div className="question-navigation">
                <button
                  className="previous-question-btn"
                  onClick={previousQuestion}
                  disabled={questionIndex === 0}
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>

                <button
                  className="next-question-btn"
                  onClick={nextQuestion}
                  disabled={isLoading}
                >
                  {isLoading ? "Evaluating..." : questionIndex === questions.length - 1
                    ? "Finish Interview"
                    : "Next Question"}

                  <ChevronRight size={17} />
                </button>
              </div>

            </div>

            {error && <p className="form-error">{error}</p>}

          </div>
        )}

        {completed && (
          <div className="interview-completed">

            <div className="completed-icon">
              <CheckCircle2 size={42} />
            </div>

            <p className="module-eyebrow">SESSION COMPLETED</p>

            <h1>Great work!</h1>

            <p className="completed-description">
              You have completed your {role} practice interview.
              Keep practising to improve your confidence.
            </p>

            <div className="completed-summary">
              <div>
                <span>Job Role</span>
                <strong>{role}</strong>
              </div>

              <div>
                <span>Difficulty</span>
                <strong>{difficulty}</strong>
              </div>

              <div>
                <span>Questions Answered</span>
                <strong>{answeredCount} / {questions.length}</strong>
              </div>
            </div>

            {report && (
              <div className="completed-summary">
                <div><span>AI Score</span><strong>{report.score}/100</strong></div>
                <div><span>Feedback</span><strong>{report.feedback}</strong></div>
                <div><span>Strengths</span><strong>{report.strengths.join(" • ") || "Keep practising"}</strong></div>
                <div><span>To improve</span><strong>{report.improvements.join(" • ") || "Continue practising"}</strong></div>
              </div>
            )}

            <div className="completed-actions">
              <button
                className="start-interview-btn"
                onClick={resetInterview}
              >
                Practise Again
              </button>

              <button
                className="previous-question-btn"
                onClick={() => window.location.assign("/dashboard")}
              >
                Back to Dashboard
              </button>
            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

export default MockInterview;
