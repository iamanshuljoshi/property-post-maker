import { BRAND } from "../utils/constants";

export default function BrandStrip() {
  return (
    <div className="brand-strip">
      <div className="brand-strip__mark">{BRAND.monogram}</div>
      <div className="brand-strip__word">
        <span className="brand-strip__name">{BRAND.agencyName}</span>
        <span className="brand-strip__tag">Curated listings</span>
      </div>
    </div>
  );
}
