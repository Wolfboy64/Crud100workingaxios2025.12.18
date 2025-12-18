import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "https://retoolapi.dev/WCTMk4/data";

function App() {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const [megnevezes, setMegnevezes] = useState("");
  const [toke, setToke] = useState(0);
  const [aktiv, setAktiv] = useState(false);
  const [szekhely, setSzekhely] = useState("");

  // READ
  const readItems = async () => {
    const res = await axios.get(BASE_URL);
    setItems(res.data);
  };

  useEffect(() => {
    readItems();
  }, []);

  // CREATE
  const createItem = async () => {
    await axios.post(BASE_URL, {
      Megnevezes: megnevezes,
      Toke: Number(toke),
      Aktiv: aktiv,
      Szekhely: szekhely
    });
    readItems();
    clearForm();
  };

  // UPDATE
  const updateItem = async () => {
    if (!selectedId) return alert("Nincs kiválasztott elem!");

    await axios.put(`${BASE_URL}/${selectedId}`, {
      Megnevezes: megnevezes,
      Toke: Number(toke),
      Aktiv: aktiv,
      Szekhely: szekhely
    });

    readItems();
    clearForm();
  };

  // DELETE
  const deleteItem = async () => {
    if (!selectedId) return alert("Nincs kiválasztott elem!");

    await axios.delete(`${BASE_URL}/${selectedId}`);
    readItems();
    clearForm();
  };

  // Elem kiválasztása
  const selectItem = (item) => {
    setSelectedId(item.id);
    setMegnevezes(item.Megnevezes);
    setToke(item.Toke);
    setAktiv(item.Aktiv);
    setSzekhely(item.Szekhely);
  };

  const clearForm = () => {
    setSelectedId(null);
    setMegnevezes("");
    setToke(0);
    setAktiv(false);
    setSzekhely("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Axios CRUD</h2>

      {/* FORM */}
      <input
        placeholder="Megnevezés"
        value={megnevezes}
        onChange={(e) => setMegnevezes(e.target.value)}
      />

      <input
        type="number"
        placeholder="Tőke"
        value={toke}
        onChange={(e) => setToke(e.target.value)}
      />

      <input
        placeholder="Székhely"
        value={szekhely}
        onChange={(e) => setSzekhely(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={aktiv}
          onChange={(e) => setAktiv(e.target.checked)}
        />
        Aktív
      </label>

      <br /><br />

      {/* CRUD GOMBOK */}
      <button onClick={createItem}>Create</button>
      <button onClick={readItems}>Read</button>
      <button onClick={updateItem}>Update</button>
      <button onClick={deleteItem}>Delete</button>

      <hr />

      {/* LISTA */}
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            onClick={() => selectItem(item)}
            style={{
              cursor: "pointer",
              background: item.id === selectedId ? "#ddd" : "transparent"
            }}
          >
            <b>{item.Megnevezes}</b> | {item.Toke} |{" "}
            {item.Aktiv ? "Aktív" : "Inaktív"} | {item.Szekhely}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
