import './App.css';
import { useState, useEffect } from 'react';
import { CountryCard } from './components/CountryCard/CountryCard';
import { SelectedCountryDialogue } from './components/SelectedCountryDialogue/SelectedCountryDialogue';
function App() {
   const [countries, setCountries] = useState([]);
   const [selectedCountry, setSelectedCountry] = useState(null);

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

    fetch("https://countries.trevorblades.com/", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({query})
    }).then(res => res.json()).then(data => setCountries(data.data.countries))
    console.log(query);
  }, []);

  return (
    <>
      <h1>hey</h1>
      <ul>
      {countries.map(country => (
        <CountryCard key={country.code} country={country} setSelectedCountry={() => setSelectedCountry(country)} />
      ))}
    </ul>
     {selectedCountry && <SelectedCountryDialogue selectedCountry={selectedCountry} setSelectedCountry={setSelectedCountry} />}
    </>
  );
}

export default App;
