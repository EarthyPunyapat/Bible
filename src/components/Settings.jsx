import React from 'react'

export default function Settings({ fontSize, onFontSize, theme, onTheme }) {
  return (
    <div className="screen">
      <header className="screen-header">
        <h1 className="screen-title">Settings</h1>
      </header>
      <div className="settings-body">

        <section className="settings-section">
          <h2 className="settings-heading">Appearance</h2>

          <div className="settings-row">
            <label className="settings-label">Theme</label>
            <div className="theme-options">
              {['light', 'sepia', 'dark'].map(t => (
                <button
                  key={t}
                  className={`theme-btn ${theme === t ? 'active' : ''}`}
                  onClick={() => onTheme(t)}
                  style={{
                    background: t === 'light' ? '#f8f5f0' : t === 'sepia' ? '#f0e8d8' : '#1a1510',
                    color: t === 'dark' ? '#e8ddd0' : '#2d1f0e',
                    borderColor: theme === t ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="settings-row">
            <label className="settings-label">Font Size</label>
            <div className="font-size-controls">
              <button
                className="fs-btn"
                onClick={() => onFontSize(Math.max(14, fontSize - 2))}
                disabled={fontSize <= 14}
              >
                A–
              </button>
              <span className="fs-value">{fontSize}px</span>
              <button
                className="fs-btn"
                onClick={() => onFontSize(Math.min(28, fontSize + 2))}
                disabled={fontSize >= 28}
              >
                A+
              </button>
            </div>
          </div>
        </section>

        <section className="settings-section">
          <h2 className="settings-heading">About</h2>
          <div className="settings-info">
            <p>Bible App — King James Version (KJV)</p>
            <p>The KJV text is in the public domain.</p>
            <p>Bible text is fetched from <strong>bible-api.com</strong> and cached locally for offline reading.</p>
          </div>
        </section>

        <section className="settings-section">
          <h2 className="settings-heading">Install on iPhone</h2>
          <div className="settings-info install-steps">
            <p>To add this app to your iPhone home screen:</p>
            <ol>
              <li>Open this page in <strong>Safari</strong></li>
              <li>Tap the <strong>Share</strong> button (box with arrow)</li>
              <li>Scroll down and tap <strong>Add to Home Screen</strong></li>
              <li>Tap <strong>Add</strong></li>
            </ol>
            <p>The app will work like a native app and remember your reading progress!</p>
          </div>
        </section>

      </div>
    </div>
  )
}
