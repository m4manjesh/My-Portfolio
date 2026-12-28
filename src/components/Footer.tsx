import { profile } from '../data/content';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <a className="slide-fill" href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
