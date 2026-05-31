import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/contact";
import Subscribe from "./pages/Subscribe";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Notifications from "./pages/Notifications";
import TrackOrder from "./pages/TrackOrder";
import Subscription from "./pages/Subscription";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route
                    path="/about"
                    element={<About />}
                />
                <Route path="/contact" element={<Contact />} />
                <Route
                    path="/subscribe"
                    element={<Subscribe />}
                />
                <Route
                    path="/cart"
                    element={<Cart />}
                />
                <Route
                    path="/orders"
                    element={<Orders />}
                /><Route
                    path="/notifications"
                    element={<Notifications />}
                />

                <Route
                    path="/track-order"
                    element={<TrackOrder />}
                />
                <Route
                    path="/subscription"
                    element={<Subscription />}
                />
                <Route
                    path="/profile"
                    element={<Profile />}
                />
                <Route
                    path="/settings"
                    element={<Settings />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;