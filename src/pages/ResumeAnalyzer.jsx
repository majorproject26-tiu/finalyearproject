
import { useState } from "react";
import {
  UploadCloud,
  FileText,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Target,
  Sparkles,
  TrendingUp,
  ScanSearch
} from "lucide-react";

import DashboardLayout from "../layouts/DashboardLayout";
import { callAI } from "../lib/aiApi";
import { getCurrentUser } from "../lib/currentUser";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [analyzed, setAnalyzed] = useState(false);
  const [results, setResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (e) => {
    const selectedFile = e.target.files[0];

    setError("");
    setAnalyzed(false);
    setResults(null);

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      setError("Please upload a PDF file only.");
      e.target.value = "";
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const removeFile = () => {
    setFile(null);
    setAnalyzed(false);
    setError("");
  };

  const analyzeResume = async () => {
    if (!file) {
      setError("Please upload your resume first.");
      return;
    }

    setIsAnalyzing(true);
    setError("");
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = "";
      for (let offset = 0; offset < bytes.length; offset += 0x8000) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
      }
      const fileData = `data:application/pdf;base64,${btoa(binary)}`;
      const result = await callAI("resumes/analyze", {
        fileName: file.name,
        fileData,
        role: getCurrentUser()?.jobRole || ""
      });
      setResults(result);
      setAnalyzed(true);
    } catch (err) {
      setError(err.message || "Could not analyze this resume.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="resume-analyzer-page">

        {/* HEADING */}

        <div className="analyzer-heading">
          <div>
            <p className="module-eyebrow">SMART RESUME REVIEW</p>
            <h1>Resume Analyzer</h1>
            <p>
              Upload your resume and discover how to improve
              your professional profile.
            </p>
          </div>

          <div className="analyzer-heading-icon">
            <ScanSearch size={29} />
          </div>
        </div>


        {/* UPLOAD SECTION */}

        <div className="analyzer-upload-card">

          <div className="upload-card-heading">
            <div>
              <h2>Upload your resume</h2>
              <p>Upload a PDF document to begin your analysis.</p>
            </div>

            <FileText size={24} />
          </div>

          {!file ? (
            <label className="resume-upload-area">

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFile}
                hidden
              />

              <div className="upload-icon">
                <UploadCloud size={32} />
              </div>

              <h3>Drop your resume here</h3>

              <p>
                or <span>browse files</span> from your device
              </p>

              <small>PDF format · Maximum 5 MB</small>

            </label>
          ) : (
            <div className="uploaded-file-card">

              <div className="uploaded-file-icon">
                <FileText size={25} />
              </div>

              <div className="uploaded-file-info">
                <h4>{file.name}</h4>
                <p>{(file.size / 1024).toFixed(1)} KB · PDF Document</p>
              </div>

              <button
                className="remove-file-btn"
                onClick={removeFile}
                title="Remove file"
              >
                <Trash2 size={18} />
              </button>

            </div>
          )}

          {error && (
            <p className="upload-error">
              <AlertTriangle size={15} />
              {error}
            </p>
          )}

          <button
            className="analyze-resume-btn"
            onClick={analyzeResume}
            disabled={!file || isAnalyzing}
          >
            <Sparkles size={17} />
            {isAnalyzing ? "Analyzing with AI..." : "Analyze Resume"}
          </button>

          <p className="upload-privacy">
            Your PDF is sent to the PrepAI backend and OpenAI for analysis. Avoid uploading a resume you do not want processed by the AI service.
          </p>

        </div>


        {/* ANALYSIS RESULTS */}

        {analyzed && (
          <div className="analysis-results">

            <div className="analysis-results-heading">
              <div>
                <p className="module-eyebrow">ANALYSIS REPORT</p>
                <h2>Your Resume Overview</h2>
                <p>{results?.summary}</p>
              </div>

              <span className="demo-result-label">AI REVIEW</span>
            </div>


            {/* SCORE CARDS */}

            <div className="analysis-stats-grid">

              <div className="analysis-stat-card">
                <div className="analysis-stat-icon purple">
                  <Target size={21} />
                </div>

                <h2>{results?.score ?? "—"}<span>/100</span></h2>
                <p>Resume Review Score</p>
                <small>AI guidance, not a hiring prediction</small>
              </div>

              <div className="analysis-stat-card">
                <div className="analysis-stat-icon green">
                  <CheckCircle2 size={21} />
                </div>

                <h2>{results?.skills?.length || 0}</h2>
                <p>Identified Skills</p>
                <small>Extracted from your PDF</small>
              </div>

              <div className="analysis-stat-card">
                <div className="analysis-stat-icon blue">
                  <TrendingUp size={21} />
                </div>

                <h2>{results?.improvements?.length || 0}</h2>
                <p>Improvement Areas</p>
                <small>Suggested by AI</small>
              </div>

            </div>


            {/* SKILLS AND SUGGESTIONS */}

            <div className="analysis-details-grid">

              <div className="analysis-panel">
                <h3>
                  <CheckCircle2 size={18} />
                  Recommended Skills
                </h3>

                <p className="analysis-panel-description">
                  Skills identified in your uploaded resume.
                </p>

                <div className="skill-tags">
                  {(results?.skills || []).map((skill, index) => (
                    <span key={`${skill}-${index}`}>{skill}</span>
                  ))}
                  {!results?.skills?.length && <span>No skills were identified.</span>}
                </div>
              </div>


              <div className="analysis-panel">
                <h3>
                  <AlertTriangle size={18} />
                  Areas to Improve
                </h3>

                <div className="suggestion-list">
                  {(results?.improvements || []).map((suggestion, index) => (
                    <div className="suggestion-item" key={index}>
                      <span>{index + 1}</span>
                      <p>{suggestion}</p>
                    </div>
                  ))}
                  {!results?.improvements?.length && <p>No improvement suggestions returned.</p>}
                </div>
              </div>

            </div>


            {/* RECOMMENDATION */}

            <div className="analysis-recommendation">
              <Sparkles size={22} />

              <div>
                <h3>Improve your resume</h3>
                <p>
                  Use the Resume Builder to organise your experience,
                  projects, education and skills into a professional format.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

export default ResumeAnalyzer;
