import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import useAuth from "../hooks/useAuth";

interface Props {
    children: ReactNode;
}

function ProtectedRoute({ children }: Props) {
    const { token } = useAuth();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}

export default ProtectedRoute;