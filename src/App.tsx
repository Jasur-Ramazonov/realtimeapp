import { Route, Routes } from "react-router-dom";
import "./App.css";
import Admin from "./pages/Admin";
import User from "./pages/User";
import Login from "./pages/Login";
import Test from "./components/Test";

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<Admin />} />
      <Route path="/user" element={<User />} />
      <Route path="/" element={<Login />} />
      <Route path="/test" element={<Test />} />
    </Routes>
  );
}

export default App;
