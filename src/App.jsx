import { useState } from "react";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import { pizzaCart, pizzas as initialPizzas } from "./pizzas";

const App = () => {
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState(pizzaCart);
  const addToCart = (pizza) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === pizza.id);
      if (exists) {
        return prev.map((p) => (p.id === pizza.id ? { ...p, count: p.count + 1 } : p));
      }
      return [...prev, { id: pizza.id, name: pizza.name, price: pizza.price, img: pizza.img, count: 1 }];
    });
  };

  const totalItems = cart.reduce((s, it) => s + it.count, 0);

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar onCartToggle={() => setShowCart((s) => !s)} itemCount={totalItems} />
      {showCart ? <Cart cart={cart} setCart={setCart} /> : <Home addToCart={addToCart} />}
      <Footer />
    </div>
  );
};

export default App;
