import React, { useState, useEffect } from 'react';
import './InstallPrompt.css';

function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShow(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log('[PWA] Install outcome:', outcome);
    setDeferredPrompt(null);
    setShow(false);
  };

  const handleDismiss = () => setShow(false);

  if (!show) return null;

  return (
    <div className="install-prompt">
      <div className="install-prompt__icon" aria-hidden="true">S</div>
      <div className="install-prompt__text">
        <span className="install-prompt__title">Add to Home Screen</span>
        <span className="install-prompt__desc">Install Saurabh's portfolio as an app</span>
      </div>
      <div className="install-prompt__actions">
        <button className="install-prompt__btn install-prompt__btn--install" onClick={handleInstall}>
          Install
        </button>
        <button className="install-prompt__btn install-prompt__btn--dismiss" onClick={handleDismiss}>
          ✕
        </button>
      </div>
    </div>
  );
}

export default InstallPrompt;
