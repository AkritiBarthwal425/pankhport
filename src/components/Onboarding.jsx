import React, { useState } from 'react';
import { Mail, Check, Shield, FileText, ChevronRight, PenTool } from 'lucide-react';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [signatureText, setSignatureText] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMagicLink = (e) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 1200);
  };

  const handleMockLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 1000);
  };

  const handleSignOffer = () => {
    if (!signatureText || !termsAccepted) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(4);
    }, 1500);
  };

  return (
    <div className="onboarding-container">
      <header className="onboarding-header">
        <h1>Simulated Onboarding Workflow</h1>
        <p>Experience how PankhPort digitizes candidate entry and legal document signing</p>
      </header>

      <div className="onboarding-wizard glass-panel">
        {/* Progress Tracker */}
        <div className="wizard-progress">
          <div className={`progress-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
            <span className="step-num">{step > 1 ? <Check size={14} /> : '1'}</span>
            <span className="step-label">Magic Link</span>
          </div>
          <div className="progress-divider" />
          <div className={`progress-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>
            <span className="step-num">{step > 2 ? <Check size={14} /> : '2'}</span>
            <span className="step-label">Verification</span>
          </div>
          <div className="progress-divider" />
          <div className={`progress-step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'done' : ''}`}>
            <span className="step-num">{step > 3 ? <Check size={14} /> : '3'}</span>
            <span className="step-label">Sign Offer</span>
          </div>
        </div>

        {/* Step 1: Magic Link Entry */}
        {step === 1 && (
          <form className="wizard-step-content" onSubmit={handleSendMagicLink}>
            <div className="icon-wrapper bg-glow-purple">
              <Mail size={32} className="accent-color-purple" />
            </div>
            <h2>Passwordless Access</h2>
            <p>Candidates input their registered email to receive a secure token login link.</p>
            
            <div className="input-group">
              <input 
                type="email" 
                placeholder="intern@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="onboard-input"
              />
            </div>
            
            <button className="btn-primary" type="submit" disabled={isLoading}>
              <span>{isLoading ? 'Sending Token...' : 'Generate Magic Link'}</span>
              <ChevronRight size={18} />
            </button>
          </form>
        )}

        {/* Step 2: Simulated Inbox */}
        {step === 2 && (
          <div className="wizard-step-content">
            <div className="icon-wrapper bg-glow-orange">
              <Shield size={32} className="accent-color-orange" />
            </div>
            <h2>Check Your Inbox</h2>
            <p>We've simulated sending a magic secure token link to <strong>{email || 'your email'}</strong>.</p>
            
            {/* Simulated Email Card */}
            <div className="mock-email-box glass-panel">
              <div className="email-header">
                <strong>From:</strong> recruitment@nayepankh.org<br />
                <strong>Subject:</strong> Access Token for NayePankh Operations Portal
              </div>
              <div className="email-body">
                <p>Hello Akriti,</p>
                <p>Click the link below to securely log into PankhPort and complete your onboarding.</p>
                <button className="btn-primary email-link-btn" onClick={handleMockLogin}>
                  {isLoading ? 'Logging in...' : 'Log in to PankhPort'}
                </button>
                <p className="email-footer">This token link will expire in 15 minutes.</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Offer Letter Viewer & Signing */}
        {step === 3 && (
          <div className="wizard-step-content signing-flow">
            <div className="offer-scroll-panel glass-panel">
              <div className="offer-letter">
                <div className="offer-brand">
                  <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=92,h=92,fit=crop,f=png/YKbL494Mv8Ip3qgy/logo-AVLW2LLWZkI8v845.png" alt="NayePankh Logo" />
                  <h3>NayePankh Foundation</h3>
                </div>
                <hr />
                <div className="offer-meta">
                  <strong>Ref ID:</strong> NP-REC-2026-928<br />
                  <strong>Date:</strong> June 14, 2026
                </div>
                
                <h2>Subject: Offer of Internship</h2>
                <p>Dear Akriti,</p>
                <p>Following your application and interview, we are pleased to offer you the position of <strong>Full-Stack Development Intern</strong> at NayePankh Foundation.</p>
                
                <h4>Terms & Conditions:</h4>
                <ol>
                  <li><strong>Duration:</strong> Your internship will commence on June 15, 2026, and run for a period of 4 weeks.</li>
                  <li><strong>Role:</strong> You will contribute directly to the development of the NayePankh digital systems ecosystem.</li>
                  <li><strong>Perks:</strong> Upon successful completion of tasks, you will receive an Internship Certificate and a Letter of Recommendation.</li>
                </ol>
                
                <p>Please review and sign this agreement below to officially accept your offer.</p>
              </div>
            </div>

            {/* Signature Box */}
            <div className="signature-panel">
              <div className="signature-input-wrapper">
                <PenTool size={16} className="text-secondary" />
                <input 
                  type="text" 
                  placeholder="Type Full Name to Sign"
                  value={signatureText}
                  onChange={(e) => setSignatureText(e.target.value)}
                  className="signature-input"
                />
              </div>
              
              <label className="terms-checkbox">
                <input 
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
                <span>I accept all the terms, policies, and code of conduct of the foundation.</span>
              </label>
              
              <button 
                className="btn-primary sign-submit-btn" 
                onClick={handleSignOffer}
                disabled={!signatureText || !termsAccepted || isLoading}
                style={{ opacity: (!signatureText || !termsAccepted) ? 0.5 : 1 }}
              >
                <span>{isLoading ? 'Processing Signature...' : 'Accept & Sign Offer'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Success State */}
        {step === 4 && (
          <div className="wizard-step-content">
            <div className="success-checkmark-wrapper">
              <div className="checkmark-circle">
                <Check size={48} className="checkmark-icon" />
              </div>
            </div>
            <h2>Onboarding Completed!</h2>
            <p>Your signed offer letter (Signed as: <em>{signatureText}</em>) has been verified and saved to the database. Welcome to NayePankh Foundation!</p>
            <div className="success-meta-row">
              <span className="label">Verification ID:</span>
              <span className="value font-mono">NP-REC-SIGN-831850</span>
            </div>
            <button className="btn-secondary" onClick={() => setStep(1)}>
              <span>Restart Simulation</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
