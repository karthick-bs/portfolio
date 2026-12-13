import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <p className="eyebrow light">HAVE A PROJECT IN MIND?</p>
          <h2>Let&apos;s build something<br />useful together.</h2>
        </div>
        <Link className="footer-email" href="mailto:karthick.dev.bs@gmail.com">
          karthick.dev.bs@gmail.com <span>↗</span>
        </Link>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Karthick B</span>
        <span>Designed & built with intention.</span>
        <a href="https://linkedin.com/in/karthick-b" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </footer>
  );
}
