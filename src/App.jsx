import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "./Components/3-Pages/Landing/Landing";
import Layout from "./Components/2-Sections/Layout/Layout";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
