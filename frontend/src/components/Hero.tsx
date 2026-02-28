import React, { useEffect, useRef } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const headlineRef = useRef<HTMLHeadingElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const scribbleRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Badge reveal
            tl.fromTo('.hero-badge',
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
            );

            // Headline characters reveal - simulated glitch/typing effect
            if (headlineRef.current) {
                // We'll just do a nice staggered fade up for now, could be enhanced
                tl.fromTo(
                    headlineRef.current.children,
                    { y: 40, opacity: 0, rotateX: -20 },
                    { y: 0, opacity: 1, rotateX: 0, stagger: 0.1, duration: 0.8, ease: 'back.out(1.7)' },
                    "-=0.4"
                );
            }

            // Scribble animation
            if (scribbleRef.current) {
                const length = scribbleRef.current.getTotalLength();
                gsap.set(scribbleRef.current, { strokeDasharray: length, strokeDashoffset: length });
                tl.to(scribbleRef.current, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, "-=0.2");
            }

            tl.fromTo(subtextRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
                "-=0.6"
            );

            tl.fromTo(ctaRef.current?.children || [],
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out' },
                "-=0.4"
            );

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section hero-section" ref={containerRef} style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '8rem' }}>
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div className="text-center">
                    <div className="badge hero-badge mb-4">
                        <span className="badge-dot"></span> Midnight Preview Network
                    </div>

                    <h1 ref={headlineRef} style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', letterSpacing: '-0.02em', marginBottom: '2rem' }}>
                        <span style={{ display: 'inline-block' }}>Proof</span>{' '}
                        <span style={{ display: 'inline-block' }}>of</span>{' '}
                        <span style={{ display: 'inline-block', position: 'relative' }}>
                            <i style={{ fontStyle: 'italic', fontWeight: 400 }}>Deletion</i>
                            <svg width="100%" height="30" viewBox="0 0 300 30" style={{ position: 'absolute', bottom: '-10px', left: 0, overflow: 'visible' }}>
                                <path
                                    ref={scribbleRef}
                                    d="M5,20 Q50,0 150,15 T295,20"
                                    fill="none"
                                    stroke="var(--accent-emerald)"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    style={{ filter: 'drop-shadow(0 0 8px rgba(0, 255, 136, 0.5))' }}
                                />
                            </svg>
                        </span>
                    </h1>

                    <p ref={subtextRef} className="mono text-dim mb-8" style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
                        Oblivion Protocol generates mathematically verifiable, tamper-proof evidence that a specific personal data record was <span style={{ color: 'var(--text-main)' }}>permanently erased</span>. Replaces trust with math.
                    </p>

                    <div ref={ctaRef} className="button-container" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <button className="button button-primary">
                            Read Docs <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                        </button>
                        <button className="button button-secondary">
                            <Terminal size={18} style={{ marginRight: '8px' }} /> npm install @oblivion/sdk
                        </button>
                    </div>
                </div>
            </div>

            {/* Background radial gradient */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '80vw',
                height: '80vw',
                background: 'radial-gradient(circle, rgba(0, 255, 136, 0.03) 0%, rgba(0,0,0,0) 70%)',
                pointerEvents: 'none',
                zIndex: 0
            }}></div>
        </section>
    );
};

export default Hero;
