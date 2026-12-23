
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "./api";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);


export function AuthProvider({ children }) {

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [loading, setLoading] = useState(
    !!localStorage.getItem("accessToken")
  );


  // Get logged-in user's information
  const refreshUser = async () => {

    try {

      const response = await api.get("/auth/me/");

      setUser(response.data);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

    } catch (error) {

      logout();

    } finally {

      setLoading(false);

    }
  };


  // Check existing login when application starts
  useEffect(() => {

    if (localStorage.getItem("accessToken")) {
      refreshUser();
    } else {
      setLoading(false);
    }

  }, []);


  // Login with selected role
  const login = async (username, password, role) => {

    const { data } = await api.post("/auth/login/", {

      username,
      password,
      role,

    });

    localStorage.setItem(
      "accessToken",
      data.access
    );

    localStorage.setItem(
      "refreshToken",
      data.refresh
    );

    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );

    setUser(data.user);

    return data.user;
  };


  // Logout user
  const logout = () => {

    localStorage.removeItem("accessToken");

    localStorage.removeItem("refreshToken");

    localStorage.removeItem("user");

    setUser(null);

    setLoading(false);
  };


  return (

    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        refreshUser
      }}
    >

      {children}

    </AuthContext.Provider>

  );

}


// Redirect user according to their role
export const homePath = (user) => ({

  PATIENT: "/appointments",

  DOCTOR: "/doctor",

  HOSPITAL_ADMIN: "/hospital-admin",

  SUPER_ADMIN: "/super-admin",

}[user?.role] || "/");
