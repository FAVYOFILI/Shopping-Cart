import Shop from "./Shop";
import phone from "../assets/phone.jpg";
import { useReducer } from "react";
import redmi13 from "../assets/redmi 13.jpg"
import Samsung from "../assets/Samsung.jpg"
import Zfold from "../assets/Z fold.jpg"
import Iphone16 from "../assets/Iphone 16.jpg";
import Macbook from "../assets/Mackbook.jpg"


interface Product {
  Id: number;
  text: string;
  price: string;
  brand: string;
  image: string;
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
      image: phone,
    },
    {
      Id: 2,
      text: "Phones & Tablets.",
      price: "₦ 120,577",
      brand: "Samsung Galaxy A05",
      image: Samsung,
    },
    {
      Id: 3,
      text: "Phones & Tablets.",
      price: "₦ 330, 300",
      brand: "XIOAMI Redmi 13",
      image: redmi13,
    },
    {
      Id: 4,
      text: "Phones & Tablets.",
      price: "₦ 299,999,900",
      brand: "Samsung Galaxy Z-Fold 7",
      image: Zfold,
    },
    {
      Id: 5,
      text: "Phones & Tablets.",
      price: "₦ 2,750,000",
      brand: "Iphone 16 Pro-max",
      image:  Iphone16,
    },
    {
      Id: 6,
      text: "Phones & Tablets.",
      price: "₦ 3,350,000",
      brand: "Apple Macbook Pro",
      image: Macbook,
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
              image={item.image}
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
