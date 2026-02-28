import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Stats: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dsars, setDsars] = useState(0);
    const targetDsars = 9812734;

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Counter animation
            const obj = { val: 0 };
            gsap.to(obj, {
                val: targetDsars,
                duration: 3,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                },
                onUpdate: () => {
                    setDsars(Math.floor(obj.val));
                }
            });

            // Glitch reveal for container
            gsap.fromTo(containerRef.current,
                { opacity: 0, scale: 0.95, filter: 'blur(10px)' },
                {
                    opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section" style={{ background: 'linear-gradient(180deg, #000 0%, #050a08 100%)', borderTop: '1px solid #111', borderBottom: '1px solid #111' }}>
            <div className="container text-center" ref={containerRef}>
                <h2 className="text-dim mono" style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '2rem' }}>
                    Network State: Compact Contract
                </h2>

                <div className="stats-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '3rem', margin: '4rem 0' }}>

                    <div style={{ textAlign: 'center' }}>
                        <div className="gradient-text" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontFamily: 'var(--font-mono)', fontWeight: 'bold', lineHeight: 1 }}>
                            {dsars.toLocaleString()}
                        </div>
                        <div className="text-dim mono mt-2" style={{ fontSize: '0.9rem' }}>Deletions Verified (WAL LSN)</div>
                    </div>

                    <div className="stats-separator" style={{ width: '1px', background: 'radial-gradient(circle, var(--accent-emerald) 0%, transparent 100%)', opacity: 0.3, alignSelf: 'stretch' }}></div>

                    <div style={{ textAlign: 'center' }}>
                        <div className="gradient-text glow" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontFamily: 'var(--font-mono)', fontWeight: 'bold', lineHeight: 1 }}>
                            0%
                        </div>
                        <div className="text-dim mono mt-2" style={{ fontSize: '0.9rem' }}>Personal Data Stored On-Chain</div>
                    </div>

                    <div className="stats-separator" style={{ width: '1px', background: 'radial-gradient(circle, var(--accent-emerald) 0%, transparent 100%)', opacity: 0.3, alignSelf: 'stretch' }}></div>

                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontFamily: 'var(--font-mono)', fontWeight: 'bold', lineHeight: 1, color: '#fcfcfc' }}>
                            £0
                        </div>
                        <div className="text-dim mono mt-2" style={{ fontSize: '0.9rem' }}>GDPR Non-Compliance Fines</div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Stats;
