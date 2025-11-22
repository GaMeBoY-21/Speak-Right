import React from 'react';
import { Play } from 'lucide-react';

const InputSection = ({ text, setText, onSpeak, isSpeaking }) => {
    return (
        <div className="vintage-card" style={{
            padding: '2rem',
            marginBottom: '2.5rem',
            borderTop: '4px solid var(--color-gold)'
        }}>
            <div style={{ position: 'relative' }}>
                <div style={{
                    position: 'absolute',
                    top: '-30px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--color-charcoal)',
                    padding: '0 1rem',
                    border: '1px solid var(--color-gold)',
                    color: 'var(--color-gold)',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.8rem',
                    letterSpacing: '2px'
                }}>
                    TELEGRAM INPUT
                </div>

                <textarea
                    className="typewriter-input"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type your message here..."
                    style={{
                        width: '100%',
                        minHeight: '180px',
                        padding: '2rem',
                        fontSize: '1.2rem',
                        lineHeight: '1.6',
                        resize: 'none',
                        marginBottom: '2rem',
                        borderRadius: '2px',
                        color: '#333'
                    }}
                />
            </div>

            <button
                onClick={onSpeak}
                disabled={!text.trim()}
                className="brass-btn"
                style={{
                    width: '100%',
                    padding: '1.2rem',
                    fontSize: '1.1rem',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '1rem',
                    opacity: !text.trim() ? 0.6 : 1,
                    cursor: !text.trim() ? 'not-allowed' : 'pointer',
                    borderRadius: '2px'
                }}
            >
                {isSpeaking ? (
                    <>
                        <span>TRANSMITTING...</span>
                    </>
                ) : (
                    <>
                        <Play size={20} fill="currentColor" /> SPEAK
                    </>
                )}
            </button>
        </div>
    );
};

export default InputSection;
