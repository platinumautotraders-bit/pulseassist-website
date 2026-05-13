import Link from "next/link";
import GradientDivider from "./GradientDivider";

const productLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Docs", href: "/docs" },
];

const useCaseLinks = [
  { label: "Companion", href: "/use-cases/companion" },
  { label: "Business", href: "/use-cases/business" },
  { label: "Developer", href: "/use-cases/developer" },
  { label: "Creator", href: "/use-cases/creator" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3
        className="mb-4 text-xs font-semibold uppercase"
        style={{
          letterSpacing: "0.08em",
          color: "var(--text-muted)",
        }}
      >
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm transition-colors hover:text-[var(--text-bright)]"
              style={{ color: "var(--text-secondary)" }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MarketingFooter() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "var(--bg-void)" }}>
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2.5">
              <img
                src="/icons/icon-192x192.png"
                alt=""
                aria-hidden="true"
                className="h-7 w-7"
              />
              <span
                className="text-lg font-semibold tracking-tight"
                style={{
                  fontFamily: "var(--font-space-grotesk)",
                  color: "var(--text-bright)",
                }}
              >
                PulseAssist
              </span>
              <span
                className="block size-1 rounded-full"
                style={{
                  backgroundColor: "var(--mk-accent)",
                  boxShadow: "0 0 6px var(--mk-accent-glow)",
                }}
              />
            </div>
            <p
              className="mt-3 max-w-[200px] text-sm leading-relaxed"
              style={{ color: "var(--text-muted)" }}
            >
              An autonomous AI that develops its own personality and evolves to
              serve you.
            </p>
          </div>

          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Use Cases" links={useCaseLinks} />
          <FooterColumn title="Company" links={companyLinks} />
        </div>

        <div className="mt-14">
          <GradientDivider />
          <div
            className="mt-6 flex flex-col items-center justify-between gap-3 text-xs sm:flex-row"
            style={{ color: "var(--text-muted)" }}
          >
            <span>&copy; {year} PulseAssist. All rights reserved.</span>
            <span>Built with privacy in mind.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
