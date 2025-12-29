import Cookies from 'universal-cookie';

const CookieRemove = () => {
    const cookies = new Cookies();
    cookies.remove("admin");
    cookies.remove("employeeId");
    cookies.remove("token");
};

export default CookieRemove;