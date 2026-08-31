import { BRAND } from "../utils/constants";

export default function ContactLine() {
  return (
    <div className="contact-line">
      <span className="contact-line__name">{BRAND.agentName}</span>
      <span className="contact-line__divider" aria-hidden="true" />
      <span className="contact-line__detail">{BRAND.contactLine}</span>
    </div>
  );
}
