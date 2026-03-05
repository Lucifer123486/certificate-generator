import React, { useState, useRef, useEffect } from 'react';
import { Download, User, Settings2, Image as ImageIcon } from 'lucide-react';
import certificateTemplate from '../assets/Certificate.png';
import gravityLogo from '../assets/gravity_logo.png';
const CertificateGenerator = () => {
  const [name, setName] = useState('');
  const canvasRef = useRef(null);
  const imageRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = certificateTemplate;
    img.onload = () => {
      imageRef.current = img;
      setIsLoaded(true);
      drawCertificate();
    };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      drawCertificate();
    }
  }, [name, isLoaded]);

  const drawCertificate = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imageRef.current) return;

    const ctx = canvas.getContext('2d');
    const img = imageRef.current;

    canvas.width = img.width;
    canvas.height = img.height;

    // Draw Background
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    // Config Text
    const fixedFontSize = 88;
    ctx.font = `bold ${fixedFontSize}px "Playfair Display", serif`;
    ctx.fillStyle = '#1e3a8a'; // Dark blue that matches the template's color scheme
    ctx.textAlign = 'center';

    // Draw Text
    // Start at center horizontally, and at 45.5% vertically to perfectly fit within the red box
    const x = canvas.width / 2;
    const y = (canvas.height * 0.455) + 54;

    ctx.fillText(name || 'Your Name', x, y);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    const fileName = name ? `${name.replace(/\s+/g, '_')}_Certificate` : 'Certificate';
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="generator-container animate-fade-in">
      <div className="glass-panel main-panel">
        <header className="header">
          <img src={gravityLogo} alt="Gravity 2k26 Logo" className="logo-img" />
          <div>
            <h1 className="title">Download your participation certificate</h1>
          </div>
        </header>

        <div className="content-grid">
          {/* Controls Section */}
          <div className="controls-section glass-panel inner-panel">
            <div className="control-group">
              <label className="label">
                <User size={18} />
                Recipient Name
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="Enter full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <button className="primary-btn" onClick={handleDownload}>
              <Download size={20} />
              Download Certificate
            </button>
          </div>

          {/* Preview Section */}
          <div className="preview-section glass-panel inner-panel">
            <h2 className="preview-title">Live Preview</h2>
            <div className="canvas-wrapper">
              <canvas
                ref={canvasRef}
                className="certificate-canvas"
              />
            </div>
          </div>
        </div>
      </div>

      <p className="footer-note">Thank you for participating in gravity 2k26</p>
    </div>
  );
};

export default CertificateGenerator;
