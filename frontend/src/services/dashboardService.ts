import api from "../api/axios";
import type { Dashboard } from "../types/Dashboard";

const dashboardService = {

    async getDashboard(): Promise<Dashboard> {

        const response = await api.get<Dashboard>(
            "/dashboard"
        );

        return response.data;

    }

};

export default dashboardService;