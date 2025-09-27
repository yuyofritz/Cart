import { useState } from "react";
import { pizzaCart } from "../pizzas";

const Cart = ({ cart: propCart, setCart: setPropCart }) => {
  const [localCart, setLocalCart] = useState(pizzaCart);
  const cart = propCart || localCart;
  const setCart = setPropCart || setLocalCart;

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, count: item.count + 1 } : item))
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, count: item.count - 1 } : item))
        .filter((item) => item.count > 0)
    );
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Carrito de compras:</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">El carrito está vacío.</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border border-red-300 rounded-md p-4 mb-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.img}
                alt={item.name}
                className="w-24 h-20 object-cover rounded-sm"
                onError={(e) => { e.target.onerror = null; e.target.src = "/img/margarita.jpg"; }}
              />
              <div className="text-lg font-medium">{item.name}</div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-lg font-semibold">${item.price.toLocaleString('es-CL')}</div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="w-10 h-8 rounded-md border border-red-400 text-red-600 flex items-center justify-center"
                  aria-label={`Disminuir ${item.name}`}
                >
                  -
                </button>

                <div className="font-semibold">{item.count}</div>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="w-10 h-8 rounded-md border border-blue-400 text-blue-600 flex items-center justify-center"
                  aria-label={`Aumentar ${item.name}`}
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      <div className="mt-6 text-2xl font-extrabold">Total: ${total.toLocaleString('es-CL')}</div>
      <button className="mt-4 px-4 py-2 bg-black text-white rounded-md">Pagar</button>
    </div>
  );
};

export default Cart;
