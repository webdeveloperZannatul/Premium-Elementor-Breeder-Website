import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, Facebook, Instagram, Menu, PawPrint, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { navigationItems, SITE_NAME } from "@/lib/site-content";

function Wordmark() {
  return (
    <Link className="brand-link" to="/" aria-label={`${SITE_NAME} home`}>
      <span className="brand-mark" aria-hidden="true">
        <PawPrint />
      </span>
      <span className="brand-copy">
        <span className="brand-name">{SITE_NAME}</span>
        <span className="brand-descriptor">Thoughtfully raised puppies</span>
      </span>
    </Link>
  );
}

function ApplyButton({ mobile = false }: { mobile?: boolean }) {
  return (
    <Button asChild size={mobile ? "default" : "sm"} className="editorial-button">
      <Link to="/puppies" hash="application">
        Apply for a puppy <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });

  return (
    <>
      <div className="announcement-bar">
        Thoughtful beginnings <span aria-hidden="true">&nbsp;·&nbsp;</span> A lifetime of care
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <Wordmark />
          <nav className="desktop-navigation" aria-label="Main navigation">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                className="navigation-link"
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-action">
            <ApplyButton />
          </div>
          <Button
            className="menu-toggle"
            variant="outline"
            size="icon"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-navigation is-open" aria-label="Mobile navigation">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                className="navigation-link"
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mobile-apply">
              <ApplyButton mobile />
            </div>
          </nav>
        )}
      </header>
    </>
  );
}


function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <div className="footer-brand">
          <Wordmark />
          <p className="footer-intro">
            A thoughtful start, with health, kindness, and a good family fit at the heart of every
            conversation.
          </p>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <nav className="footer-links" aria-label="Footer navigation">
            {navigationItems.map((item) => (
              <Link key={item.label} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer-column">
          <h2>Stay in touch</h2>

          <div
            aria-label="Social media profiles"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "12px",
            }}
          >
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              style={{
                width: "42px",
                height: "42px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: "50%",
                color: "#ffffff",
                backgroundColor: "rgba(255,255,255,0.08)",
                textDecoration: "none",
              }}
            >
              <Instagram size={20} aria-hidden="true" />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              style={{
                width: "42px",
                height: "42px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255,255,255,0.5)",
                borderRadius: "50%",
                color: "#ffffff",
                backgroundColor: "rgba(255,255,255,0.08)",
                textDecoration: "none",
              }}
            >
              <Facebook size={20} aria-hidden="true" />
            </a>
          </div>

          <p
            style={{
              marginTop: "14px",
              color: "#ffffff",
              fontSize: "12px",
              lineHeight: 1.6,
            }}
          >
            Follow us for updates, puppy photos, and more.
          </p>
        </div>
      </div>

      <div
        className="site-container footer-bottom"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "18px 0",
          borderTop: "1px solid rgba(255,255,255,0.25)",
          color: "#ffffff",
          fontSize: "12px",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <span>
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </span>

        <span>Developed by Zannatul.</span>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
