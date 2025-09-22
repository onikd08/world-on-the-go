import "./Country.css";

const Country = ({ country }) => {
  const { name, flags, population } = country;
  return (
    <div className="country">
      <img src={flags.png} alt="flag" />
      <h3>{name.common}</h3>
      <p>Population: {population}</p>
    </div>
  );
};

export default Country;
