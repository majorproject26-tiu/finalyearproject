
import { useState } from "react";

import {
  Flame,
  Trophy,
  Target,
  CalendarDays,
  Clock,
  CheckCircle2,
  Zap,
  Code2,
  Database,
  Brain,
  ChevronRight,
  Lightbulb,
  Award
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import { callAI } from "../lib/aiApi";


const sampleChallenges = [
  {
    id: 1,
    title: "Reverse a String",
    category: "Python",
    difficulty: "Easy",
    points: 20,
    duration: "10 min",
    question:
      "Write a Python program to reverse a string without using the built-in reverse function.",
    hint:
      "Try using string slicing or a loop to construct the reversed string.",
    solution:
      'text = "PrepAI"\nreversed_text = text[::-1]\nprint(reversed_text)\n\nOutput: IAperP'
  },
  {
    id: 2,
    title: "Find the Second Largest",
    category: "Java",
    difficulty: "Medium",
    points: 30,
    duration: "15 min",
    question:
      "Write a Java program to find the second largest element in an integer array.",
    hint:
      "Keep track of the largest and second largest values while iterating through the array.",
    solution:
      "int[] arr = {10, 25, 8, 40, 30};\nArrays.sort(arr);\nSystem.out.println(arr[arr.length - 2]);\n\nOutput: 30"
  },
  {
    id: 3,
    title: "SQL Employee Query",
    category: "SQL",
    difficulty: "Easy",
    points: 20,
    duration: "10 min",
    question:
      "Write an SQL query to display employees whose salary is greater than 50000.",
    hint:
      "Use the WHERE clause to filter rows based on salary.",
    solution:
      "SELECT *\nFROM employees\nWHERE salary > 50000;"
  },
  {
    id: 4,
    title: "React State Management",
    category: "React",
    difficulty: "Hard",
    points: 50,
    duration: "20 min",
    question:
      "Explain how useState works in React and write a component that increments a counter when a button is clicked.",
    hint:
      "Use the useState hook to create a state variable and its setter function.",
    solution:
      "import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      {count}\n    </button>\n  );\n}"
  },
  {
    id: 5,
    title: "Database Normalization",
    category: "DBMS",
    difficulty: "Medium",
    points: 30,
    duration: "15 min",
    question:
      "What is database normalization? Explain 1NF, 2NF and 3NF briefly.",
    hint:
      "Think about reducing redundancy and improving data organization.",
    solution:
      "1NF: Each column contains atomic values.\n2NF: It is in 1NF and has no partial dependency.\n3NF: It is in 2NF and has no transitive dependency."
  },
  {
    id: 6,
    title: "Palindrome Checker",
    category: "Python",
    difficulty: "Easy",
    points: 20,
    duration: "10 min",
    question:
      "Write a Python program to check whether a given word is a palindrome.",
    hint:
      "A palindrome reads the same forward and backward.",
    solution:
      'word = "madam"\n\nif word == word[::-1]:\n    print("Palindrome")\nelse:\n    print("Not Palindrome")'
  }
];


function Challenges() {

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [challenges, setChallenges] = useState(sampleChallenges);
  const [completed, setCompleted] = useState([]);
  const [activeChallenge, setActiveChallenge] = useState(null);
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [aiError, setAiError] = useState("");
  const [grade, setGrade] = useState(null);

  const categories = [
    "All",
    "Python",
    "Java",
    "SQL",
    "React",
    "DBMS"
  ];

  const filteredChallenges = challenges.filter((challenge) => {
    const categoryMatch =
      selectedCategory === "All" ||
      challenge.category === selectedCategory;

    const difficultyMatch =
      selectedDifficulty === "All" ||
      challenge.difficulty === selectedDifficulty;

    return categoryMatch && difficultyMatch;
  });

  const totalPoints = challenges
    .filter((challenge) => completed.includes(challenge.id))
    .reduce((total, challenge) => total + challenge.points, 0);

  const handleComplete = async () => {
    if (!activeChallenge || completed.includes(activeChallenge.id)) {
      return;
    }
    setIsEvaluating(true);
    setAiError("");
    try {
      const result = await callAI("challenges/evaluate", {
        question: activeChallenge.question,
        answer,
        category: activeChallenge.category
      });
      setGrade(result);
      if (result.passed) {
        setCompleted((previous) => [...previous, activeChallenge.id]);
        setActiveChallenge(null);
        setAnswer("");
        setShowHint(false);
        setShowSolution(false);
      }
    } catch (err) {
      setAiError(err.message);
    } finally {
      setIsEvaluating(false);
    }
  };

  const openChallenge = (challenge) => {
    setActiveChallenge(challenge);
    setAnswer("");
    setShowHint(false);
    setShowSolution(false);
    setGrade(null);
    setAiError("");
  };

  const generateChallenge = async () => {
    setIsGenerating(true);
    setAiError("");
    try {
      const category = selectedCategory === "All" ? "Python" : selectedCategory;
      const difficulty = selectedDifficulty === "All" ? "Easy" : selectedDifficulty;
      const challenge = await callAI("challenges/generate", { category, difficulty });
      setChallenges((previous) => [...previous, challenge]);
      setSelectedCategory(category);
      setSelectedDifficulty(difficulty);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <DashboardLayout>

      <div className="challenges-page">

        {/* HEADER */}

        <div className="challenges-heading">
          <div>
            <span className="challenge-eyebrow">
              LEARN. PRACTISE. IMPROVE.
            </span>

            <h1>Daily Challenges</h1>

            <p>
              Sharpen your skills with daily coding and
              technical challenges.
            </p>
          </div>

          <div className="challenge-heading-icon">
            <Zap size={29} />
          </div>
        </div>


        {/* STATS */}

        <div className="challenge-stats-grid">

          <div className="challenge-stat-card">
            <div className="challenge-stat-icon orange">
              <Flame size={21} />
            </div>

            <h2>0 Days</h2>
            <p>Current Streak</p>
            <small>Keep practising to build a streak</small>
          </div>

          <div className="challenge-stat-card">
            <div className="challenge-stat-icon purple">
              <Trophy size={21} />
            </div>

            <h2>{completed.length}</h2>
            <p>Challenges Completed</p>
            <small>In this session</small>
          </div>

          <div className="challenge-stat-card">
            <div className="challenge-stat-icon green">
              <Target size={21} />
            </div>

            <h2>{totalPoints}</h2>
            <p>Points Earned</p>
            <small>From completed challenges</small>
          </div>

          <div className="challenge-stat-card">
            <div className="challenge-stat-icon blue">
              <CalendarDays size={21} />
            </div>

            <h2>{challenges.length - completed.length}</h2>
            <p>Challenges Remaining</p>
            <small>Available challenges</small>
          </div>

        </div>


        {/* DAILY PROGRESS */}

        <div className="challenge-progress-panel">

          <div className="challenge-progress-info">
            <div>
              <h3>Today's Progress</h3>
              <p>Complete challenges to earn points.</p>
            </div>

            <strong>
              {completed.length}/{challenges.length}
            </strong>
          </div>

          <div className="challenge-progress-track">
            <div
              style={{
                width: `${(completed.length / challenges.length) * 100}%`
              }}
            />
          </div>

          <span>
            {completed.length === challenges.length
              ? "Amazing! You've completed every challenge."
              : "Keep going. Every challenge brings you closer to your goals!"}
          </span>

        </div>


        {/* FILTERS */}

        <div className="challenge-section-heading">
          <div>
            <h2>Explore Challenges</h2>
            <p>Choose a challenge or ask AI to create a new one.</p>
          </div>
          <button className="primary-btn" onClick={generateChallenge} disabled={isGenerating}>
            <Zap size={16} /> {isGenerating ? "Generating..." : "Generate AI Challenge"}
          </button>
        </div>

        {aiError && <p className="form-error">{aiError}</p>}


        <div className="challenge-filters">

          <div className="challenge-category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category ? "active" : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

        </div>


        {/* CHALLENGE CARDS */}

        <div className="challenge-cards-grid">

          {filteredChallenges.map((challenge) => {

            const isCompleted = completed.includes(challenge.id);

            return (

              <div className="challenge-card" key={challenge.id}>

                <div className="challenge-card-top">

                  <div className="challenge-card-icon">
                    {challenge.category === "SQL" ||
                    challenge.category === "DBMS"
                      ? <Database size={22} />
                      : challenge.category === "Python" ||
                        challenge.category === "Java" ||
                        challenge.category === "React"
                        ? <Code2 size={22} />
                        : <Brain size={22} />}
                  </div>

                  <span className={`difficulty-badge ${challenge.difficulty.toLowerCase()}`}>
                    {challenge.difficulty}
                  </span>

                </div>


                <span className="challenge-category-label">
                  {challenge.category}
                </span>

                <h3>{challenge.title}</h3>

                <p className="challenge-description">
                  {challenge.question}
                </p>


                <div className="challenge-card-meta">

                  <span>
                    <Zap size={14} />
                    {challenge.points} points
                  </span>

                  <span>
                    <Clock size={14} />
                    {challenge.duration}
                  </span>

                </div>


                <button
                  className={`challenge-start-btn ${isCompleted ? "completed" : ""}`}
                  onClick={() => openChallenge(challenge)}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 size={16} />
                      Completed
                    </>
                  ) : (
                    <>
                      Start Challenge
                      <ChevronRight size={16} />
                    </>
                  )}
                </button>

              </div>

            );

          })}

          {filteredChallenges.length === 0 && (
            <div className="challenge-empty">
              No challenges found for these filters.
            </div>
          )}

        </div>


        {/* CHALLENGE MODAL */}

        {activeChallenge && (

          <div
            className="challenge-modal-overlay"
            onClick={() => setActiveChallenge(null)}
          >

            <div
              className="challenge-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="challenge-modal-header">

                <div>
                  <span className="challenge-category-label">
                    {activeChallenge.category}
                  </span>

                  <h2>{activeChallenge.title}</h2>
                </div>

                <button
                  className="challenge-close-btn"
                  onClick={() => setActiveChallenge(null)}
                >
                  ×
                </button>

              </div>


              <div className="challenge-modal-meta">
                <span>{activeChallenge.difficulty}</span>
                <span>{activeChallenge.points} points</span>
                <span>{activeChallenge.duration}</span>
              </div>


              <div className="challenge-question-box">
                <h3>Problem Statement</h3>
                <p>{activeChallenge.question}</p>
              </div>


              <label className="challenge-answer-label">
                Your Answer
              </label>

              <textarea
                className="challenge-answer-input"
                placeholder="Write your solution or explanation here..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={7}
              />

              {grade && (
                <div className="challenge-hint-box">
                  <strong>AI score: {grade.score}/100</strong>
                  <p>{grade.feedback}</p>
                  {grade.improvements.map((item, index) => <p key={index}>{item}</p>)}
                  {!grade.passed && <p>Reach 70 points to complete this challenge.</p>}
                </div>
              )}
              {aiError && <p className="form-error">{aiError}</p>}


              <button
                className="challenge-hint-btn"
                onClick={() => setShowHint(!showHint)}
              >
                <Lightbulb size={16} />
                {showHint ? "Hide Hint" : "Show Hint"}
              </button>


              {showHint && (
                <div className="challenge-hint-box">
                  {activeChallenge.hint}
                </div>
              )}


              <button
                className="challenge-solution-btn"
                onClick={() => setShowSolution(!showSolution)}
              >
                {showSolution ? "Hide Solution" : "Reveal Sample Solution"}
              </button>


              {showSolution && (
                <pre className="challenge-solution-box">
                  {activeChallenge.solution}
                </pre>
              )}


              <div className="challenge-modal-actions">

                <button
                  className="secondary-btn"
                  onClick={() => setActiveChallenge(null)}
                >
                  Close
                </button>

                <button
                  className="primary-btn"
                  onClick={handleComplete}
                  disabled={completed.includes(activeChallenge.id) || isEvaluating}
                >
                  <CheckCircle2 size={16} />
                  {isEvaluating ? "Checking answer..." : completed.includes(activeChallenge.id)
                    ? "Already Completed"
                    : "Check with AI"}
                </button>

              </div>

              <p className="challenge-demo-warning">AI checks your answer; scores below 70 can be revised and submitted again.</p>

            </div>

          </div>

        )}


        {/* FOOTER */}

        <div className="challenge-motivation">
          <div>
            <Award size={25} />
          </div>

          <section>
            <h3>Small steps lead to big achievements.</h3>
            <p>
              Stay consistent, practise every day and keep improving.
            </p>
          </section>
        </div>

      </div>

    </DashboardLayout>
  );
}

export default Challenges;
