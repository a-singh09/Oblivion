import React from 'react';
import { Hexagon } from 'lucide-react';

const Nav: React.FC = () => {
    return (
        <nav className="nav-header" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            padding: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0))',
            backdropFilter: 'blur(5px)',
            zIndex: 100,
            borderBottom: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#fff' }}>
                <Hexagon className="logo-icon" size={28} color="var(--accent-emerald)" strokeWidth={1.5} />
                <span className="logo-text" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontWeight: 700, letterSpacing: '1px' }}>OBLIVION</span>
            </div>

            <div className="nav-actions-container" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                {['Docs', 'Network', 'Github'].map((label, i) => (
                    <a key={i} href="#" className="nav-menu-link" style={{ color: 'var(--text-dim)', textDecoration: 'none', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.2s' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-main)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}>
                        {label}
                    </a>
                ))}
                <button className="nav-cta-button" style={{
                    background: 'none', border: '1px solid var(--accent-emerald)', color: 'var(--accent-emerald)', padding: '0.5rem 1rem', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s',
                }} onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(0, 255, 136, 0.1)';
                }} onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'none';
                }}>
                    Launch App
                </button>
            </div>
        </nav>
    );
};

export default Nav;
