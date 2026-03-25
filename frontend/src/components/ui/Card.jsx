function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-lg border p-6 shadow-sm hover:shadow-md transition bg-white ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;