import styles from "./navbar.module.css";
import ThemeToggle from "./themetoggle";

const Navbar = () => {
    return (
        <div className={styles.header}>
            <div className={styles.nav}>
                <div className={styles.brandname}>
                    <span className={styles.logo}> <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M5 3l14 11-7 1-3 6z"></path></svg></span>
                   ClickPulse</div>
                <ThemeToggle />
            </div>
        </div>
    );
};

export default Navbar;