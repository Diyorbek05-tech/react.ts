import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./components/Homepage";
import DetailPage from "./components/DetailPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/user/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;