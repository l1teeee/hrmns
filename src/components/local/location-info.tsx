"use client";

import { useEffect, useState } from "react";

const ADDRESS = "85 Av. Nte. #116 San Salvador";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/TyAPREfukLCgGsds9";
const WAZE_URL = "https://ul.waze.com/ul?ll=13.70338983%2C-89.23955141&navigate=yes&zoom=17&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location";
const COPY_STATUS_RESET_MS = 1800;

type CopyStatus = "idle" | "copied" | "failed";

const COPY_TOOLTIP: Record<CopyStatus, string> = {
  idle: "Copiar dirección",
  copied: "Copiado",
  failed: "No se pudo copiar",
};

export function LocationInfo({ onHoldChange }: { onHoldChange: (holding: boolean) => void }) {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), COPY_STATUS_RESET_MS);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <address
      className="local-location"
      onPointerEnter={() => onHoldChange(true)}
      onPointerLeave={() => onHoldChange(false)}
      onFocus={() => onHoldChange(true)}
      onBlur={() => onHoldChange(false)}
    >
      <span className="local-location-label">Ubicación</span>
      <button
        type="button"
        className="local-location-address"
        onClick={copyAddress}
        aria-label={`Copiar dirección: ${ADDRESS}`}
        data-tooltip={COPY_TOOLTIP[copyStatus]}
        data-status={copyStatus === "idle" ? undefined : copyStatus}
      >
        {ADDRESS}
      </button>
      <span className="sr-only" role="status">
        {copyStatus === "idle" ? "" : COPY_TOOLTIP[copyStatus]}
      </span>
      <div className="local-location-actions">
        <a
          className="local-location-action"
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-tooltip="Ir a Google Maps"
          aria-label="Ir a Google Maps"
        >
          Google Maps
        </a>
        <a
          className="local-location-action"
          href={WAZE_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-tooltip="Ir a Waze"
          aria-label="Ir a Waze"
        >
          Waze
        </a>
      </div>
    </address>
  );
}
