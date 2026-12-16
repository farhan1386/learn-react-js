import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM":
      return [...state, { id: Date.now(), name: action.name, price: action.price }];
    case "REMOVE_ITEM":
      return state.filter((item) => item.id !== action.id);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export default function CartReducerStore() {
  const [items, dispatch] = useReducer(cartReducer, [
    { id: 1, name: "Mechanical Keyboard", price: 120 },
  ]);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ items, dispatch }}>
      <div className="demo-card">
        <h3>Cart Store (Total: ${total})</h3>
        <button onClick={() => dispatch({ type: "ADD_ITEM", name: "USB-C Hub", price: 45 })}>
          + Add USB-C Hub ($45)
        </button>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.name} — ${item.price}{" "}
              <button onClick={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}>×</button>
            </li>
          ))}
        </ul>
      </div>
    </CartContext.Provider>
  );
}