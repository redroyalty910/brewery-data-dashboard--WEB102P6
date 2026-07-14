import { useMemo, useState } from "react"; // BreweryCharts.jsx handles the recharts, all visual charts and their data are handled and collected in here
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PIE_COLORS = ["#f6c453", "#8f4f1f"]; // colors that are consistent with overall theme

function BreweryCharts({ breweries }) { // recieves the breweries
  const [chartView, setChartView] = useState("both"); // state controls which chart is visible.. both, types, or website... makes the buttons work

  const typeData = useMemo(() => { // creates data for the bar chart
    const counts = {};

    breweries.forEach((brewery) => { // couint how many breweries belong to each type, and turn it into chart data
      const type = brewery.brewery_type || "unknown";
      counts[type] = (counts[type] || 0) + 1;
    });

    return Object.entries(counts).map(([type, count]) => ({
      type: formatType(type),
      count,
    }));
  }, [breweries]);

  const websiteData = useMemo(() => { // creates data for the pie chart
    const withWebsite = breweries.filter((brewery) => brewery.website_url).length; // count breweries with website, without websites
    const withoutWebsite = breweries.length - withWebsite;

    return [
      { name: "Has Website", value: withWebsite },
      { name: "No Website", value: withoutWebsite },
    ];
  }, [breweries]);

  return (
    <section className="charts-section">
      <div className="charts-header">
        <div>
          <h2>Brewery Data (Visualized)</h2>
          <p>
            The charts display which brewery types dominate the dataset and how many breweries have an online presence.
          </p>
        </div>

        <div className="chart-toggle">
          <button
            className={chartView === "both" ? "active" : ""}
            onClick={() => setChartView("both")}
          >
            Both
          </button>
          <button
            className={chartView === "types" ? "active" : ""}
            onClick={() => setChartView("types")}
          >
            Types
          </button>
          <button
            className={chartView === "websites" ? "active" : ""}
            onClick={() => setChartView("websites")}
          >
            Websites
          </button>
        </div>
      </div>

      <div className="charts-grid">
        {(chartView === "both" || chartView === "types") && (
          <article className="chart-card">
            <h3>Breweries by Type</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={typeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="type" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#f6c453" />
              </BarChart>
            </ResponsiveContainer>
          </article>
        )}

        {(chartView === "both" || chartView === "websites") && (
          <article className="chart-card">
            <h3>Website Availability</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={websiteData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {websiteData.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </article>
        )}
      </div>
    </section>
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

export default BreweryCharts;