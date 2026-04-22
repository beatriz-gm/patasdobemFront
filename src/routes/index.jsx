import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import PetDetails from '../pages/PetDetails';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pets/:id" element={<PetDetails />} />
      </Routes>
    </BrowserRouter>
  );
}