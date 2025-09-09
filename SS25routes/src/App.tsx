import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/BT1/Home";
import Contact from "./components/BT1/Contact";
//import Contact_2 from "./components/BT2/Contact_2";
//import Login from "./components/BT3/Login";
//import Register from "./components/BT4/Register";
//import NotFound from "./components/BT5/NotFound";    //bt5
//import Contact_2 from "./components/BT2/Contact_2";  //bt5
//import Header from "./components/BT6/Header";          //bt6
//import Product from "./components/BT6/Product";        //bt6   
//import Detail from "./components/BT6/Detail";          //bt6
//import Home from "./components/BT6/Home";              //bt6







const App: React.FC = () => {
  return (
    //BT1
    <Router>
      <nav>
        <ul>
          <li><Link to="/">Trang chủ</Link></li>
          <li><Link to="/contact">Liên hệ</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
    //BT2
    //  <Router>
    //   <Routes>
    //     <Route path="/contact" element={<Contact_2 />} />
    //   </Routes>
    // </Router>
    //BT3
    // <Router>
    //   <Routes>
    //     <Route path="/login" element={<Login />} />
    //   </Routes>
    // </Router>
    //BT4
    // <Router>
    //   <Routes>
    //     <Route path="/Register" element={<Register />} />
    //   </Routes>
    // </Router>
    // <Router>
    //BT5
    //   <Routes>
    //     <Route path="/login" element={<Login />} />
    //     {/* Route mặc định cho trang 404 */}
    //     <Route path="*" element={<NotFound />} />
    //   </Routes>
    // </Router>
    //BT6
    // <Router>
    //   <Header />
    //   <Routes>
    //     <Route path="/" element={<Home />} />
    //     <Route path="/product" element={<Product />} />
    //     <Route path="/detail" element={<Detail />} />
    //   </Routes>
    // </Router>

  );
};

export default App;
