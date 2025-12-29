import "../styles/feature.css";

const data = [
  { title: "Data Visualization", text: "3D spatial analytics platform" },
  { title: "Reports & Automation", text: "Automated reporting tools" },
  { title: "Route Planner", text: "Optimized logistics planning" },
];

const Features = () => {
  return (
    <section className="features">
      {data.map((item, i) => (
        <div className="card" key={i}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </section>
  );
};

export default Features;
