import styles from "../mhes.module.css";
import { SOURCES_FOOTER } from "../content";

/** Sources & disclaimers line that backs the page's stats and employer lists. */
export default function SourcesLine() {
  return <p className={styles.sourcesLine}>{SOURCES_FOOTER}</p>;
}
