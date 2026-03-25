import { useState } from "react";
import TileGrid from "./TileGrid";

function TileSelector() {
  const [selected, setSelected] = useState([]);

  const handleSelect = (tile) => {
    setSelected([...selected, tile]);
  };

  return (
    <div>
      <TileGrid onSelect={handleSelect} />

      <div className="mt-4">
        <h3 className="font-bold">Selected:</h3>
        <p>{selected.join(", ")}</p>
      </div>
    </div>
  );
}

export default TileSelector;