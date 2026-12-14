import { MapPin, Phone, Mail, ArrowUp, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  return (
    <footer className="mt-24">
      <div className="border-t-2 border-gold bg-navy text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo inverted />
            <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/65">
              Nepal's considered destination for quality electronics, lifestyle products and
              everyday essentials.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-gold transition hover:gap-3"
            >
              Our approach <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-2">
            <FooterColumn
              title="Shop"
              links={[
                { label: "All Products", to: "/shop" },
                { label: "New Arrivals", to: "/shop", search: { newArrival: true } },
                { label: "Best Sellers", to: "/shop", search: { bestSeller: true } },
                { label: "Special Offers", to: "/shop", search: { deals: true } },
              ]}
            />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn
              title="Support"
              links={[
                { label: "Contact Us", to: "/contact" },
                { label: "FAQs", to: "/faq" },
                { label: "Shipping", to: "/shipping-policy" },
                { label: "Returns & Refunds", to: "/return-policy" },
                { label: "Track Order", to: "/track-order" },
              ]}
            />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn
              title="Account"
              links={[
                { label: "My Account", to: "/profile" },
                { label: "My Orders", to: "/profile", search: { tab: "orders" } },
                { label: "Wishlist", to: "/wishlist" },
                { label: "Shopping Cart", to: "/cart" },
                { label: "Login", to: "/login" },
              ]}
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-4 text-xs leading-5 text-primary-foreground/65">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  New Road, Kathmandu, Nepal <span className="opacity-60">(sample)</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                Business phone to be added
              </li>
              <li>
                <a
                  href="mailto:hello@thedigitalpasal.com"
                  className="flex gap-3 break-all transition hover:text-primary-foreground"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  hello@thedigitalpasal.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 text-[11px] text-primary-foreground/50 sm:flex-row">
            <p>© 2026 The Digital Pasal. Frontend demonstration.</p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <Link to="/privacy-policy" className="transition hover:text-primary-foreground">
                Privacy
              </Link>
              <Link to="/terms" className="transition hover:text-primary-foreground">
                Terms
              </Link>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-1.5 font-semibold text-primary-foreground/70 transition hover:text-gold"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; to: string; search?: Record<string, unknown> }>;
}) {
  return (
    <div>
      <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">{title}</h3>
      <ul className="mt-5 space-y-3.5 text-xs text-primary-foreground/65">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              search={link.search ?? {}}
              className="transition hover:pl-1 hover:text-primary-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
