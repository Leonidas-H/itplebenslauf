import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.brand}>Lebenslauf</div>
          <nav className={styles.nav}>
            <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
              Next.js Docs
            </a>
            <a href="https://vercel.com/docs" target="_blank" rel="noreferrer">
              Vercel Docs
            </a>
          </nav>
        </header>

        <section className={styles.hero}>
          <h1>Next.js + Vercel deployment is working.</h1>
          <p>
            This is a minimal site scaffolded for Vercel. Push to GitHub and
            Vercel will auto-deploy the latest commit.
          </p>

          <div className={styles.ctas}>
            <a className={styles.primary} href="/api/health">
              Health check
            </a>
            <a
              className={styles.secondary}
              href="https://vercel.com/new"
              target="_blank"
              rel="noreferrer"
            >
              Connect on Vercel
            </a>
          </div>
        </section>

        <footer className={styles.footer}>
          <span className={styles.footerItem}>
            Edit <code>src/app/page.tsx</code>
          </span>
          <span className={styles.footerDivider} aria-hidden="true">
            ·
          </span>
          <a
            className={styles.footerItem}
            href="https://github.com/Leonidas-H/itplebenslauf"
            target="_blank"
            rel="noreferrer"
          >
            GitHub repo
          </a>
        </footer>
      </main>
    </div>
  );
}
