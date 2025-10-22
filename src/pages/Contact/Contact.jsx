import styles from "./Contact.module.css";

export default function Contact({ sections }) {
  return (
    <main className={styles.container}>
      {sections.map((sec, index) => (
        <section key={index} className={styles.section}>
          <h3>{sec.title}</h3>
          <p>{sec.text}</p>
        </section>
      ))}
    </main>
  );
}
