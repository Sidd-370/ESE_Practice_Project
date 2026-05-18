import "../styles/Navbar.css";

function Navbar({ activePage, goToPage }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "register", label: "Registration" },
    { id: "candidates", label: "Candidates" },
    { id: "shortlist", label: "Shortlist" },
    { id: "ai", label: "AI Tools" },
    { id: "saved", label: "Saved" },
  ];

  return (
    <nav className="navbar">
      <button className="brand" onClick={() => goToPage("home")}>
        AI Candidate Shortlisting
      </button>

      <div className="nav-links">
        {links.map((link) => (
          <button
            key={link.id}
            className={activePage === link.id ? "active" : ""}
            onClick={() => goToPage(link.id)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
