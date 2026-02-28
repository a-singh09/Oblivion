import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CodeBlock = ({ code }: { code: string, language: string }) => (
    <div className="code-block-container" style={{ background: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px', padding: '1.5rem', textAlign: 'left', marginTop: '1.5rem', overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }}></div>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }}></div>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }}></div>
        </div>
        <pre className="how-it-works-code" style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#a0a0a0', overflowX: 'auto' }}>
            <code>{code}</code>
        </pre>
    </div>
);

const HowItWorks: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const steps = gsap.utils.toArray('.step-card');

            steps.forEach((step: any) => {
                gsap.fromTo(step,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: step,
                            start: "top 80%",
                        }
                    }
                );
            });

            // Decorator line animation
            gsap.fromTo('.timeline-line',
                { height: 0 },
                {
                    height: '100%',
                    ease: "none",
                    scrollTrigger: {
                        trigger: '.steps-container',
                        start: "top 50%",
                        end: "bottom 50%",
                        scrub: true
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="section" ref={containerRef} id="how-it-works" style={{ background: '#030303' }}>
            <div className="container">
                <h2 className="text-center mb-8" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                    How it works. <br /><span className="gradient-text" style={{ fontStyle: 'italic' }}>Trust the math.</span>
                </h2>

                <div className="steps-container" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '4rem', maxWidth: '800px', margin: '0 auto' }}>

                    <div className="timeline-line-container" style={{ position: 'absolute', left: '24px', top: '0', bottom: '0', width: '2px', background: '#111', zIndex: 0 }}>
                        <div className="timeline-line" style={{ width: '100%', background: 'linear-gradient(to bottom, var(--accent-emerald), var(--accent-teal))', filter: 'drop-shadow(0 0 5px var(--accent-emerald))' }}></div>
                    </div>

                    {[
                        {
                            title: "Register Intent",
                            desc: "Anchor a cryptographic fingerprint on-chain before the DB deletion runs.",
                            code: `// Express.js Route
await oblivion.registerIntent({ 
  table: "users", 
  primaryKey: userId, 
  dsarRequestId: dsarId 
});`
                        },
                        {
                            title: "Standard Deletion",
                            desc: "Run your existing DELETE query. Our CDC Agent watches your PostgreSQL WAL (Write-Ahead Log) securely.",
                            code: `// Your existing code remains unchanged
await db.query(
  "DELETE FROM users WHERE id = $1", 
  [userId]
);`
                        },
                        {
                            title: "Generate Proof",
                            desc: "Agent matches the WAL event and submits a Midnight ZK proof. A public verification URL is generated.",
                            code: `// Regulator visits verifiable URL:
{
  "verified": true,
  "midnightBlock": "1234567",
  "txHash": "0xabc123..."
}`
                        }
                    ].map((step, idx) => (
                        <div key={idx} className="step-card" style={{ display: 'flex', gap: '2rem', position: 'relative', zIndex: 1 }}>
                            <div className="step-circle" style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#000', border: '2px solid var(--accent-emerald)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontWeight: 'bold', flexShrink: 0, zIndex: 2, boxShadow: '0 0 15px rgba(0,255,136,0.3)' }}>
                                {idx + 1}
                            </div>
                            <div className="step-content" style={{ flex: 1, minWidth: 0, paddingTop: '0.5rem' }}>
                                <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{step.title}</h3>
                                <p className="text-dim mono" style={{ fontSize: '0.95rem' }}>{step.desc}</p>
                                <CodeBlock code={step.code} language="javascript" />
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
