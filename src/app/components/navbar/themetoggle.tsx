"use client";

import { useEffect, useState } from "react";
import styles from "./navbar.module.css";

const ThemeToggle = () => {

    const [theme, setTheme] = useState<"light" | "dark">("light");

    useEffect(() => {

        const savedTheme = localStorage.getItem("theme");

        const currentTheme = savedTheme === "dark" ? "dark" : "light";

        setTheme(currentTheme);

        document.documentElement.setAttribute("data-theme", currentTheme);

    }, []);

    const toggleTheme = () => {

        const newTheme = theme === "light" ? "dark" : "light";

        setTheme(newTheme);

        document.documentElement.setAttribute("data-theme", newTheme);

        localStorage.setItem("theme", newTheme);

    };

    return (
        <button
            className={styles.btn}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
            {theme === "light" ? "☾ Dark" : "☀ Light"}
        </button>
    );
};

export default ThemeToggle;