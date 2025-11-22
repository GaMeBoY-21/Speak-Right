import React from 'react';
import { Settings, Mic, Volume2, Gauge, Activity } from 'lucide-react';

const Controls = ({
    voices,
    selectedVoice,
    setSelectedVoice,
    pitch,
    setPitch,
    rate,
    setRate,
    volume,
    setVolume
}) => {
    return (
        <div className="vintage-card" style={{
            padding: '2rem',
            marginBottom: '2.5rem'
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '2rem',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '1rem'
            }}>
                <Settings size={20} color="var(--color-gold)" />
                <h3 className="gold-text" style={{
                    fontSize: '1.2rem',
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '2px'
                }}>CONTROL PANEL</h3>
            </div>

            <div className="control-group" style={{ marginBottom: '2.5rem' }}>
                <label style={{
                    display: 'block',
                    marginBottom: '1rem',
                    fontSize: '0.9rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-text-muted)',
                    textTransform: 'uppercase'
                }}>
                    Select Voice Channel
                </label>
                <select
                    value={selectedVoice ? selectedVoice.name : ''}
                    onChange={(e) => {
                        const voice = voices.find(v => v.name === e.target.value);
                        setSelectedVoice(voice);
                    }}
                    style={{
                        width: '100%',
                        padding: '1rem',
                        background: '#2a2a2a',
                        border: '1px solid var(--color-gold-dim)',
                        color: 'var(--color-gold)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1rem',
                        outline: 'none',
                        cursor: 'pointer',
                        borderRadius: '2px'
                    }}
                >
                    {voices.map((voice) => (
                        <option key={voice.name} value={voice.name}>
                            {voice.name} ({voice.lang})
                        </option>
                    ))}
                </select>
            </div>

            <div className="sliders-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '3rem'
            }}>
                {[
                    { label: 'PITCH', icon: <Activity size={16} />, value: pitch, set: setPitch, min: 0.5, max: 2 },
                    { label: 'SPEED', icon: <Gauge size={16} />, value: rate, set: setRate, min: 0.5, max: 2 },
                    { label: 'GAIN', icon: <Volume2 size={16} />, value: volume, set: setVolume, min: 0, max: 1 }
                ].map((control, idx) => (
                    <div key={idx} className="slider-control">
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <label style={{
                                fontSize: '0.8rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                fontFamily: 'var(--font-mono)',
                                color: 'var(--color-text-muted)'
                            }}>
                                {control.icon} {control.label}
                            </label>
                            <span style={{ color: 'var(--color-gold)', fontFamily: 'var(--font-mono)' }}>
                                {Math.round(control.value * 10) / 10}
                            </span>
                        </div>
                        <input
                            type="range"
                            min={control.min}
                            max={control.max}
                            step="0.1"
                            value={control.value}
                            onChange={(e) => control.set(parseFloat(e.target.value))}
                            style={{
                                width: '100%',
                                accentColor: 'var(--color-gold)',
                                height: '2px',
                                background: '#444',
                                cursor: 'pointer'
                            }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Controls;
