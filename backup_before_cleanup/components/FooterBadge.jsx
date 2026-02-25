import React from 'react';
import { Framer } from 'lucide-react';

const FooterBadge = () => {
    return (
        <div style={{
            position: 'fixed',
            bottom: '40px',
            right: '40px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            zIndex: 100,
            padding: '8px 12px',
            borderRadius: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(4px)'
        }}>
            {/* Using a placeholder SVG for Framer logo if lucide-react doesn't have it, 
          but lucide-react has 'Framer' icon. 
          Wait, lucide-react might NOT have 'Framer' icon explicitly.
          Let me check if I should use a generic icon or SVG. 
          I will use an SVG path for Framer logo to be safe and accurate.
      */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 0h16v8h-8zM4 12h8v8h8v4H4zM12 12h8V4H12z" fill="#000000" />
            </svg>

            <span style={{
                fontSize: '14px',
                fontWeight: 500,
                fontFamily: '"Inter", -apple-system, sans-serif',
                color: '#000000'
            }}>
                Made in Framer
            </span>
        </div>
    );
};

export default FooterBadge;
