"use client";

import { useState } from "react";

export function ReportingSheet() {
  const [automated, setAutomated] = useState(true);
  return (
    <div className="reporting-sheet">
      <div className="sheet-heading">
        <span className="sheet-name">A better daily report</span>
        <span className="sheet-symbol" aria-hidden="true">
          ↗
        </span>
      </div>
      <div
        className="sheet-tabs"
        role="group"
        aria-label="Compare reporting workflows"
      >
        <button
          type="button"
          aria-pressed={!automated}
          onClick={() => setAutomated(false)}
        >
          Before automation
        </button>
        <button
          type="button"
          aria-pressed={automated}
          onClick={() => setAutomated(true)}
        >
          With Power Query
        </button>
      </div>
      <div className="sheet-result" aria-live="polite">
        <span className="sheet-number">
          {automated ? "5" : "180"}
          <span>min</span>
        </span>
        <span className="sheet-result-label">
          {automated
            ? "to prepare the daily report"
            : "of manual reporting work"}
        </span>
      </div>
      <div
        className={`minute-grid ${automated ? "is-automated" : ""}`}
        aria-hidden="true"
      >
        {Array.from({ length: 180 }, (_, i) => (
          <span key={i} className={i < 5 ? "minute-used" : ""} />
        ))}
      </div>
      <div className="sheet-legend">
        <span>
          <i className="legend-used" /> Reporting time
        </span>
        <span>
          <i /> Time reclaimed
        </span>
      </div>
      <p className="sheet-note">
        Each square is one minute of the original 3-hour process.
      </p>
      <div className="sheet-bottom">
        <span>WWTT reporting automation</span>
        <span>Excel + Power Query</span>
      </div>
      <p className="sheet-source">
        Process illustration. Approximate timings from my internship.
      </p>
    </div>
  );
}
