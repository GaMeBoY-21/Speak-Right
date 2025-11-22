import React from 'react';
import { Volume2 } from 'lucide-react';

const Layout = ({ children }) => {
    return (
        <div className="layout-container" style={{
            width: '100vw',
            minHeight: '100vh',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '2rem'
        }}>
            {/* Background Image */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'url(/bg.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: -2,
                filter: 'brightness(0.6) contrast(1.2) sepia(0.3)'
            }} />

            {/* Vignette & Fog Overlay */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%)',
                zIndex: -1,
                pointerEvents: 'none'
            }} />

            {/* Smoke Effects */}
            <div className="smoke-particle" style={{ width: '300px', height: '300px', bottom: '-50px', left: '20%', animationDelay: '0s' }} />
            <div className="smoke-particle" style={{ width: '400px', height: '400px', bottom: '-100px', right: '20%', animationDelay: '4s' }} />

            <header style={{
                textAlign: 'center',
                marginBottom: '3rem',
                position: 'relative',
                zIndex: 2,
                borderBottom: '1px solid var(--color-gold-dim)',
                paddingBottom: '1rem',
                width: '100%',
                maxWidth: '800px'
            }}>
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '0.5rem'
                }}>
                    <Volume2 size={32} color="var(--color-gold)" />
                    <h1 className="gold-text" style={{
                        fontSize: '3rem',
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '4px',
                        textTransform: 'uppercase'
                    }}>SpeakRight</h1>
                </div>
                <p style={{
                    color: 'var(--color-text-muted)',
                    fontFamily: 'var(--font-body)',
                    fontStyle: 'italic',
                    fontSize: '1.1rem',
                    letterSpacing: '1px'
                }}>By Order of the Peaky Blinders</p>
            </header>

            <main style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                maxWidth: '900px'
            }}>
                {children}
            </main>

            <footer style={{
                textAlign: 'center',
                marginTop: 'auto',
                paddingTop: '2rem',
                fontSize: '0.9rem',
                color: 'rgba(255, 255, 255, 0.3)',
                fontFamily: 'var(--font-mono)'
            }}>
                EST. 1919 • BIRMINGHAM
            </footer>
        </div>
    );
};

export default Layout;
