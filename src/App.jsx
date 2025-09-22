import { Suspense } from "react";
import "./App.css";
import Countries from "./components/Countries/Countries";

const fetchCountries = async () => {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,population"
  );
  return res.json();
};

function App() {
  const countryPromise = fetchCountries();

  return (
    <>
      <h1>World on the GO...</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Countries countryPromise={countryPromise}></Countries>
      </Suspense>
    </>
  );
}

export default App;
