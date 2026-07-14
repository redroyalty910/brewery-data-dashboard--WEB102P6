function StatCard({ title, value }) { // creates ONE stat card, instead of writing the HTML four times, can just use this component to clean code
  return (
    <article className="stat-card">
      <p>{title}</p>
      <h2>{value}</h2>
    </article>
  );
}

export default StatCard;

/*
instead of writing

<article className="stat-card">
  <p>Breweries Found</p>
  <h2>50</h2>
</article>

you can just reference this component like

<StatCard title="Breweries Found" value={totalBreweries} />
*/