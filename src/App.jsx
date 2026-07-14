import { useEffect, useState } from "react"; // the main controller of the project, fetches API data and decides which page to show
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Dashboard from "./routes/Dashboard";
import BreweryDetail from "./routes/BreweryDetail";

const API_URL =
  "https://api.openbrewerydb.org/v1/breweries?by_state=new_york&per_page=50";

function App() {
  const [breweries, setBreweries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBreweries = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("I could not fetch brewery data.");
        }

        const data = await response.json();
        setBreweries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBreweries();
  }, []);

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        {loading && <p className="status-message">Loading brewery data...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && (
          <Routes>
            <Route path="/" element={<Dashboard breweries={breweries} />} />
            <Route
              path="/brewery/:id"
              element={<BreweryDetail breweries={breweries} />}
            />
          </Routes>
        )}
      </main>
    </div>
  );
}

export default App;