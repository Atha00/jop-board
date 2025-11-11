const Job = (props) => {
  // console.log(props); // {className: undefined, contractType: 'CDI', country: 'France', city: 'Paris', title: 'Développeur React.js'}

  // ici, nous créons autant de variables qu'il y a de clefs dans l'objet props :
  const { className, contractType, country, city, title } = props;

  //  syntaxe d'une ternaire : question ? sioui : sinon

  // if inline :
  // element.age < 35 && <p>{element.name}</p>;

  // ou inline :
  // const PORT = process.env.PORT || 3000;

  return (
    <article className={props.className || "red"}>
      {/* exemple de ternaire : */}
      {props.title ? (
        <h2>{props.title}</h2>
      ) : (
        <h2>Pas de titre disponible...</h2>
      )}

      {/* if inline : */}
      {/* {props.title && <h2>{props.title}</h2>} */}
      <div>
        <p>{props.contractType} -</p>
        <p>{props.country} -</p>
        <p>{props.city}</p>
      </div>
    </article>
  );
};

export default Job;
