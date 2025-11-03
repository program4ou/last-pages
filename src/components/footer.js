import React from 'react';
import { Facebook, Linkedin, Instagram } from 'lucide-react';
import CircleShadow from "./circle_shadwo.js";

const Footer = () => {
     
  return React.createElement('footer', {
    className: 'neuronix-footer',
    style: {
      background: '#0000004D',
      borderTop: '1px solid #96959573',
      borderRadius: '24px 24px 0 0',
      position: 'relative',
      overflow: 'hidden',
      padding: '60px 0 30px',
      marginTop: '80px',
      boxShadow:' 0 0 30px #0000004D 0 0 40px rgba(147, 51, 234, 0.3)'
    }
    
  }, [
        <CircleShadow
    size={700}
    colorFrom="#CC00FF"
    colorTo="#CC00FF"
    className="position-absolute"
    style={{ top: -200, left: -500 , opacity: 0.5 }}
  />,
    // Animated background elements
    React.createElement('div', {
      key: 'bg-overlay',
      className: 'position-absolute top-0 start-0 w-100 h-100',
      style: {
        background: `radial-gradient(circle at 20% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%),
                     radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
                     radial-gradient(circle at 40% 40%, rgba(124, 58, 237, 0.05) 0%, transparent 50%)`,
        animation: 'pulse 4s ease-in-out infinite alternate'
      }
    }),
    
    React.createElement('div', {
      key: 'container',
      className: 'container position-relative'
    }, [
      // Header section with Neuronix branding
      React.createElement('div', {
        key: 'header',
        className: 'row mb-5'
      }, [
        React.createElement('div', {
          key: 'brand',
          className: 'col-12'
        }, [
          React.createElement('h2', {
            key: 'brand-title',
            className: 'text-white fw-bold mb-0 brand-title',
            style: {
              fontSize: '2.5rem',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '0.5px',
              textShadow: '0 2px 10px rgba(0,0,0,0.3)'
            }
          }, 'Neuronix')
        ])
      ]),
      
      // Main content section
      React.createElement('div', {
        key: 'main-content',
        className: 'row'
      }, [
        // Follow Us section
        React.createElement('div', {
          key: 'follow-us',
          className: 'col-lg-3 col-md-6 mb-4'
        }, [
          React.createElement('h5', {
            key: 'follow-title',
            className: 'text-white-50 mb-4 section-title',
            style: {
              fontSize: '1.1rem',
              fontWeight: '500',
              letterSpacing: '0.3px'
            }
          }, 'Follow Us'),
          
          React.createElement('div', {
            key: 'social-icons',
            className: 'd-flex gap-3'
          }, [
            React.createElement('a', {
              key: 'facebook',
              href: '#',
              className: 'text-white social-icon',
              style: {
                fontSize: '1.5rem',
                transition: 'all 0.3s ease',
                padding: '12px',
                borderRadius: '12px',
                border: '2px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px'
              }
            }, React.createElement(Facebook, { size: 20 })),
            
            React.createElement('a', {
              key: 'linkedin',
              href: '#',
              className: 'text-white social-icon',
              style: {
                fontSize: '1.5rem',
                transition: 'all 0.3s ease',
                padding: '12px',
                borderRadius: '12px',
                border: '2px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px'
              }
            }, React.createElement(Linkedin, { size: 20 })),
            
            React.createElement('a', {
              key: 'instagram',
              href: '#',
              className: 'text-white social-icon',
              style: {
                fontSize: '1.5rem',
                transition: 'all 0.3s ease',
                padding: '12px',
                borderRadius: '12px',
                border: '2px solid rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px'
              }
            }, React.createElement(Instagram, { size: 20 }))
          ])
        ]),
        
        // Services section
        React.createElement('div', {
          key: 'services',
          className: 'col-lg-3 col-md-6 mb-4'
        }, [
          React.createElement('h5', {
            key: 'services-title',
            className: 'text-white-50 mb-4 section-title',
            style: {
              fontSize: '1.1rem',
              fontWeight: '500',
              letterSpacing: '0.3px'
            }
          }, 'Services'),
          
          React.createElement('ul', {
            key: 'services-list',
            className: 'list-unstyled'
          }, [
            React.createElement('li', {
              key: 'goal',
              className: 'mb-2'
            }, [
              React.createElement('a', {
                key: 'goal-link',
                href: '#',
                className: 'text-white-50 text-decoration-none footer-link',
                style: {
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  position: 'relative'
                }
              }, 'Goal')
            ])
          ])
        ]),
        
        // Privacy Policy section
        React.createElement('div', {
          key: 'privacy',
          className: 'col-lg-3 col-md-6 mb-4'
        }, [
          React.createElement('h5', {
            key: 'privacy-title',
            className: 'text-white-50 mb-4 section-title',
            style: {
              fontSize: '1.1rem',
              fontWeight: '500',
              letterSpacing: '0.3px'
            }
          }, 'Privacy Policy'),
          
          React.createElement('ul', {
            key: 'privacy-list',
            className: 'list-unstyled'
          }, [
            React.createElement('li', {
              key: 'terms',
              className: 'mb-2'
            }, [
              React.createElement('a', {
                key: 'terms-link',
                href: '#',
                className: 'text-white-50 text-decoration-none footer-link',
                style: {
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  position: 'relative'
                }
              }, 'Terms of services')
            ])
          ])
        ]),
        
        // Help section
        React.createElement('div', {
          key: 'help',
          className: 'col-lg-3 col-md-6 mb-4'
        }, [
          React.createElement('h5', {
            key: 'help-title',
            className: 'text-white-50 mb-4 section-title',
            style: {
              fontSize: '1.1rem',
              fontWeight: '500',
              letterSpacing: '0.3px'
            }
          }, 'Help'),
          
          React.createElement('ul', {
            key: 'help-list',
            className: 'list-unstyled'
          }, [
            React.createElement('li', {
              key: 'faq',
              className: 'mb-2'
            }, [
              React.createElement('a', {
                key: 'faq-link',
                href: '#',
                className: 'text-white-50 text-decoration-none footer-link',
                style: {
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  position: 'relative'
                }
              }, 'FAQ')
            ])
          ])
        ])
      ]),
      
      // Copyright section
      React.createElement('div', {
        key: 'copyright',
        className: 'row mt-5 pt-4',
        style: {
          borderTop: '1px solid rgba(255,255,255,0.1)'
        }
      }, [
        React.createElement('div', {
          key: 'copyright-col',
          className: 'col-12 text-end'
        }, [
          React.createElement('p', {
            key: 'copyright-text',
            className: 'text-white-50 mb-0 copyright-text',
            style: {
              fontSize: '0.9rem',
              fontWeight: '400'
            }
          }, '© 2025 Neuronix. All rights reserved.')
        ])
      ])
    ])
  ]);
  
};

export default Footer;