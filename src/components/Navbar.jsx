const Navbar = ({ onCartToggle, itemCount = 0 }) => {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Pizzería Mamma Mía</h1>

      {/* botón carrito: onClick llama a la prop onCartToggle */}
      <button
        onClick={() => {
          if (typeof onCartToggle === "function") {
            console.log("Navbar: onCartToggle llamado"); // depuración
            onCartToggle();
          } else {
            console.warn("Navbar: onCartToggle no es una función");
          }
        }}
        className="bg-yellow-500 text-black px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <span>🛒</span>
        <span>{`Carrito ${itemCount > 0 ? `(${itemCount})` : ""}`}</span>
      </button>
    </nav>
  );
};

export default Navbar;

