import React, { use } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countryPromise }) => {
  const countries = use(countryPromise);
  return (
    <div className="countries">
      {countries.map((country) => (
        <Country country={country} key={country.name.common}></Country>
      ))}
    </div>
  );
};

export default Countries;
