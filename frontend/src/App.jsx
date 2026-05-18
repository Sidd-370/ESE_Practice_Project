import { useEffect, useMemo, useState } from "react";

import API from "./api/api";

import Navbar from "./components/Navbar";
import CandidateForm from "./components/CandidateForm";
import CandidateList from "./components/CandidateList";
import JobForm from "./components/JobForm";
import SearchFilter from "./components/SearchFilter";
import AIShortlist from "./components/AIShortlist";
import InterviewQuestions from "./components/InterviewQuestions";
import SavedCandidates from "./components/SavedCandidates";
import MatchChart from "./components/MatchChart";
import Loader from "./components/Loader";
import ProjectChatbot from "./components/ProjectChatbot";

import "./App.css";

function App() {
  const [candidates, setCandidates] = useState([]);
  const [savedCandidates, setSavedCandidates] = useState([]);
  const [shortlistedCandidates, setShortlistedCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activePage, setActivePage] = useState("home");

  const [search, setSearch] = useState("");
  const [filterSkill, setFilterSkill] = useState("");

  const fetchCandidates = async () => {
    try {
      setLoading(true);

      const res = await API.get("/candidates");

      setCandidates(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadInitialData = async () => {
      try {
        setLoading(true);

        const [candidatesRes, savedCandidatesRes] = await Promise.all([
          API.get("/candidates"),
          API.get("/saved-candidates"),
        ]);

        if (isMounted) {
          setCandidates(candidatesRes.data);
          setSavedCandidates(savedCandidatesRes.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const updatePageFromHash = () => {
      const page = window.location.hash.replace("#", "") || "home";
      setActivePage(page);
    };

    updatePageFromHash();
    window.addEventListener("hashchange", updatePageFromHash);

    return () => window.removeEventListener("hashchange", updatePageFromHash);
  }, []);

  const goToPage = (page) => {
    window.location.hash = page;
    setActivePage(page);
  };

  const filteredCandidates = candidates.filter((candidate) => {
    return (
      candidate.name.toLowerCase().includes(search.toLowerCase()) &&
      candidate.skills.join(" ").toLowerCase().includes(filterSkill.toLowerCase())
    );
  });

  const savedIds = useMemo(
    () => new Set(savedCandidates.map((candidate) => candidate._id)),
    [savedCandidates]
  );

  const saveCandidate = (candidate) => {
    if (!savedIds.has(candidate._id)) {
      API.post("/saved-candidates", {
        candidateId: candidate._id,
      })
        .then((res) => {
          setSavedCandidates([res.data, ...savedCandidates]);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };

  const deleteSavedCandidate = async (candidateId) => {
    try {
      await API.delete(`/saved-candidates/${candidateId}`);

      setSavedCandidates(
        savedCandidates.filter((candidate) => candidate._id !== candidateId)
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar activePage={activePage} goToPage={goToPage} />

      {activePage === "home" && (
        <main className="home-page">
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">AI Candidate Shortlisting</p>
              <h1>Find the best-fit candidates faster</h1>
              <p>
                Register candidate profiles, compare them with job requirements,
                generate match scores, and use OpenRouter AI for smarter ranking.
              </p>
              <div className="hero-actions">
                <button onClick={() => goToPage("register")}>
                  Register Candidate
                </button>
                <button className="secondary-button" onClick={() => goToPage("shortlist")}>
                  Start Shortlisting
                </button>
              </div>
            </div>
          </section>

          <section className="home-features">
            <article>
              <h2>Candidate Management</h2>
              <p>Add name, email, skills, experience, and project bio.</p>
            </article>
            <article>
              <h2>Skill Matching</h2>
              <p>Rank candidates by skill overlap and experience criteria.</p>
            </article>
            <article>
              <h2>AI Recommendation</h2>
              <p>Ask OpenRouter AI to explain which candidates fit best.</p>
            </article>
          </section>
        </main>
      )}

      {activePage === "register" && (
        <div className="container">
          <div className="page-heading">
            <h1>Candidate Registration</h1>
            <p>Add candidate details into MongoDB.</p>
          </div>
          <CandidateForm fetchCandidates={fetchCandidates} />
        </div>
      )}

      {activePage === "candidates" && (
        <div className="container">
          <div className="page-heading">
            <h1>All Candidates</h1>
            <p>Search and filter registered candidate profiles.</p>
          </div>
        <SearchFilter
          search={search}
          setSearch={setSearch}
          filterSkill={filterSkill}
          setFilterSkill={setFilterSkill}
        />

        {loading ? (
          <Loader />
        ) : (
          <CandidateList
            candidates={filteredCandidates}
            savedCandidates={savedCandidates}
            onSaveCandidate={saveCandidate}
          />
        )}
        </div>
      )}

      {activePage === "shortlist" && (
        <div className="container">
          <div className="page-heading">
            <h1>Job Matching</h1>
            <p>Enter job requirements and get ranked shortlist results.</p>
          </div>
          <div className="grid">
            <JobForm setShortlistedCandidates={setShortlistedCandidates} />
            <MatchChart candidates={shortlistedCandidates} />
          </div>
          <CandidateList
            title="Shortlisted Candidates"
            candidates={shortlistedCandidates}
            savedCandidates={savedCandidates}
            onSaveCandidate={saveCandidate}
          />
        </div>
      )}

      {activePage === "ai" && (
        <div className="container">
          <div className="page-heading">
            <h1>AI Tools</h1>
            <p>Generate AI shortlist explanations and interview questions.</p>
          </div>
        <AIShortlist />
        <InterviewQuestions />
        </div>
      )}

      {activePage === "saved" && (
        <div className="container">
          <div className="page-heading">
            <h1>Saved Candidates</h1>
            <p>Review candidates you selected during shortlisting.</p>
          </div>
        <SavedCandidates
          savedCandidates={savedCandidates}
          onDeleteCandidate={deleteSavedCandidate}
        />
        </div>
      )}

      <ProjectChatbot />
    </>
  );
}

export default App;
