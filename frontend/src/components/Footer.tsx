import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ borderTop: '1px solid #1a1a1a', padding: '4rem 0 2rem 0', background: '#000' }}>
            <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '2rem', alignItems: 'flex-start' }}>

                <div style={{ maxWidth: '300px' }}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 700, letterSpacing: '1px', marginBottom: '1rem' }}>OBLIVION</div>
                    <p className="text-dim mono" style={{ fontSize: '0.8rem', lineHeight: 1.6 }}>
                        Cryptographic, independently verifiable proof that personal data has been securely and permanently deleted.
                    </p>
                </div>

                <div className="footer-links-container" style={{ display: 'flex', gap: '4rem' }}>
                    <div>
                        <h4 className="mono text-dim" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>PROTOCOL</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {['Features', 'Documentation', 'SDK Reference', 'Security'].map((l, i) => (
                                <li key={i} style={{ marginBottom: '0.5rem' }}>
                                    <a href="#" style={{ color: '#aaa', textDecoration: 'none', fontSize: '0.9rem' }}>{l}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="mono text-dim" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>NETWORK</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {['Explorer (Testnet)', 'Midnight', 'Node Status'].map((l, i) => (
                                <li key={i} style={{ marginBottom: '0.5rem' }}>
                                    <a href="#" style={{ color: '#aaa', textDecoration: 'none', fontSize: '0.9rem' }}>{l}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>

            <div className="container mt-4" style={{ borderTop: '1px solid #111', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                <p className="text-dim mono" style={{ fontSize: '0.8rem' }}>&copy; {new Date().getFullYear()} Oblivion Protocol. MIT License.</p>
                <p className="text-dim mono" style={{ fontSize: '0.8rem' }}>Built on Midnight Network. Powered by ZK.</p>
            </div>
        </footer>
    );
};

export default Footer;
