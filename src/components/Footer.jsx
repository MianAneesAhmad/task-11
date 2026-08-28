const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-mark">
          <span className="bracket">[</span>MA<span className="bracket">]</span>
        </p>
        <p className="footer-text">
          Built with React &amp; deployed on Netlify · © {YEAR} Mian Anees Ahmad
        </p>
        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
