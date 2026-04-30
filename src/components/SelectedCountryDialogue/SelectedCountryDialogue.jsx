import style from "./selectedcountrydialogue.module.scss";

export function SelectedCountryDialogue({selectedCountry, setSelectedCountry }) {
  console.log(selectedCountry)
  return (
    <div className={style.selectedCountry}>
      <h1>{selectedCountry.name}</h1>
      <p>{selectedCountry.currency}</p>
      <ul>
        {selectedCountry.languages.map((language) => <li>{language.native}</li>)}
      </ul>
      <button onClick={() => setSelectedCountry(null)}>Luk!</button>
    </div>
  );
}
