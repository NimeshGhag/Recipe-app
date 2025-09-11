import { Route, Routes } from "react-router-dom";
import Home from "./../Pages/Home";
import Menu from "./../Pages/Menu";
import About from "./../Pages/About";
import Create from "./../Pages/Create";
import RecipeDetails from "../Pages/RecipeDetails";
import UpdateDetails from "../Pages/UpdateDetails";
import PageNotFound from "../Pages/PageNotFound";
import Fav from "../Pages/Fav";

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/recipe/:id" element={<RecipeDetails />}>
        <Route path="/recipe/:id/update" element={<UpdateDetails />} />
      </Route>
      <Route path="/about" element={<About />} />
      <Route path="/create" element={<Create />} />
      <Route path="/fav" element={<Fav />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default MainRoutes;
