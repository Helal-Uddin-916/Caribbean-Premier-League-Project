import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Matchdetail from "./Components/Matchdetail";
import Navbar from "./Components/Navbar";
import PointsTable from "./Components/PointsTable";

function App() {
  return (
    <div className="max-w-screen min-h-screen mx-auto bg-black">
      <Routes>
        <Route path="/" element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/pointstable" element={<PointsTable />} />
          <Route path="/news" element={<h1>Coming Soon...</h1>} />
          <Route path="/matchdetail/:id" element={<Matchdetail />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
