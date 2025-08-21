import type { ReactElement } from "react";
import styles from "./style.module.css";

interface HeaderProps {}

export function Header(songs: HeaderProps): ReactElement {
  return (
    <header className={styles.header}>
      <h5 className={styles.headline}>Mediaplayer</h5>
    </header>
  );
}
