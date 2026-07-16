import { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Calculate from "./Calculate";
import FetchApi from "./FetchApi";
import NotFound from "./NotFound";

function App() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState("");

  return (
    <>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/calculate">Calculate</Link></li>
          <li><Link to="/fetchapi">Fetch API</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/calculate"
          element={
            <Calculate
              weight={weight}
              setWeight={setWeight}
              height={height}
              setHeight={setHeight}
              result={result}
              setResult={setResult}
            />
          }
        />
        
        <Route path="/fetchapi" element={<FetchApi />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;