import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Scooters from "./pages/Scooters";
import ScooterCreate from "./pages/ScooterCreate";
import ScooterEdit from "./pages/ScooterEdit";
import Orders from "./pages/Orders";
import Payments from "./pages/Payments";
import Users from "./pages/Users";
import AdminRoute from "./components/AdminRoute";

function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-slate-950 text-slate-100">
                <Navbar />

                <main className="mx-auto max-w-6xl px-4 py-8">
                    <Routes>
                        <Route path="/" element={<Scooters />} />

                        <Route path="/login" element={<Login />} />

                        <Route
                            path="/scooters/new"
                            element={
                                <ProtectedRoute>
                                    <ScooterCreate />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/scooters/:id/edit"
                            element={
                                <AdminRoute>
                                    <ScooterEdit />
                                </AdminRoute>
                            }
                        />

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
                            path="/users"
                            element={
                                <AdminRoute>
                                    <Users />
                                </AdminRoute>
                            }
                        />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;