import { Route, Routes } from "react-router";
import HomePage from "./pages/homePage";
import About from "./pages/about";
import Store from "./pages/store";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/store" element={<Store />} />
      <Route path="/About" element={<About />} />
    </Routes>
  );
}

export default App;
