import { Route, Routes } from "react-router";
import HomePage from "./pages/homePage";
import About from "./pages/about";
import Store from "./pages/store";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/store" element={<Store />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  );
}

export default App;
