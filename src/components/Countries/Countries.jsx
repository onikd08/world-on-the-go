import React, { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countryPromise }) => {
  const countries = use(countryPromise);

  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    if (visitedCountries.find((c) => c.name.common === country.name.common)) {
      setVisitedCountries((prevCountries) =>
        prevCountries.filter((c) => c.name.common != country.name.common)
      );
    } else {
      setVisitedCountries((prev) => [...prev, country]);
    }
  };

  return (
    <>
      <h3>Visited countries: {visitedCountries.length}</h3>
      <div className="countries">
        {countries.map((country) => (
          <Country
            country={country}
            key={country.name.common}
            handleVisitedCountries={handleVisitedCountries}
          ></Country>
        ))}
      </div>
    </>
  );
};

export default Countries;
