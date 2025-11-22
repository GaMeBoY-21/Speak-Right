import React from 'react';
import { BookOpen, PlayCircle } from 'lucide-react';

const DisplaySection = ({ phoneticData, loading }) => {
    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-gold)', fontFamily: 'var(--font-mono)', letterSpacing: '2px' }}>
                CONSULTING ARCHIVES...
            </div>
        );
    }

    if (!phoneticData) return null;

    return (
        <div className="vintage-card" style={{
            marginTop: '2rem',
            padding: '2rem',
            borderLeft: '4px solid var(--color-gold)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <BookOpen size={24} color="var(--color-gold)" />
                <h3 className="gold-text" style={{
                    fontSize: '1.2rem',
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '2px'
                }}>LEXICON ENTRY</h3>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                <h2 style={{
                    fontSize: '3.5rem',
                    fontFamily: 'var(--font-body)',
                    color: 'var(--color-text-main)',
                    textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                }}>
                    {phoneticData.word}
                </h2>
                {phoneticData.phonetic && (
                    <span style={{
                        fontSize: '1.5rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--color-gold)',
                        border: '1px solid var(--color-gold-dim)',
                        padding: '0.5rem 1rem',
                        background: 'rgba(0,0,0,0.3)'
                    }}>
                        {phoneticData.phonetic}
                    </span>
                )}
            </div>

            {phoneticData.audio && (
                <button
                    onClick={() => new Audio(phoneticData.audio).play()}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '1rem',
                        background: 'transparent',
                        border: '1px solid var(--color-gold)',
                        color: 'var(--color-gold)',
                        padding: '0.8rem 1.5rem',
                        fontFamily: 'var(--font-heading)',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => {
                        e.target.style.background = 'var(--color-gold)';
                        e.target.style.color = '#1a1a1a';
                    }}
                    onMouseOut={(e) => {
                        e.target.style.background = 'transparent';
                        e.target.style.color = 'var(--color-gold)';
                    }}
                >
                    <PlayCircle size={20} /> PLAY RECORDING
                </button>
            )}

            {phoneticData.meanings && phoneticData.meanings.length > 0 && (
                <div style={{ marginTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                    {phoneticData.meanings.slice(0, 2).map((meaning, idx) => (
                        <div key={idx} style={{ marginBottom: '2rem' }}>
                            <span style={{
                                textTransform: 'uppercase',
                                fontSize: '0.8rem',
                                fontFamily: 'var(--font-mono)',
                                color: 'var(--color-text-muted)',
                                letterSpacing: '2px',
                                display: 'block',
                                marginBottom: '0.5rem'
                            }}>
                                {meaning.partOfSpeech}
                            </span>
                            <p style={{
                                lineHeight: '1.8',
                                fontSize: '1.1rem',
                                fontFamily: 'var(--font-body)',
                                color: '#d0d0d0'
                            }}>
                                {meaning.definitions[0].definition}
                            </p>
                            {meaning.definitions[0].example && (
                                <p style={{
                                    marginTop: '0.8rem',
                                    fontStyle: 'italic',
                                    color: 'var(--color-gold-dim)',
                                    fontSize: '1rem',
                                    fontFamily: 'var(--font-body)',
                                    borderLeft: '2px solid var(--color-gold-dim)',
                                    paddingLeft: '1rem'
                                }}>
                                    "{meaning.definitions[0].example}"
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DisplaySection;
