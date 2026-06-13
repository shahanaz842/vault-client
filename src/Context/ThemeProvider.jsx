import { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";

const ThemeProvider = ({children})=> {
    const [theme, setTheme] = useState(()=> localStorage.getItem("theme") || "night");

    useEffect(()=>{
        localStorage.setItem("theme", theme)
        document.querySelector("html").setAttribute("data-theme", theme)
    },[theme]);

    const handleToggle = (e) =>{
        setTheme(e.target.checked? "light" : "night")
    }

    return (
        <ThemeContext.Provider value={{theme, handleToggle}}>
            {children}
        </ThemeContext.Provider>
    );
};
export default ThemeProvider;

