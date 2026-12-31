'use client';

import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const PALETTE = [
  { code: '14-4812', name: 'Aqua Splash', hex: '#84CFD1' },
  { code: '19-4055', name: 'Galaxy Blue', hex: '#2B4D7D' },
  { code: '15-3909', name: 'Cosmic Sky', hex: '#AAABC4' },
  { code: '17-3926', name: 'Troposphere', hex: '#74859D' },
  { code: '17-1708', name: 'Moonscape', hex: '#74606C' },
  { code: '18-3025', name: 'Striking Purple', hex: '#924E87' },
  { code: '16-2614', name: 'Moonlite Mauve', hex: '#D28FAF' },
  { code: '18-1856', name: 'Virtual Pink', hex: '#C6174D' },
];

export default function StudioFooter() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyHex = async (code: string, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1500);
    } catch {
      // Ignore when clipboard is unavailable.
    }
  };

  return (
    <footer className="minimal-footer">
      <div className="container">
        <div className="footer-editorial-top">
          <div className="footer-studio-info">
            <Link href="/" className="logo">
              <span className="logo-mark" aria-hidden="true">AS</span>
              <span>Aangi Shah</span>
            </Link>
            <p>Product design grounded in software engineering</p>
          </div>
          <div className="footer-navigation">
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/experience">Experience</Link>
            <Link href="/visual-design">Visual design</Link>
          </div>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/aangishah969/" target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <a href="https://github.com/aangi969" target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={16} strokeWidth={1.5} />
            </a>
            <Link href="/contact">
              Contact <ArrowUpRight size={16} strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className="footer-palette-strip" aria-label="Portfolio Pantone TCX colour palette">
          <div className="footer-pantone-chips">
            {PALETTE.map((c) => {
              const isCopied = copiedCode === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  className="pantone-card-mini"
                  title={`Copy ${c.name} (${c.hex})`}
                  onClick={() => copyHex(c.code, c.hex)}
                >
                  <div className="pantone-card-swatch" style={{ backgroundColor: c.hex }} />
                  <div className="pantone-card-meta">
                    <span className="pantone-card-code">{isCopied ? 'Copied' : c.code}</span>
                    <span className="pantone-card-name">
                      {isCopied ? (
                        <span className="pantone-copied-inline">
                          <Check size={12} strokeWidth={1.5} /> {c.hex}
                        </span>
                      ) : (
                        c.name
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="footer-editorial-bottom">
          <span className="tabular">© 2026 Aangi Shah · Anand, Gujarat</span>
          <button
            type="button"
            className="back-to-top-btn"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              })
            }
          >
            Back to top <ArrowUp size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
