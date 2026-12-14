
import { useState } from "react";

import {
  Search,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Code2,
  Filter,
  Sparkles,
  CheckCircle2
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import { callAI } from "../lib/aiApi";

const questions = [
  {
    id: 1,
    category: "Python",
    difficulty: "Beginner",
    question: "What is Python?",
    answer: "Python is a high-level, interpreted, general-purpose programming language. It is known for its simple syntax, readability and extensive libraries."
  },
  {
    id: 2,
    category: "Python",
    difficulty: "Intermediate",
    question: "What is the difference between a list and a tuple?",
    answer: "A list is mutable, meaning its elements can be changed after creation. A tuple is immutable, meaning its elements cannot be changed after creation. Lists use square brackets, while tuples use parentheses."
  },
  {
    id: 3,
    category: "Java",
    difficulty: "Beginner",
    question: "What is Java?",
    answer: "Java is a high-level, object-oriented programming language. It is platform-independent because Java code runs on the Java Virtual Machine (JVM)."
  },
  {
    id: 4,
    category: "Java",
    difficulty: "Intermediate",
    question: "What is inheritance in Java?",
    answer: "Inheritance is an object-oriented programming feature in which one class acquires the properties and methods of another class. It promotes code reuse and supports hierarchical relationships."
  },
  {
    id: 5,
    category: "JavaScript",
    difficulty: "Beginner",
    question: "What is JavaScript?",
    answer: "JavaScript is a programming language mainly used to make web pages interactive. It can run in web browsers and on servers using environments such as Node.js."
  },
  {
    id: 6,
    category: "JavaScript",
    difficulty: "Intermediate",
    question: "What is the difference between let, const and var?",
    answer: "var is function-scoped and can be redeclared. let is block-scoped and can be reassigned but not redeclared in the same scope. const is block-scoped and cannot be reassigned after initialization."
  },
  {
    id: 7,
    category: "React",
    difficulty: "Beginner",
    question: "What is React?",
    answer: "React is a JavaScript library used to build user interfaces. It uses reusable components and a declarative approach to update the interface."
  },
  {
    id: 8,
    category: "React",
    difficulty: "Intermediate",
    question: "What is the difference between props and state?",
    answer: "Props are read-only values passed from a parent component to a child component. State is data managed within a component and can change over time, causing the component to re-render."
  },
  {
    id: 9,
    category: "SQL",
    difficulty: "Beginner",
    question: "What is SQL?",
    answer: "SQL stands for Structured Query Language. It is used to create, retrieve, update and manage data in relational database systems."
  },
  {
    id: 10,
    category: "SQL",
    difficulty: "Intermediate",
    question: "What is the difference between WHERE and HAVING?",
    answer: "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY has been applied, and is commonly used with aggregate functions."
  },
  {
    id: 11,
    category: "DBMS",
    difficulty: "Beginner",
    question: "What is a DBMS?",
    answer: "A Database Management System is software that allows users to create, store, retrieve, update and manage data in a database."
  },
  {
    id: 12,
    category: "DBMS",
    difficulty: "Intermediate",
    question: "What is database normalization?",
    answer: "Normalization is the process of organising database tables to reduce data redundancy and improve data integrity. Common normal forms include 1NF, 2NF and 3NF."
  },
  {
    id: 13,
    category: "HTML",
    difficulty: "Beginner",
    question: "What is HTML?",
    answer: "HTML stands for HyperText Markup Language. It defines the structure and content of web pages using elements and tags."
  },
  {
    id: 14,
    category: "HTML",
    difficulty: "Intermediate",
    question: "What are semantic HTML elements?",
    answer: "Semantic elements clearly describe their meaning to browsers and developers. Examples include header, nav, main, article, section and footer."
  },
  {
    id: 15,
    category: "CSS",
    difficulty: "Beginner",
    question: "What is CSS?",
    answer: "CSS stands for Cascading Style Sheets. It is used to control the presentation, layout, colours, fonts and appearance of HTML documents."
  },
  {
    id: 16,
    category: "CSS",
    difficulty: "Intermediate",
    question: "What is the difference between Flexbox and Grid?",
    answer: "Flexbox is primarily designed for one-dimensional layouts, arranging items in a row or column. CSS Grid is designed for two-dimensional layouts, handling rows and columns together."
  },
  {
    id: 17,
    category: "Python",
    difficulty: "Advanced",
    question: "What are decorators in Python?",
    answer: "Decorators are functions that modify or extend the behaviour of other functions or methods without changing their original source code. They commonly use the @decorator syntax."
  },
  {
    id: 18,
    category: "Java",
    difficulty: "Advanced",
    question: "What is the difference between an abstract class and an interface?",
    answer: "An abstract class can contain instance fields, constructors and both abstract and concrete methods. An interface defines a contract that classes implement. Modern Java interfaces can also contain default and static methods."
  },
  {
    id: 19,
    category: "JavaScript",
    difficulty: "Advanced",
    question: "What is a JavaScript closure?",
    answer: "A closure is a function together with its lexical environment. It allows a function to access variables from its outer scope even after that outer function has finished executing."
  },
  {
    id: 20,
    category: "React",
    difficulty: "Advanced",
    question: "What is the Virtual DOM in React?",
    answer: "The Virtual DOM is an in-memory representation of the UI. React compares updates to this representation and applies the necessary changes to the real DOM."
  }
];

const categories = [
  "All",
  "Python",
  "Java",
  "JavaScript",
  "React",
  "SQL",
  "DBMS",
  "HTML",
  "CSS"
];

const difficulties = [
  "All Levels",
  "Beginner",
  "Intermediate",
  "Advanced"
];

function QuestionBank() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All Levels");
  const [openQuestion, setOpenQuestion] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [aiQuestions, setAIQuestions] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState("");

  const allQuestions = [...questions, ...aiQuestions];
  const filteredQuestions = allQuestions.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    const matchesDifficulty =
      difficulty === "All Levels" || item.difficulty === difficulty;

    const matchesBookmark =
      !showBookmarks || bookmarks.includes(item.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesDifficulty &&
      matchesBookmark
    );
  });

  const toggleBookmark = (id) => {
    setBookmarks((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const generateQuestions = async () => {
    setIsGenerating(true);
    setAiError("");
    try {
      const result = await callAI("questions/generate", {
        category: category === "All" ? "JavaScript" : category,
        difficulty: difficulty === "All Levels" ? "Beginner" : difficulty,
        count: 5
      });
      setAIQuestions((previous) => [
        ...previous,
        ...result.questions.map((item, index) => ({
          ...item,
          id: `ai-${Date.now()}-${index}`
        }))
      ]);
    } catch (err) {
      setAiError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const getDifficultyClass = (level) => {
    return level.toLowerCase();
  };

  return (
    <DashboardLayout>
      <div className="question-bank-page">

        {/* PAGE HEADING */}

        <div className="question-bank-heading">
          <div>
            <p className="module-eyebrow">LEARN AND PREPARE</p>
            <h1>Technical Question Bank</h1>
            <p>
              Explore interview questions and strengthen your
              technical knowledge.
            </p>
          </div>

          <div className="question-bank-icon">
            <BookOpen size={29} />
          </div>
        </div>


        {/* SUMMARY CARDS */}

        <div className="question-bank-stats">

          <div className="question-stat-card">
            <div className="question-stat-icon purple">
              <BookOpen size={20} />
            </div>
            <h2>{allQuestions.length}</h2>
            <p>Total Questions</p>
          </div>

          <div className="question-stat-card">
            <div className="question-stat-icon blue">
              <Code2 size={20} />
            </div>
            <h2>{categories.length - 1}</h2>
            <p>Technical Subjects</p>
          </div>

          <div className="question-stat-card">
            <div className="question-stat-icon green">
              <Bookmark size={20} />
            </div>
            <h2>{bookmarks.length}</h2>
            <p>Saved Questions</p>
          </div>

        </div>


        {/* SEARCH */}

        <div className="question-search-section">

          <div className="question-search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search questions or topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className={showBookmarks ? "bookmark-filter active" : "bookmark-filter"}
            onClick={() => setShowBookmarks(!showBookmarks)}
          >
            <Bookmark size={17} />
            Saved Questions
          </button>

        </div>


        {/* FILTERS */}

        <div className="question-filter-section">

          <div className="filter-heading">
            <Filter size={16} />
            <span>Categories</span>
          </div>

          <div className="category-filter-list">
            {categories.map((item) => (
              <button
                key={item}
                className={
                  category === item
                    ? "category-filter active"
                    : "category-filter"
                }
                onClick={() => {
                  setCategory(item);
                  setShowBookmarks(false);
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="difficulty-filter">
            <label>Difficulty:</label>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              {difficulties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

        </div>


        {/* QUESTION LIST */}

        <div className="question-list-heading">
          <div>
            <h2>
              {showBookmarks ? "Saved Questions" : "Explore Questions"}
            </h2>
            <p>
              {filteredQuestions.length} questions found
            </p>
          </div>

          <button className="primary-btn" onClick={generateQuestions} disabled={isGenerating}>
            <Sparkles size={15} /> {isGenerating ? "Generating..." : "Generate with AI"}
          </button>
        </div>


        {aiError && <p className="form-error">{aiError}</p>}

        <div className="question-list">

          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item, index) => {

              const isOpen = openQuestion === item.id;
              const isSaved = bookmarks.includes(item.id);

              return (
                <div className="question-item" key={item.id}>

                  <div
                    className="question-item-main"
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : item.id)
                    }
                  >

                    <div className="question-item-number">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="question-item-content">

                      <div className="question-item-tags">
                        <span className="question-subject-tag">
                          {item.category}
                        </span>

                        <span className={`difficulty-tag ${getDifficultyClass(item.difficulty)}`}>
                          {item.difficulty}
                        </span>
                      </div>

                      <h3>{item.question}</h3>

                    </div>

                    <button
                      className={isSaved ? "question-bookmark saved" : "question-bookmark"}
                      title="Bookmark question"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(item.id);
                      }}
                    >
                      <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
                    </button>

                    <button className="question-expand-btn">
                      {isOpen
                        ? <ChevronUp size={19} />
                        : <ChevronDown size={19} />
                      }
                    </button>

                  </div>


                  {isOpen && (
                    <div className="question-answer">

                      <div className="answer-heading">
                        <CheckCircle2 size={17} />
                        Suggested Answer
                      </div>

                      <p>{item.answer}</p>

                      <button
                        className="answer-save-btn"
                        onClick={() => toggleBookmark(item.id)}
                      >
                        <Bookmark
                          size={15}
                          fill={isSaved ? "currentColor" : "none"}
                        />
                        {isSaved ? "Remove Bookmark" : "Save Question"}
                      </button>

                    </div>
                  )}

                </div>
              );
            })
          ) : (
            <div className="no-questions">
              <Search size={35} />
              <h3>No questions found</h3>
              <p>Try changing your search or filters.</p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setDifficulty("All Levels");
                  setShowBookmarks(false);
                }}
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>

      </div>
    </DashboardLayout>
  );
}

export default QuestionBank;
