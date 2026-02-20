import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [actors, setActors] = useState([]);

  useEffect(() => {
    axios
      .get("https://lanciweb.github.io/demo/api/actors/")
      .then((response) => {
        console.log(response.data);
        setActors(response.data);
      })
      .catch((error) => {
        console.error("Errore API", error);
      });
  }, []);

  return (
    <>
      <div className="App">
        <h1>Attori</h1>
        <div className="grid-container">
          {actors.map((actor) => (
            <div className="card" key={actor.id}>
              <h2>{actor.name}</h2>
              <div className="card-image-container">
                <img src={actor.image} alt={actor.name} />
              </div>
              <h3>Birth year:</h3>
              <p>{actor.birth_year}</p>
              <h3>Nationality:</h3>
              <p>{actor.nationality}</p>
              <h3>Biography:</h3>
              <p>{actor.biography}</p>
              <h3>known for:</h3>
              <ul>
                {actor.known_for.map((film, index) => (
                  <li key={index}>- {film}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
