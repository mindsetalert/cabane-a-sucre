import styles from "../styles/Equipement.module.css";

export function ProductNotice({ notice, highlightDrive, className }) {
  if (!notice) return null;
  const content = highlightDrive
    ? notice.split(/(VFD|drive)/gi).map((part, i) =>
        /^(VFD|drive)$/i.test(part) ? (
          <span key={i} className={styles.noticeDrive}>
            {part}
          </span>
        ) : (
          part
        ),
      )
    : notice;
  return <p className={className}>{content}</p>;
}