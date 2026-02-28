import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const particleChars = ['0', '1', 'a', 'b', 'c', 'd', 'e', 'f', 'x', 'h', 'k', 'z'];

const FinalCTA: React.FC = () => {
    const ctaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Generate some cryptographic characters floating upwards
        const container = document.getElementById('particles-canvas');
        if (!container) return;

        // Clear old particles if any
        container.innerHTML = '';

        for (let i = 0; i < 30; i++) {
            const p = document.createElement('div');
            p.innerText = particleChars[Math.floor(Math.random() * particleChars.length)];
            p.style.position = 'absolute';
            p.style.left = Math.random() * 100 + 'vw';
            p.style.top = Math.random() * 100 + 'vh';
            p.style.color = 'var(--accent-emerald)';
            p.style.fontFamily = 'monospace';
            p.style.fontSize = (Math.random() * 10 + 10) + 'px';
            p.style.opacity = '0';
            p.style.textShadow = '0 0 5px var(--accent-emerald)';
            container.appendChild(p);

            gsap.to(p, {
                y: -100 - (Math.random() * 200),
                opacity: Math.random() * 0.5 + 0.1,
                duration: Math.random() * 5 + 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: Math.random() * 5
            });
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(ctaRef.current,
                { scale: 0.9, opacity: 0 },
                {
                    scale: 1, opacity: 1, duration: 1, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: ctaRef.current,
                        start: 'top 80%'
                    }
                }
            );
        }, ctaRef);

        return () => {
            ctx.revert();
            if (container) container.innerHTML = ''; // Cleanup on unmount
        };
    }, []);

    return (
        <section className="section" style={{ position: 'relative', overflow: 'hidden', padding: '12rem 0' }}>
            <div id="particles-canvas"></div>

            <div className="container text-center" ref={ctaRef} style={{ position: 'relative', zIndex: 10 }}>
                <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                    Ready to prove <span style={{ fontStyle: 'italic', color: 'var(--text-dim)' }}>nothing</span>?
                </h2>
                <p className="mono text-dim mb-8" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                    Integrate Oblivion Protocol today and eliminate GDPR deletion compliance risks forever.
                </p>

                <div className="button-container" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button className="button button-primary" style={{ padding: '1.2rem 3rem', fontSize: '1rem' }}>
                        Start Building
                    </button>
                    <button className="button button-secondary" style={{ padding: '1.2rem 3rem', fontSize: '1rem' }}>
                        View Explorer <ArrowUpRight size={20} style={{ marginLeft: '8px' }} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
