function Tile({ name, onClick }) {
  return (
    <div
      onClick={onClick}
      className="w-12 h-16 border rounded flex items-center justify-center cursor-pointer hover:bg-gray-200"
    >
      {name}
    </div>
  );
}

export default Tile;