import { Link } from "react-router-dom"; // visual sidebar on the left of the UI

function Sidebar() {
  return (
    <aside className="sidebar">
      <div>
        <p className="sidebar-eyebrow">Project 6</p>
        <h2>☆ Tim's Brewery Board ☆</h2>
        <p>
          A project-based dashboard for exploring breweries across New York.
        </p>
      </div>

      <nav className="sidebar-nav">
        <Link to="/">Dashboard</Link>
        <a href="https://www.openbrewerydb.org/" target="_blank" rel="noreferrer">
          API Source
        </a>
      </nav>
    </aside>
  );
}

export default Sidebar;