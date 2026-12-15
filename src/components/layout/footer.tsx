import Link from "next/link";
import {
  CURRENT_PORTFOLIO_VERSION,
  PORTFOLIO_REPO_URL,
} from "@/lib/portfolio-version";
import {
  contactEmail,
  contactMailtoUrl,
  githubUrl,
  linkedinUrl,
} from "@/lib/site-config";

const nav = [
  { href: "/", label: "Index" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const policies = [
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/refund-policy", label: "Refund" },
  { href: "/terms-of-service", label: "Terms" },
  { href: "/delivery-policy", label: "Delivery" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

const link = "text-foreground underline-offset-4 hover:underline";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-4xl border-t border-border px-6 py-10 font-mono text-xs text-muted-foreground">
      <p className="mb-4 flex flex-wrap gap-x-5 gap-y-2">
        <a href={contactMailtoUrl} className="text-sm text-foreground underline underline-offset-4">
          {contactEmail}
        </a>
        <a href={githubUrl} target="_blank" rel="noreferrer noopener" className={link}>
          GitHub
        </a>
        <a href={linkedinUrl} target="_blank" rel="noreferrer noopener" className={link}>
          LinkedIn
        </a>
      </p>
      <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-2">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className={link}>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {policies.map((item) => (
          <Link key={item.href} href={item.href} className="hover:underline">
            {item.label}
          </Link>
        ))}
      </div>
      <p className="mt-6">
        © {new Date().getFullYear()} Daniel Hachac Salas ·{" "}
        <Link
          href={`${PORTFOLIO_REPO_URL}/releases/latest`}
          target="_blank"
          rel="noreferrer noopener"
          className="hover:underline"
        >
          v{CURRENT_PORTFOLIO_VERSION}
        </Link>
      </p>
    </footer>
  );
}
