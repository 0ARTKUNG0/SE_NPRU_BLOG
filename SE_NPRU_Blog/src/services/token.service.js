import {Cookies} from "react-cookie";
const cookies = new Cookies();

const getAccessToken = () => {
    const user = getUser();
    return user?.accessToken;
};

const getUser = () => {
    const user = cookies.get("user");
    return user;
};

const removeUser = () => {
    cookies.remove("user", {path: "/"});
};

const setUser = (user) => {
    // react-cookie handles JSON serialization automatically, so don't stringify
    cookies.set("user", {
        id: user?._id || user?.id,
        username: user?.username,
        accessToken: user?.accessToken,
    }, {path: "/", expires: new Date(Date.now() + 86400 * 1000)}); // 86400 * 1000 = 1 day in milliseconds
};

const TokenService = {
    getAccessToken,
    getUser,
    removeUser,
    setUser,
};

export default TokenService;