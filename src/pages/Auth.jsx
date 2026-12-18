import React from "react";
import { axios } from "../vendor/runtime.js";
import { API_ORIGIN } from "../config.js";
const AuthContext = (0, React.createContext)();
const AuthProvider = ({ children: children }) => {
  let [user, setUser] = React.useState(null),
    [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    let e = localStorage.getItem(`userInfo`);
    e && setUser(JSON.parse(e));
    setLoading(false);
    let t = axios.interceptors.response.use(
      (e) => e,
      (e) => (
        e.response &&
          e.response.status === 401 &&
          (setUser(null), localStorage.removeItem(`userInfo`)),
        Promise.reject(e)
      ),
    );
    return () => {
      axios.interceptors.response.eject(t);
    };
  }, []);
  return (
    <AuthContext.Provider
      value={{
        user: user,
        login: async (e, t) => {
          try {
            let { data: data } = await axios.post(
              `${API_ORIGIN}/api/auth/login`,
              {
                email: e,
                password: t,
              },
            );
            setUser(data);
            localStorage.setItem(`userInfo`, JSON.stringify(data));
            return {
              success: true,
            };
          } catch (e) {
            return {
              success: false,
              message: e.response?.data?.message || `Login failed`,
            };
          }
        },
        logout: () => {
          setUser(null);
          localStorage.removeItem(`userInfo`);
        },
        loading: loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
const useAuth = () => React.useContext(AuthContext);
export { AuthContext, AuthProvider, useAuth };
