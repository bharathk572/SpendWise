    import api from "../api/axios";
    import type {
        LoginRequest,
        RegisterRequest,
        AuthResponse,
    } from "../types/Auth";

    const login = async (
        data: LoginRequest
    ): Promise<AuthResponse> => {

        const response = await api.post(
            "/auth/login",
            data
        );

        return response.data;
    };

    const register = async (
        data: RegisterRequest
    ): Promise<string> => {

        const response = await api.post(
            "/auth/register",
            data
        );

        return response.data;
    };

    export default {
        login,
        register,
    };