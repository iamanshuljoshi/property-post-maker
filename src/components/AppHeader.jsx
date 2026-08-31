import { BRAND } from "../utils/constants";

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__brand">
        <span className="app-header__mark">{BRAND.monogram}</span>
        <div className="app-header__word">
          <span className="app-header__product">Creative Studio</span>
          <span className="app-header__by">by {BRAND.agencyName}</span>
        </div>
      </div>
      <p className="app-header__tagline">Listing creatives, ready in seconds</p>
    </header>
  );
}
