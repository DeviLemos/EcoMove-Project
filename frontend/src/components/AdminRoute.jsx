import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
    const token = localStorage.getItem("access_token");
    const storedUser = localStorage.getItem("user");

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (!storedUser) {
        return <Navigate to="/login" />;
    }

    const user = JSON.parse(storedUser);
    const isAdmin = user.is_staff || user.is_superuser;

    if (!isAdmin) {
        return (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-8 text-center text-red-300">
                Você não tem permissão para acessar esta página.
            </div>
        );
    }

    return children;
}

export default AdminRoute;