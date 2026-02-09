import "./Navlinks.css";

export default function NavLinks({isMobile = false}) {
  const MOCK_NAV_LINKS = [
    {
      id: 1,
      label: "Shop All",
    },
    {
      id: 2,
      label: "Latest Arrivals",
    },
  ];

  return (
    <nav className="nav-links">
      <ul className={`nav-links__list ${isMobile ? 'nav-links__list--mobile' : ''}`} role="list">
        {MOCK_NAV_LINKS.map(link => (
          <li key={link.id} className="nav-links__item">
            <a href="#" className="nav-links__link">{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
