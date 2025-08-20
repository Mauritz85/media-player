import type { ReactElement } from "react";
import styles from "./style.module.css";

interface HeaderProps {
}

export function Header(songs: HeaderProps): ReactElement {
  return (
    <header className={styles.main}>
      <ul><li></li><li></li></ul>
    </header>
  );
}
