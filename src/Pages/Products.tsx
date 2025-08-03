import Shop from "./Shop";
import phone from "../assets/phone.jpg";
import { useReducer } from "react";


interface Product {
  Id: number;
  text: string;
  price: string;
  brand: string;
  img?: string;
  quantity?: number;
}

interface CartState {
  items: Product[];
}

type CartAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "REMOVE_FROM_CART"; payload: { Id: number } }
  | { type: "CLEAR_CART" };

const Products = () => {
  
  const cartReducer = (state: CartState, action: CartAction): CartState => {
    switch (action.type) {
      case "ADD_TO_CART":
        return {
          items: [...state.items, { ...action.payload, quantity: 1 }]
        };
      case "REMOVE_FROM_CART":
        return {
          items: state.items.filter(item => item.Id !== action.payload.Id)
        };
      case "CLEAR_CART":
        return { items: [] };
      default:
        return state;
    }
  };

  const [cart, dispatch] = useReducer(cartReducer, { items: [] });

  const Data: Product[] = [
    {
      Id: 1,
      text: "Phones & Tablets.",
      price: "₦ 107,550",
      brand: "XIOAMI Redmi A5",
    },
    {
      Id: 2,
      text: "Phones & Tablets.",
      price: "₦ 120,577",
      brand: "Samsung Galaxy A05",
    },
    {
      Id: 3,
      text: "Phones & Tablets.",
      price: "₦ 330, 300",
      brand: "XIOAMI Redmi 13",
    },
    {
      Id: 4,
      text: "Phones & Tablets.",
      price: "₦ 330, 300",
      brand: "XIOAMI Redmi 13",
    },
    {
      Id: 5,
      text: "Phones & Tablets.",
      price: "₦ 330, 300",
      brand: "XIOAMI Redmi 13",
    },
    {
      Id: 6,
      text: "Phones & Tablets.",
      price: "₦ 330, 300",
      brand: "XIOAMI Redmi 13",
    },
  ];

  const handleAddToCart = (product: Product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <div className="flex flex-col">
      <div className="flex gap-4 justify-center items-center">
        {Data.map((item) => (
          <div key={item.Id}>
            <Shop
              img={phone}
              text={item.text}
              price={item.price}
              brand={item.brand}
              onAddToCart={() => handleAddToCart(item)}
            />
          </div>
        ))}
      </div>

   
      <div className="mt-8 p-4 border-t">
        <h2 className="text-xl font-bold mb-4">Your Cart ({cart.items.length} items)</h2>
        {cart.items.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <ul>
            {cart.items.map(item => (
              <li key={item.Id} className="mb-2">
                {item.brand} - {item.price} (Qty: {item.quantity || 1})
                <button 
                  onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: { Id: item.Id } })}
                  className="ml-2 text-red-500"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        {cart.items.length > 0 && (
          <button 
            onClick={() => dispatch({ type: "CLEAR_CART" })}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
          >
            Clear Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Products;
