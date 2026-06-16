import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import ScooterCreate from "./pages/ScooterCreate";
import Scooters from "./pages/Scooters";
import Orders from "./pages/Orders";
import Payments from "./pages/Payments";
import Login from "./pages/Login";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Scooters />} />

                <Route
                    path="/orders"
                    element={
                        <ProtectedRoute>
                            <Orders />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payments"
                    element={
                        <ProtectedRoute>
                            <Payments />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/scooters/new"
                    element={
                        <ProtectedRoute>
                            <ScooterCreate />
                        </ProtectedRoute>
                    }
                />

                <Route path="/login" element={<Login />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;