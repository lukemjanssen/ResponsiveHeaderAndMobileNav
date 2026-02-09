/**
 * 🎓 MobileNav Component
 * 
 * A slide-in navigation panel for mobile/tablet views.
 * Appears from the right side when hamburger menu is clicked.
 * 
 * Props:
 * - isOpen: boolean - controls visibility
 * - onClose: function - callback when close button or overlay is clicked
 * - children: React nodes - the nav content to display
 */

import './MobileNav.css';

export default function MobileNav({ isOpen, onClose, children }) {
  return (
    <>
      {/* 🎓 OVERLAY: Dark backdrop behind the panel */}
      {isOpen && (
        <div 
          className="mobile-nav__overlay" 
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* 🎓 PANEL: The slide-in menu from right */}
      <div 
        className={`mobile-nav ${isOpen ? 'mobile-nav--open' : ''}`}
        aria-hidden={!isOpen}
      >
        <div className="mobile-nav__content">
          {children}
        </div>
      </div>
    </>
  );
}
