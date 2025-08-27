import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider = ({children} : {children: ReactNode}) => {

    const [theme, setTheme] = useState<"light" | "dark">(
        ()=>(localStorage.getItem("theme") as "light" | "dark") || "light"
    );

    useEffect(()=>{
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev)=>(prev==="light" ? "dark" : "light"));
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () : ThemeContextType => {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
    return ctx;
}