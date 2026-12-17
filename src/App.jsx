import "./App.css";
import Home from "./pages/Home";
import { Routes, Route } from "react-router";

function App() {
  return (
    <>
      <div>
        {/* <div className="w-[57%] max-w-[2500px] px-6 border-x-1 border-neutral-700 pt-4"> */}
        <div>
          <Routes>
            <Route path="/" element={<Home />}></Route>
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
