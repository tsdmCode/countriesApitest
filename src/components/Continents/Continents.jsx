import { geoPath, geoMercator } from "d3-geo";
import { useState, useEffect } from "react";
export default function WorldMap({ setSelectedContinent }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/ne_110m_admin_0_countries.json")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <div>Loading...</div>;

  // ✅ Create projection AFTER data exists
  const projection = geoMercator().fitSize([1000, 500], data);
  const pathGenerator = geoPath(projection);
console.log(data.features.length);
console.log(projection.scale(), projection.translate());
  // group by continent
  const continents = {};
  data.features.forEach(f => {
    const c = f.properties.CONTINENT;
    if (!continents[c]) continents[c] = [];
    continents[c].push(f);
  });

  return (
    <svg viewBox="0 0 1000 500" style={{ width: "100%" }}>
      {Object.entries(continents).map(([name, features]) => (
        <g
          key={name}
          onClick={() => setSelectedContinent(name)}
          style={{ cursor: "pointer" }}
        >
          {features.map((f, i) => (
            <path
              key={i}
              d={pathGenerator(f)}
              fill="#ccc"
              stroke="#333"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}