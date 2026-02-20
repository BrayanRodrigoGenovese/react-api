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
            <h2>{actor.name}</h2>
          ))}
        </div>
      </div>
    </>
  );
}
