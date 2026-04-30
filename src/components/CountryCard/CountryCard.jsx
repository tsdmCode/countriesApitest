import style from "./countrycard.module.scss";
import 'flag-icons/css/flag-icons.min.css';

export function CountryCard({ country, setSelectedCountry }) {
  return (
    <li className={style.countryCard}>
      <button onClick={() => setSelectedCountry(country)}>
        <span className={`fi fi-${country.code.toLowerCase()}`}></span>
        {country.name}
      </button>
    </li>
  );
}
