import React from 'react';
import { Mic, MicOff, CheckCircle, XCircle } from 'lucide-react';

const Recorder = ({ isRecording, onToggleRecording, transcript, accuracy }) => {
    return (
        <div className="vintage-card" style={{
            marginTop: '2rem',
            textAlign: 'center',
            padding: '3rem',
            position: 'relative',
            background: 'linear-gradient(to bottom, rgba(30,30,30,0.9), rgba(10,10,10,0.95))'
        }}>
            <h3 className="gold-text" style={{
                marginBottom: '2.5rem',
                fontSize: '1.5rem',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '3px'
            }}>
                VOICE TEST
            </h3>

            <div style={{ position: 'relative', display: 'inline-block' }}>
                {/* Vintage Mic Stand Effect */}
                <div style={{
                    position: 'absolute',
                    bottom: '-20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '4px',
                    height: '40px',
                    background: '#444'
                }} />

                <button
                    onClick={onToggleRecording}
                    style={{
                        width: '80px',
                        height: '120px',
                        borderRadius: '40px',
                        background: isRecording
                            ? 'radial-gradient(circle, #b91c1c 0%, #7f1d1d 100%)'
                            : 'linear-gradient(90deg, #333 0%, #555 50%, #333 100%)',
                        border: '4px solid #888',
                        boxShadow: isRecording
                            ? '0 0 20px rgba(185, 28, 28, 0.6)'
                            : '0 5px 15px rgba(0,0,0,0.5)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'relative',
                        zIndex: 2,
                        transition: 'all 0.3s'
                    }}
                >
                    {/* Mic Mesh Texture */}
                    <div style={{
                        position: 'absolute',
                        top: '10px', left: '10px', right: '10px', bottom: '10px',
                        borderRadius: '30px',
                        background: 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)',
                        pointerEvents: 'none'
                    }} />

                    {isRecording ? <MicOff size={32} color="white" /> : <Mic size={32} color="#ccc" />}
                </button>
            </div>

            <p style={{
                marginTop: '3rem',
                color: isRecording ? '#ef4444' : 'var(--color-text-muted)',
                fontFamily: 'var(--font-mono)',
                fontSize: '1rem',
                letterSpacing: '1px'
            }}>
                {isRecording ? 'RECORDING IN PROGRESS...' : 'PRESS TO RECORD'}
            </p>

            {transcript && (
                <div style={{ marginTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                    <p style={{
                        fontSize: '0.9rem',
                        color: 'var(--color-gold)',
                        marginBottom: '1rem',
                        fontFamily: 'var(--font-mono)',
                        textTransform: 'uppercase'
                    }}>Transcript</p>

                    <div style={{
                        background: 'rgba(0,0,0,0.3)',
                        padding: '1.5rem',
                        border: '1px solid #333',
                        display: 'inline-block',
                        maxWidth: '100%'
                    }}>
                        <p style={{
                            fontSize: '1.4rem',
                            fontFamily: 'var(--font-body)',
                            color: '#e0e0e0',
                            fontStyle: 'italic'
                        }}>"{transcript}"</p>
                    </div>

                    {accuracy !== null && (
                        <div style={{
                            marginTop: '2rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem 2rem',
                            border: accuracy > 80 ? '1px solid #15803d' : '1px solid #b91c1c',
                            background: accuracy > 80 ? 'rgba(21, 128, 61, 0.1)' : 'rgba(185, 28, 28, 0.1)',
                            color: accuracy > 80 ? '#4ade80' : '#f87171',
                            fontFamily: 'var(--font-heading)',
                            letterSpacing: '1px'
                        }}>
                            {accuracy > 80 ? <CheckCircle size={20} /> : <XCircle size={20} />}
                            <span>{accuracy > 80 ? 'EXCELLENT DICTION' : 'POOR ARTICULATION'}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Recorder;
