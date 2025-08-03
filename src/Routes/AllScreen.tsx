import { Route, Routes } from "react-router-dom";
import StaticLayout from "../Layout/StaticLayout";
// import Header from "../Static/Header";
import Cart from "../Pages/Cart";
// import Shop from "../Pages/Shop";
import Products from "../Pages/Products";

const AllScreen: React.FC = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<StaticLayout />}>
          <Route index element={<Products />}></Route>
          {/* <Route path="/shop" element={<Shop />}></Route> */}
        </Route>

        <Route path="/cart" element={<Cart />}></Route>
      </Routes>
    </div>
  );
};

export default AllScreen;
