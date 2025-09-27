import CardPizza from "./CardPizza";
import { pizzas } from "../pizzas";

const Home = ({ addToCart }) => {
  return (
    <main className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {pizzas.map((pizza) => (
        <CardPizza key={pizza.id} pizza={pizza} addToCart={addToCart} />
      ))}
    </main>
  );
};

export default Home;

