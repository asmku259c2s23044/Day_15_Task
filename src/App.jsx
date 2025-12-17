import { Route, Routes } from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About";
import Navbar from "./components/NavBar";

const App = () => {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="Abuot" element={<About />}></Route>
        </Routes>
      </main>
    </>
  );
};
export default App;
