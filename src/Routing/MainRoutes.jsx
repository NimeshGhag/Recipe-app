import { Route, Routes } from "react-router-dom";
import Home from './../Pages/Home';
import Menu from './../Pages/Menu';
import About from './../Pages/About';
import Create from './../Pages/Create';

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/about" element={<About />} />
      <Route path="/create" element={<Create />} />
    </Routes>
  );
};

export default MainRoutes;
