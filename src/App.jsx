import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Guidance from './pages/Guidance';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guidance/:id" element={<Guidance />} />
      </Routes>
    </Router>
  );
}

export default App;
