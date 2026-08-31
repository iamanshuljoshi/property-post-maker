import { useState } from "react";
import { downloadNodeAsPng } from "../utils/downloadPng";

export default function DownloadButton({ targetRef, disabled, filename }) {
  const [status, setStatus] = useState("idle"); // idle | working | done

  const handleClick = async () => {
    if (disabled || status === "working") return;
    setStatus("working");
    try {
      await downloadNodeAsPng(targetRef.current, filename);
      setStatus("done");
      setTimeout(() => setStatus("idle"), 1800);
    } catch (error) {
      console.error("Could not export creative:", error);
      setStatus("idle");
    }
  };

  const label =
    status === "working"
      ? "Preparing…"
      : status === "done"
        ? "Downloaded"
        : "Download Post";

  return (
    <button
      type="button"
      className="download-button"
      onClick={handleClick}
      disabled={disabled}
      aria-disabled={disabled}
    >
      <svg
        className="download-button__icon"
        width="15"
        height="15"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 1.5v8.2M4.6 6.9 8 10.3l3.4-3.4M2.5 12.8h11"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label}
    </button>
  );
}
