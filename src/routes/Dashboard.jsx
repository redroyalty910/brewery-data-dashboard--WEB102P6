import { useMemo, useState } from "react"; // the main homepage Dashboard.jsx handles just about everything
import { Link } from "react-router-dom"; // header, summary stats, charts, search, filters, sorting, brewery list, links, and footers!
import BreweryCharts from "../components/BreweryCharts"; // Dashboard.jsx does not fetch its own data, it gets the data as a prop
import StatCard from "../components/StatCard";

function Dashboard({ breweries }) {
  const [searchInput, setSearchInput] = useState(""); // has various states for dashboard controls, controlling the interactive parts of the visual page
  const [selectedType, setSelectedType] = useState("all");
  const [websiteOnly, setWebsiteOnly] = useState(false);
  const [maxResults, setMaxResults] = useState(50);
  const [sortBy, setSortBy] = useState("name");

  const breweryTypes = useMemo(() => { // function makes the drop-down options
    const types = breweries
      .map((brewery) => brewery.brewery_type)
      .filter(Boolean);

    return ["all", ...new Set(types)];
  }, [breweries]); // look through all breweries, grab their type, remove empty values + duplicates, add "all" at the beginning

  const filteredBreweries = useMemo(() => { // this creates the final list that appears on the page
    let results = breweries.filter((brewery) => {
      const searchText = searchInput.toLowerCase();

      const matchesSearch = // when you type, the search checks brewery name, city, and brewery type
        brewery.name?.toLowerCase().includes(searchText) ||
        brewery.city?.toLowerCase().includes(searchText) ||
        brewery.brewery_type?.toLowerCase().includes(searchText);

      const matchesType = // then it checks the type filter
        selectedType === "all" || brewery.brewery_type === selectedType; // if dropdown is "all" allow everything, otherwise, only allow matching types

      const matchesWebsite = !websiteOnly || brewery.website_url; // if checkbox is off, allow everything. if on, only allow breweries with a website

      return matchesSearch && matchesType && matchesWebsite;
    });

    results = [...results].sort((a, b) => { // this sorts by name, city, and type
      if (sortBy === "city") {
        return (a.city || "").localeCompare(b.city || "");
      }

      if (sortBy === "type") {
        return (a.brewery_type || "").localeCompare(b.brewery_type || "");
      }

      return (a.name || "").localeCompare(b.name || "");
    });

    return results.slice(0, maxResults); // then limits the amount shown, slider controls how many breweries appear
  }, [breweries, searchInput, selectedType, websiteOnly, maxResults, sortBy]);

  const totalBreweries = breweries.length; // counts all breweries

  const uniqueCities = new Set(breweries.map((brewery) => brewery.city)).size; // counts unique cities

  const breweriesWithWebsites = breweries.filter( // count the breweries that have websites
    (brewery) => brewery.website_url
  ).length;

  const mostCommonType = useMemo(() => { // counts which type appears most often
    const typeCounts = {};

    breweries.forEach((brewery) => {
      const type = brewery.brewery_type || "unknown";
      typeCounts[type] = (typeCounts[type] || 0) + 1;
    });

    const topType = Object.entries(typeCounts).sort((a, b) => b[1] - a[1])[0];

    return topType ? formatType(topType[0]) : "N/A";
  }, [breweries]);

  return (
    <>
      <header className="hero">
        <p className="eyebrow">Project 6 Data Dashboard</p>
        <h1>☆ Tim's NY Brewery Board ☆</h1>
        <p className="subtitle">
          A look through various kinds of breweries all across New York!
        </p>
      </header>

      <section className="stats-grid">
        <StatCard title="Breweries Found" value={totalBreweries} />
        <StatCard title="Cities Invaded" value={uniqueCities} />
        <StatCard title="Online Breweries" value={breweriesWithWebsites} />
        <StatCard title="Dominant Type" value={mostCommonType} />
      </section>

      <BreweryCharts breweries={breweries} />

      <section className="controls-card">
        <div className="control-group">
          <label htmlFor="search">Search the archives!</label>
          <input
            id="search"
            type="text"
            placeholder="Search by brewery, city, or whatever beer type."
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
          />
        </div>

        <div className="control-group">
          <label htmlFor="type-filter">Choose your brewery!</label>
          <select
            id="type-filter"
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value)}
          >
            {breweryTypes.map((type) => (
              <option key={type} value={type}>
                {type === "all" ? "All Types" : formatType(type)}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="sort">Organize!</label>
          <select
            id="sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="name">Name</option>
            <option value="city">City</option>
            <option value="type">Type</option>
          </select>
        </div>

        <div className="control-group checkbox-control">
          <label>
            <input
              type="checkbox"
              checked={websiteOnly}
              onChange={(event) => setWebsiteOnly(event.target.checked)}
            />
            Only show breweries with a digital footprint!
          </label>
        </div>

        <div className="control-group slider-control">
          <label htmlFor="max-results">Max results shown: {maxResults}</label>
          <input
            id="max-results"
            type="range"
            min="10"
            max="50"
            value={maxResults}
            onChange={(event) => setMaxResults(Number(event.target.value))}
          />
        </div>
      </section>

      <section className="dashboard-list">
        <div className="list-header">
          <h2>Brewery Scroll</h2>
          <p>{filteredBreweries.length} result(s)</p>
        </div>

        <div className="table">
          <div className="table-row table-heading">
            <p>Name</p>
            <p>Type</p>
            <p>City</p>
            <p>Address</p>
            <p>Website</p>
          </div>

          {filteredBreweries.map((brewery) => (
            <div className="table-row" key={brewery.id}>
              <Link to={`/brewery/${brewery.id}`} className="brewery-name">
                {brewery.name}
              </Link>

              <p>
                <span className="type-pill">
                  {formatType(brewery.brewery_type)}
                </span>
              </p>

              <p>{brewery.city || "Unknown"}</p>
              <p>{brewery.address_1 || "No address listed"}</p>

              <p>
                {brewery.website_url ? (
                  <a
                    href={brewery.website_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit
                  </a>
                ) : (
                  "N/A"
                )}
              </p>
            </div>
          ))}
        </div>

        {filteredBreweries.length === 0 && (
          <p className="status-message">
            No breweries survived your current filters.
          </p>
        )}
      </section>

      <footer className="footer-note">
        Built by Tim Mills and further powered by public New York brewery data.
      </footer>
    </>
  );
}

function formatType(type) {
  if (!type) {
    return "Unknown";
  }

  return type
    .split("_")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

export default Dashboard;