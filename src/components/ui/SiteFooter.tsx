import { Link } from "next-view-transitions";
import { navLinks } from "./navLinks";

// Canonical channels. The editable siteSettings socials surface on the home page.
const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/unswcompengsoc/" },
  { label: "Discord", href: "https://discord.gg/DHFDcaNgSH" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <nav aria-label="Footer">
          <ul role="list">
            {navLinks.map(({ href, label }) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <ul role="list">
          {SOCIALS.map(({ label, href }) => (
            <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
          ))}
        </ul>
        <small>© 2026 UNSW Computer Engineering Society</small>
      </div>
    </footer>
  );
}
