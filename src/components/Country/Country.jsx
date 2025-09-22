import { useState } from "react";
import "./Country.css";

const Country = ({ country, handleVisitedCountries }) => {
  const { name, flags, population } = country;

  const [visited, setVisited] = useState(false);

  const handleVisited = () => {
    setVisited((prev) => !prev);
    handleVisitedCountries(country);
  };

  return (
    <div className={`country ${visited && "visited"}`}>
      <img src={flags.png} alt="flag" />
      <h3>{name.common}</h3>
      <p>Population: {population}</p>
      <button onClick={handleVisited}>
        {visited ? "Visited" : "Not visited"}
      </button>
    </div>
  );
};

export default Country;
