import { useContext } from "react";
import styles from "./Footer.module.css";
import { ThemeContext } from "../Theme";

export default function Footer() {
  const { theme } = useContext(ThemeContext);
  return (
    <footer
      className={`${styles.footer} ${
        theme === "dark" ? styles.dark : styles.light
      }`}
    >
      <p>&copy; {new Date().getFullYear()} VexaCore AI Solutions</p>
    </footer>
  );
}
