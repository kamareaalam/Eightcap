import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Page from "./page/page";
import Page1 from "./page/page1";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route>
            <Route path="page" element={<Page />} />
            <Route path="page1" element={<Page1 />} />
            <Route index element={<Page1 />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
