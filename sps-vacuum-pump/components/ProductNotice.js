import styles from "../styles/Equipement.module.css";

export function ProductNotice({ notice, className }) {
  if (!notice) return null;
  const content = notice.split(/(VFD|Drive|drive)/gi).map((part, i) =>
    /^(VFD|Drive|drive)$/i.test(part) ? (
      <span key={i} className={styles.noticeDrive}>
        {part}
      </span>
    ) : (
      part
    ),
  );
  return <p className={className}>{content}</p>;
}