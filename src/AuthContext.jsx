import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  async function signup(username) {
    /**
     *  Returns: {
     *       "success": true,
     *       "message": "Thanks for signing up!",
     *       "token": "...ommitted for brevity"
     *     }
     */
    try {
      const response = await fetch(`${API}/signup`, {
        method: "POST",
        header: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
      });
      // If signup failed
      if (!response.ok) {
        throw new Error(response.status);
      }
      // If successful
      const { success, message, token } = await response.json();
      // Set token and store token for duration
      setToken(token);
      localStorage.setItem("Token", token);
      // Return successful
      return { success, message };
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async function authenticate(token) {
    /**
     * {
     *        "success": true,
     *        "message": "Correctly Authenticated!",
     *        "data": {
     *          "username": "Barry",
     *          "iat": 1684331768
     *        }
     *      }
     */
    try {
      const response = await fetch(`${API}/authenticate`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      // If authentication failed
      if (!response.ok) {
        throw new Error(`Authentication Failed: ${response.status}`);
      }
      const { success, message } = await response.json();
      return { success, message };
    } catch (error) {
      console.error(error);
    }
  }

  const value = { token, signup, location, authenticate, setLocation };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
