'use client';

import { ArrowUp, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const PALETTE = [
  {code:'14-4812',name:'Aqua Splash',hex:'#84CFD1'},
  {code:'19-4055',name:'Galaxy Blue',hex:'#2B4D7D'},
  {code:'15-3909',name:'Cosmic Sky',hex:'#AAABC4'},
  {code:'17-3926',name:'Troposphere',hex:'#74859D'},
  {code:'17-1708',name:'Moonscape',hex:'#74606C'},
  {code:'18-3025',name:'Striking Purple',hex:'#924E87'},
  {code:'16-2614',name:'Moonlite Mauve',hex:'#D28FAF'},
  {code:'18-1856',name:'Virtual Pink',hex:'#C6174D'},
];

export default function StudioFooter() {
  return (
    <footer className="minimal-footer">
      <div className="container footer-editorial">
        <div className="footer-editorial-top">
          <div className="footer-studio-info">
            <Link href="/" className="logo"><span className="logo-mark" aria-hidden="true">AS</span><span>Aangi Shah</span></Link>
            <p>Thoughtful design, grounded in technology.</p>
          </div>
          <div className="footer-navigation">
            <Link href="/work">Work</Link><Link href="/about">About</Link><Link href="/experience">Experience</Link><Link href="/visual-design">Visual design</Link>
          </div>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/aangishah969/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
            <a href="https://github.com/aangi969" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
            <Link href="/contact">Contact <ArrowUpRight size={14}/></Link>
          </div>
        </div>
        <div className="footer-editorial-bottom">
          <span>© 2026 Aangi Shah · Built with care.</span>
          <div className="footer-palette-mini" aria-label="Portfolio colour palette">
            {PALETTE.map(c=><span key={c.name} title={`${c.name} · ${c.hex}`} style={{backgroundColor:c.hex}} />)}
          </div>
          <button type="button" className="back-to-top-btn" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}>Back to top <ArrowUp size={15}/></button>
        </div>
      </div>
    </footer>
  );
}
