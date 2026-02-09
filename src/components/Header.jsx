import { useState } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileNav from "./MobileNav";
import shoppingBagIcon from "../assets/icons/shopping-bag.svg";
import menuIcon from "../assets/icons/menu.svg";
import closeIcon from "../assets/icons/close.svg";
import "./Header.css";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      <Logo />

      {/* 🎓 Desktop navigation - visible on desktop only */}
      <nav className="header__nav">
        <NavLinks isMobile={false} />
      </nav>

      {/* 🎓 Shopping cart button */}
      <button className="header__cart" aria-label="View shopping cart">
        <img src={shoppingBagIcon} alt="" />
      </button>

      {/* 🎓 Hamburger menu button - visible on mobile/tablet only */}
      <button onClick={() => setIsMobileMenuOpen(true)} className="header__menu-btn" aria-label="Open navigation menu">
        <img src={menuIcon} alt="" />
      </button>

      {/* 🎓 Mobile navigation panel */}
      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
        <Logo />
        <button
          className="mobile-nav__close-btn"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close navigation menu"
        >
          <img src={closeIcon} alt="" />
        </button>

        {/* 🎓 Mobile navigation - vertical layout */}
        <NavLinks isMobile={true} />
      </MobileNav>
    </header>
  );
}
