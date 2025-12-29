import Cookies from "universal-cookie";

const CookieReturn = () => {
    const cookies = new Cookies();

    const employeeId = cookies.get("employeeId");
    const admin = cookies.get("admin");
    const token = cookies.get("token");

    return { employeeId, admin, token };
};

export default CookieReturn;