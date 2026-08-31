import { forwardRef } from "react";
import BrandStrip from "./BrandStrip";
import ContactLine from "./ContactLine";
import { parseHighlights } from "../utils/constants";

const PropertyCard = forwardRef(function PropertyCard({ form }, ref) {
  const highlights = parseHighlights(form.highlights);
  const hasType = Boolean(form.propertyType.trim());
  const hasPrice = Boolean(form.price.trim());
  const hasLocation = Boolean(form.location.trim());
  const hasHighlights = highlights.length > 0;

  return (
    <div className="creative" ref={ref}>
      <div className="creative__frame">
        <BrandStrip />

        <div className="creative__body">
          <p
            className={`creative__type${hasType ? "" : " is-placeholder"}`}
          >
            {hasType ? form.propertyType : "Property & type"}
          </p>

          <p
            className={`creative__price${hasPrice ? "" : " is-placeholder"}`}
          >
            {hasPrice ? form.price : "Price on request"}
          </p>

          <div
            className={`creative__location${hasLocation ? "" : " is-placeholder"}`}
          >
            <span className="creative__location-mark" aria-hidden="true" />
            <span className="creative__location-text">
              {hasLocation ? form.location : "Location"}
            </span>
          </div>

          {hasHighlights ? (
            <ul className="creative__highlights">
              {highlights.map((item, index) => (
                <li key={`${item}-${index}`} className="creative__highlight">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="creative__highlights creative__highlights--empty">
              {["Highlight", "Highlight", "Highlight"].map((item, index) => (
                <li
                  key={index}
                  className="creative__highlight creative__highlight--placeholder"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <ContactLine />
      </div>
    </div>
  );
});

export default PropertyCard;
