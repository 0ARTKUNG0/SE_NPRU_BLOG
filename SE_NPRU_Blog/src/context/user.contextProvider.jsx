import { useState, useEffect } from "react";
import { UserContext } from "./user.context.jsx";
import TokenService from "../services/token.service";

export const UserContextProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(TokenService.getUser());
    const login = (User) => setUserInfo(User);
    const logout = () => {
        TokenService.removeUser();
        setUserInfo(null);
    }
    function getUser() {
        const savedUser = TokenService.getUser() || null;
        return savedUser;
    }
    useEffect(() => {
        if (userInfo) {
            TokenService.setUser(userInfo);
        }
    }, [userInfo]);
    return (
        <UserContext.Provider value={{ userInfo, setUserInfo, login, logout, getUser }}>
            {children}
        </UserContext.Provider>
    );
};
