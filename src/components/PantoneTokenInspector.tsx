'use client';

import { Check, Copy } from 'lucide-react';
import React, { useState } from 'react';

interface PantoneToken {
  code: string;
  name: string;
  token: string;
  hex: string;
  onSwatch: string;
  usage: string;
  contrast: string;
}

const TOKENS: PantoneToken[] = [
  {
    code: '19-4055 TCX',
    name: 'Galaxy Blue',
    token: '--accent',
    hex: '#2B4D7D',
    onSwatch: '#F7F4EE',
    usage: 'Primary actions, active tabs, and focus rings',
    contrast: '8.3:1 on paper',
  },
  {
    code: '14-4812 TCX',
    name: 'Aqua Splash',
    token: '--pantone-aqua-splash',
    hex: '#84CFD1',
    onSwatch: '#1F1B16',
    usage: 'Progress highlights and chart accents on ink',
    contrast: '11.4:1 with ink text',
  },
  {
    code: '18-3025 TCX',
    name: 'Striking Purple',
    token: '--pantone-striking-purple',
    hex: '#924E87',
    onSwatch: '#F7F4EE',
    usage: 'Workspace states and Kanban column headers',
    contrast: '6.2:1 on paper',
  },
  {
    code: '18-1856 TCX',
    name: 'Virtual Pink',
    token: '--pantone-virtual-pink',
    hex: '#C6174D',
    onSwatch: '#F7F4EE',
    usage: 'Rider insurance alerts and goal markers',
    contrast: '5.5:1 on paper',
  },
];

export default function PantoneTokenInspector() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedHex, setCopiedHex] = useState(false);

  const active = TOKENS[selectedIndex];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.hex);
      setCopiedHex(true);
      setTimeout(() => setCopiedHex(false), 1600);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <div className="token-inspector" aria-label="Interactive Pantone design token inspector">
      <div className="token-inspector-head">
        <span className="token-inspector-title">Design-to-code token map</span>
        <span className="token-inspector-meta tabular">{active.contrast}</span>
      </div>

      <div className="token-swatch-row" role="tablist" aria-label="Pantone color tokens">
        {TOKENS.map((item, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={item.code}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`token-swatch-btn ${isSelected ? 'active' : ''}`}
              onClick={() => {
                setSelectedIndex(idx);
                setCopiedHex(false);
              }}
            >
              <span className="token-swatch-chip" style={{ backgroundColor: item.hex }} aria-hidden="true" />
              <span className="token-swatch-label">
                <span className="token-swatch-name">{item.name}</span>
                <span className="token-swatch-code tabular">{item.hex}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="token-preview-panel" role="tabpanel">
        <div className="token-preview-sample">
          <button
            type="button"
            className="token-sample-pill"
            style={{ backgroundColor: active.hex, color: active.onSwatch }}
            onClick={handleCopy}
            title="Copy hex value"
          >
            <span>{active.name}</span>
            <span className="token-sample-hex tabular">
              {copiedHex ? (
                <>
                  <Check size={14} strokeWidth={1.5} /> Copied
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.5} /> {active.hex}
                </>
              )}
            </span>
          </button>
          <span className="token-sample-var tabular">{active.token}: {active.hex};</span>
        </div>
        <p className="token-preview-usage">
          <span className="tabular">{active.code}</span> — {active.usage}
        </p>
      </div>
    </div>
  );
}
