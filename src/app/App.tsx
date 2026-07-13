import { useState, useEffect } from "react";
import { AuthContext } from "./auth";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        login: () => setIsLoggedIn(true),
        logout: () => setIsLoggedIn(false),
      }}
    >
      <AppRoutes darkMode={darkMode} onDark={setDarkMode} />
    </AuthContext.Provider>
  );
}
