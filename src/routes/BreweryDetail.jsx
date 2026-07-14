import { Link, useParams } from "react-router-dom"; //BreweryDetail.jsx appears after clicking a brewery...
// Link let's you go back. UseParams lets you read the ID from the URL

function BreweryDetail({ breweries }) {
  const { id } = useParams(); // if the URL is /brewery/abc123 ... then the id = abc123 and ...

  const brewery = breweries.find((brewery) => brewery.id === id); // finds the matching brewery based on that ID seen in the URL

  if (!brewery) { // this if statement handles the rare scenario of which nothing matches between the ID and the URL
    return (
      <section className="detail-card">
        <h1>Brewery has not been found</h1>
        <p>This brewery may not exist in the current dataset.</p>
        <Link to="/" className="back-link">
          Back to Dashboard
        </Link>
      </section>
    );
  }

  const fullAddress = [ // this builds the full address, all address pieces are placed in an array, missing pieces are removed, and joined with commas
    brewery.address_1,
    brewery.address_2,
    brewery.address_3,
    brewery.city,
    brewery.state_province,
    brewery.postal_code,
    brewery.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="detail-card">
      <Link to="/" className="back-link">
        Go Back to the Dashboard
      </Link>

      <p className="eyebrow">☆ Brewery Detail View ☆</p>

      <h1>{brewery.name}</h1>

      <p className="detail-subtitle">
        {formatType(brewery.brewery_type)} brewery is located in{" "}
        {brewery.city || "an unknown city"}.
      </p>

      <div className="detail-grid">
        <DetailItem label="Brewery Type" value={formatType(brewery.brewery_type)} />
        <DetailItem label="City" value={brewery.city || "Unknown"} />
        <DetailItem label="State" value={brewery.state_province || "Unknown"} />
        <DetailItem label="Country" value={brewery.country || "Unknown"} />
        <DetailItem label="Postal Code" value={brewery.postal_code || "N/A"} />
        <DetailItem label="Phone" value={formatPhone(brewery.phone)} />
        <DetailItem label="Latitude" value={brewery.latitude || "N/A"} />
        <DetailItem label="Longitude" value={brewery.longitude || "N/A"} />
      </div>

      <div className="detail-section">
        <h2>Full Address</h2>
        <p>{fullAddress || "No full address listed."}</p>
      </div>

      <div className="detail-section">
        <h2>Online Presence</h2>
        {brewery.website_url ? (
          <a href={brewery.website_url} target="_blank" rel="noreferrer">
            Visit {brewery.name}'s website
          </a>
        ) : (
          <p>This brewery does not have a website listed in the dataset.</p>
        )}
      </div>
    </section>
  );
}

function DetailItem({ label, value }) {
  return (
    <article className="detail-item">
      <p>{label}</p>
      <h3>{value}</h3>
    </article>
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

function formatPhone(phone) {
  if (!phone) {
    return "N/A";
  }

  if (phone.length !== 10) {
    return phone;
  }

  return `(${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}`;
}

export default BreweryDetail;