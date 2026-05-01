import './App.css';
import { useState, useEffect, useMemo } from 'react';
import { CountryCard } from './components/CountryCard/CountryCard';
import { SelectedCountryDialogue } from './components/SelectedCountryDialogue/SelectedCountryDialogue';
import WorldMap from './components/Continents/Continents';

function App() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState("");

  useEffect(() => {
    const query = `query ExampleQuery {
  countries {
    code
    languages {
      name
      native
    }
    emoji
    name
    currency
  }
}`;

    fetch('https://countries.trevorblades.com/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    })
      .then((res) => res.json())
      .then((data) => setCountries(data.data.countries));
    console.log(query);
  }, []);

  function handleChange(e) {
    setFilterQuery(e.target.value);
  }

  const filteredCountries = useMemo(
    () => countries.filter((country) => country.name.toLowerCase().includes(filterQuery.toLowerCase())),
    [countries, filterQuery],
  );

  return (
    <>
      <h1>Countries App</h1>
      <WorldMap setSelectedContinent={setSelectedContinent} />
      <label htmlFor="countryinput">Søg efter et land her!</label>
      <input name="countryinput" type="text" onChange={handleChange} />
      <ul>
        {filteredCountries.map((country) => (
          <CountryCard key={country.code} country={country} setSelectedCountry={() => setSelectedCountry(country)} />
        ))}
      </ul>
      {selectedCountry && (
        <SelectedCountryDialogue selectedCountry={selectedCountry} setSelectedCountry={setSelectedCountry} />
      )}
      <footer>
        <ul>
          <li>
            <p>Lavet af Troels, 2026</p>
          </li>
          <li>
            <a href="https://studio.apollographql.com/public/countries/variant/current/home">Countries API</a>
          </li>
        </ul>
      </footer>
    </>
  );
}

export default App;
