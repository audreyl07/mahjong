import Tile from "./Tile";

const tiles = ["B1", "B2", "B3", "C1", "C2", "D1"];

function TileGrid({ onSelect }) {
  return (
    <div className="grid grid-cols-6 gap-2">
      {tiles.map((tile, index) => (
        <Tile key={index} name={tile} onClick={() => onSelect(tile)} />
      ))}
    </div>
  );
}

export default TileGrid;