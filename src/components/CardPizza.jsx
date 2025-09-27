const CardPizza = ({ pizza, addToCart }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      {pizza.img && (
        <img
          src={pizza.img}
          alt={pizza.name}
          className="rounded-xl w-full h-48 object-cover mb-3"
          onError={(e) => { e.target.onerror = null; e.target.src = "/img/margarita.jpg"; }}
        />
      )}
      <h2 className="text-xl font-bold mt-2">{pizza.name}</h2>
      <p className="text-gray-600">Precio: ${pizza.price}</p>

      <h3 className="mt-2 font-semibold">Ingredientes:</h3>
      <ul className="list-disc list-inside text-gray-700">
        {pizza.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <div className="mt-4 flex justify-between items-center">
        <button
          onClick={() => addToCart && addToCart(pizza)}
          className="px-4 py-2 bg-yellow-400 rounded-2xl text-black font-semibold"
        >
          Agregar
        </button>

        <div className="text-sm text-gray-500">Precio: ${pizza.price.toLocaleString('es-CL')}</div>
      </div>
    </div>
  );
};

export default CardPizza;
