import { useState } from "react";
import "./App.css";
import DishCard from "./Components/DishCard";

const dishes = [
  { id: 1, name: "Fried Rice", price: 6000, image: "https://images.reelsmeals.com/recipe-ai/realistic-v1/6b1d2c02edeba4bf0de0ad8a-1a5a514c6ced0d26-26e29511ec2b1eecd9aa3cc68479e67e38ee93389cb8c79bf0dfc695f98d7f20.webp" },
  { id: 2, name: "Kuy Teav", price: 7000, popular: true, image: "https://kampatour.com/pic/blog/images/Kuy%20teav.jpg" },
  { id: 3, name: "Lok Lak", price: 9000, popular: true, image: "https://www.tastingtable.com/img/gallery/lok-lak-cambodian-pepper-beef-lettuce-wraps-recipe/how-are-lok-lak-cambodian-pepper-beef-lettuce-wraps-served-1706382193.jpg" },
  { id: 4, name: "Fish Amok", price: 10000, soldOut: true, image: "https://tse2.mm.bing.net/th/id/OIP.FsqWvFHAQT59vsBUnEOAbgHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 5, name: "Num Banh Chok", price: 5000, image: "https://flavourfullygood.com/wp-content/uploads/2022/07/Num-Banh-Chok-Flavourfully-Good.jpg" },
  { id: 6, name: "Iced Coffee", price: 4000, image: "https://tse4.mm.bing.net/th/id/OIP.Iaq5E_Vv2FstVWKZIHqUZAHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
];

function App() {
  // the list of ordered dishes
  const [cart, setCart] = useState([]);

  // add a dish, or raise its quantity if already there
  function order(dish) {
    setCart((items) =>
      items.some((item) => item.id === dish.id)
        ? items.map((item) =>
            item.id === dish.id ? { ...item, qty: item.qty + 1 } : item
          )
        : [...items, { ...dish, qty: 1 }]
    );
  }

  // take one away, and drop the dish when it reaches 0
  function decrease(id) {
    setCart((items) =>
      items
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  // keep every dish except this one
  function remove(id) {
    setCart((items) => items.filter((item) => item.id !== id));
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div>
      <header className="header">
        <h1>🍜 WU Canteen Menu</h1>
        <p>Tap a dish to add it to your cart</p>
      </header>
      <h2>Our Menu</h2>
      <div className="menu">
        {dishes.map((dish) => (
          <DishCard key={dish.id} {...dish} onOrder={() => order(dish)} />
        ))}
      </div>

      {cart.length > 0 && (
        <div className="cart">
          <h2>Your cart</h2>
          {cart.map((item) => (
            <div key={item.id} className="cart-card">
              <img src={item.image} alt={item.name} />
              <div className="card-content">
                <h3>{item.name}</h3>
                <p className="price">
                  {(item.price * item.qty).toLocaleString()} ៛
                </p>
                <div className="qty">
                  <button onClick={() => decrease(item.id)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => order(item)}>+</button>
                  <button onClick={() => remove(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
          <strong>Total: {total.toLocaleString()} ៛</strong>
        </div>
      )}
    </div>
  );
}

export default App;