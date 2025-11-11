import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Jobs from "./components/Jobs";

// import d'un json :
import data from "./assets/jobs.json";
import Job from "./components/Job";

// console.log(data);

function App() {
  // en React, on peut afficher les tableaux tels quels !
  // REGLES n°3 de REACT : IL VOUS SERA TOUJOURS IMPOSSIBLE D'AFFICHER DES OBJETS
  // Objects are not valid as a React child (found: object with keys {name, age})
  const teacherTab = [
    { name: "Alexis", age: 38 },
    { name: "Lucas", age: 26 },
    { name: "Tom", age: 29 },
  ];

  // const renderTabNames = (tab) => {
  //   const finalTab = [];
  //   for (let i = 0; i < tab.length; i++) {
  //     finalTab.push(<p>{tab[i].name}</p>);
  //   }
  //   return finalTab;
  // };

  return (
    <div className="container">
      <Header />
      {/* <main>{renderTabNames(teacherTab)}</main> */}
      <main>
        {/* {teacherTab.map((element) => {
          console.log(element); // {name: 'Lucas', age: 26}
          return <div>coucou</div>;
        })} */}
        {/* le map ci dessus ☝️ affichera 3 coucou car il y a 3 elements dans le tableau */}

        {/* quand vous faîtes un .map, vous devrez automatiquement mettre un attribut `key` au parent de ce que vous retourner */}
        {/* si les éléments du tableau contiennent un id, alors mettez cet id en key */}
        {/* L'index de la callback ne peut etre utilisé que dans le cas où votre liste (votre tableau) n'est PAS amenée à être ré-organisée (c'est à dire l'ordre changé, ou des éléments supprimés ou rajoutés, etc..) */}
        {/* {teacherTab.map((element, index) => {
          console.log(element); // {name: 'Lucas', age: 26}
          return (
            <div key={element.name + index}>
              <p>{element.name}</p>
              <button>+</button>
              <p>{element.age}</p>
            </div>
          );
        })} */}
        {data.map((element) => {
          // console.log(element); // {title: 'Agent de Sécurité - Pantin', contractType: 'CDI', country: 'France', city: 'Pantin', id: 2, className: 'green'}
          return (
            <Job
              className={element.className}
              contractType={element.contractType}
              country={element.country}
              city={element.city}
              title={element.title}
              key={element.id}
            />
          );
        })}
      </main>
      <Footer />
    </div>
  );
}

export default App;
