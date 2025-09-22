import React, { use } from "react";

const Countries = ({ countryPromise }) => {
  const countries = use(countryPromise);
  return <div>{countries.length}</div>;
};

export default Countries;
