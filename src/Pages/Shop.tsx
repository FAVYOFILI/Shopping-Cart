// import { Link } from "react-router-dom";


type ShopProps = {
  img: string;
  text: string;
  price: string;
  brand: string;
  onAddToCart: () => void;
};

const Shop = ({ img, text, price, brand, onAddToCart}: ShopProps) => {
  return (
    <>
      <div className="w-90%  bg-red-300 mt-[29px] flex-col">
        <div className=" bg-amber-500 w-50 h-80 flex items-center justify-center flex-col">
          <img src={img} className="w-43 h-43" />

          <p>{text}</p>
          <p>{price}</p>
          <p>{brand}</p>
          {/* <Link to="/cart"> */}
            <button
              onClick={onAddToCart}
              className="px-9 py-3 bg-red-600 rounded-md flex text-[14px] mt-2 cursor-pointer"
            >
              Add to Cart
            </button>
          {/* </Link> */}
        </div>
      </div>
    </>
  );
};

export default Shop;