"use client";

import { useTheme } from "next-themes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import data from "@/components/data.json";
import styles from "@/components/bar/bar.module.css";

function NavBarItem({ item }: { item: string[] }) {
  return (
    <div className={styles.item}>
      <a href={item[1]}>{item[0]}</a>
    </div>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className={styles.item}>
      <button
        type="button"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="cursor-pointer"
        aria-label="Toggle dark mode"
      >
        <span className="dark:hidden">
          <FontAwesomeIcon icon={faMoon} />
        </span>
        <span className="hidden dark:inline">
          <FontAwesomeIcon icon={faSun} />
        </span>
      </button>
    </div>
  );
}

export default function NavBar() {
  return (
    <div className={`${styles.bar} top-0`}>
      {data.nav.map((item) => (
        <NavBarItem key={item[0]} item={item} />
      ))}
      <ThemeToggle />
    </div>
  );
}
