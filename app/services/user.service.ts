import api from "../data/api";
export const UserService = {
    createUserService(user: User ) {
        return api.post<User>("/signup", user);
    },
    updateUserService( updatedUser: User) {
        return api.put<User>(`/user`, updatedUser,{
            withCredentials: true,
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        });
    },
    getUserInfoService() {
        return api.get<User>(`/user/me`,{
            withCredentials: true,
            headers: {
                Authorization: `Bearer ${localStorage.getItem('accessToken')}`
            }
        });
    }
}