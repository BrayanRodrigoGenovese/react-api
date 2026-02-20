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
        <div>
          {actors.map((actor) => (
            <div className="card">
              <h2>{actor.name}</h2>
              <img src={actor.image} alt={actor.nome} />
              <p>Birth year: {actor.birth_year}</p>
              <p>Nationality: {actor.nationality}</p>
              <p>Biography: {actor.biography}</p>
              <p>known for:</p>
              <ul>
                {actor.known_for.map((film) => (
                  <li>{film}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
