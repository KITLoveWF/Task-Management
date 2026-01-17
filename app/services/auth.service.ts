import { log } from "console";
import api from "../data/api";
export const AuthService = {
    loginService(loginRequest: LoginRequest) {
        return api.post<LoginResponse>("/login", loginRequest,{
            withCredentials: true
        });
    },
    logoutService() {
        return api.post("/logout", {},{
            withCredentials: true
        });
    }
}