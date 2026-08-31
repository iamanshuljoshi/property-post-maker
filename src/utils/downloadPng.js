import { toPng } from "html-to-image";

// Renders the given DOM node to a high-resolution PNG and triggers a download.
export async function downloadNodeAsPng(node, filename) {
  if (!node) return;

  const dataUrl = await toPng(node, {
    pixelRatio: 3,
    cacheBust: true,
    backgroundColor: "#14181c",
  });

  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}
