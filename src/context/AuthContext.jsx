import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("quizUser");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  const signup = (name, email, password) => {
    const existingUser = localStorage.getItem("registeredUser");

    if (existingUser) {
      const parsedUser = JSON.parse(existingUser);

      if (parsedUser.email === email) {
        return {
          success: false,
          message: "Email already registered",
        };
      }
    }

    const newUser = {
      name,
      email,
      password,
    };

    localStorage.setItem("registeredUser", JSON.stringify(newUser));
    localStorage.setItem("quizUser", JSON.stringify(newUser));

    setUser(newUser);

    return {
      success: true,
      message: "Account created successfully",
    };
  };

  const login = (email, password) => {
    const savedUser = localStorage.getItem("registeredUser");

    if (!savedUser) {
      return {
        success: false,
        message: "No account found. Please signup first.",
      };
    }

    const parsedUser = JSON.parse(savedUser);

    if (parsedUser.email === email && parsedUser.password === password) {
      localStorage.setItem("quizUser", JSON.stringify(parsedUser));
      setUser(parsedUser);

      return {
        success: true,
        message: "Login successful",
      };
    }

    return {
      success: false,
      message: "Invalid email or password",
    };
  };

  const logout = () => {
    localStorage.removeItem("quizUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};