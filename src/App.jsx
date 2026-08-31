import { useMemo, useRef, useState } from "react";
import AppHeader from "./components/AppHeader";
import InputForm from "./components/InputForm";
import PropertyCard from "./components/PropertyCard";
import DownloadButton from "./components/DownloadButton";
import LivePreviewBadge from "./components/LivePreviewBadge";
import { EMPTY_FORM } from "./utils/constants";
import "./styles/app.css";

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM);
  const cardRef = useRef(null);

  const isComplete = useMemo(
    () =>
      form.propertyType.trim() &&
      form.location.trim() &&
      form.price.trim() &&
      form.highlights.trim(),
    [form],
  );

  const filename = useMemo(() => {
    const slug = (form.propertyType || "property-post")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return `${slug || "property-post"}.png`;
  }, [form.propertyType]);

  return (
    <div className="app">
      <AppHeader />

      <div className="shell">
        <section className="shell__panel">
          <InputForm form={form} onChange={setForm} />
        </section>

        <section className="shell__stage">
          <div className="stage__toolbar">
            <div className="stage__toolbar-info">
              <LivePreviewBadge />
              <p className="stage__status">
                {isComplete
                  ? "Ready to publish"
                  : "Fill all four fields to unlock download"}
              </p>
            </div>
            <DownloadButton
              targetRef={cardRef}
              disabled={!isComplete}
              filename={filename}
            />
          </div>

          <div className="stage__canvas">
            <PropertyCard form={form} ref={cardRef} />
          </div>
        </section>
      </div>
    </div>
  );
}
