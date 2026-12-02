import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Vans from "./pages/Vans";
import VansDetails from "./pages/VansDetails";
import SiteLayout from "./layouts/SiteLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import Income from "./pages/dashboard/Income";
import Reviews from "./pages/dashboard/Reviews";
import VansDashboard from "./pages/dashboard/Vans";
import { BrowserRouter, Routes, Route } from "react-router";
import VansClientDetails from "./pages/dashboard/VansDetails";
import Details from "./pages/dashboard/vanDetails/Details";
import Pricing from "./pages/dashboard/vanDetails/Pricing";
import Photos from "./pages/dashboard/vanDetails/Photos";
import Login from "./pages/Login";
import Authentication from "./pages/authentication";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="vans" element={<Vans />} />
            <Route path="vans-details/:id" element={<VansDetails />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/login" element={<Login />} />

            <Route element={<Authentication />}>
              <Route path="/host" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="income" element={<Income />} />
                <Route path="reviews" element={<Reviews />} />
                <Route path="vans" element={<VansDashboard />} />
                <Route path="vans/:id" element={<VansClientDetails />}>
                  <Route index element={<Details />} />
                  <Route path="price" element={<Pricing />} />
                  <Route path="photos" element={<Photos />} />
                </Route>
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
