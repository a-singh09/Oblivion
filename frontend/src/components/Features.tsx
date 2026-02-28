import React, { useEffect, useRef } from 'react';
import { ShieldAlert, Fingerprint, Database, Link2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const featureData = [
    {
        title: "Zero Knowledge Proofs",
        desc: "Personal data never touches the blockchain. Only commitment hashes are stored, ensuring absolute mathematical privacy for the user.",
        icon: <Fingerprint size={28} color="var(--accent-emerald)" />
    },
    {
        title: "Immutable Evidence",
        desc: "Replaces screenshots and fragile log files. Deletion proofs are stored on Midnight Network permanently, creating an unforgeable record.",
        icon: <ShieldAlert size={28} color="var(--accent-emerald)" />
    },
    {
        title: "No Code Changes",
        desc: "Plug-and-play SDK. Execute your standard DELETE queries. Our CDC agent transparently watches PostgreSQL WAL for deletions.",
        icon: <Database size={28} color="var(--accent-emerald)" />
    },
    {
        title: "Public Verifier",
        desc: "Generate Deletion Certificates with public URLs. Regulators verify compliance without authentication, replacing trust with math.",
        icon: <Link2 size={28} color="var(--accent-emerald)" />
    }
];

const Features: React.FC = () => {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.feature-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "back.out(1.5)",
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 75%",
                    }
                }
            );
        }, gridRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section" id="features">
            <div className="container">
                <h2 className="text-center mb-8" style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', marginBottom: '4rem' }}>
                    Uncompromising <span className="gradient-text">Architecture.</span>
                </h2>

                <div
                    ref={gridRef}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '2rem'
                    }}
                >
                    {featureData.map((feature, i) => (
                        <div
                            key={i}
                            className="feature-card"
                            style={{
                                background: '#080808',
                                border: '1px solid #1a1a1a',
                                padding: '2.5rem',
                                borderRadius: '8px',
                                transition: 'all 0.3s ease',
                                cursor: 'default'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = 'rgba(0, 255, 136, 0.4)';
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 255, 136, 0.05)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#1a1a1a';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div style={{
                                width: '60px', height: '60px',
                                background: 'rgba(0, 255, 136, 0.05)',
                                borderRadius: '12px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                marginBottom: '1.5rem',
                                border: '1px solid rgba(0, 255, 136, 0.1)'
                            }}>
                                {feature.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                            <p className="text-dim mono" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
