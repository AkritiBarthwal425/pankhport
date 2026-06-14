import React, { useState, useEffect } from 'react';
import { ShieldCheck, ShieldAlert, Search, CheckCircle2, User, Award, Calendar, Hash } from 'lucide-react';

export default function Verification({ verificationId, setVerificationId }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [searched, setSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Sync with verificationId passed from Dashboard modal
  useEffect(() => {
    if (verificationId) {
      setSearchQuery(verificationId);
      handleVerify(verificationId);
    }
  }, [verificationId]);

  const handleVerify = (idToSearch) => {
    const targetId = idToSearch || searchQuery;
    if (!targetId) return;
    
    setIsSearching(true);
    setSearched(true);
    setSearchResult(null);
    
    setTimeout(() => {
      setIsSearching(false);
      if (targetId.trim().toUpperCase() === 'NP-CERT-831850') {
        setSearchResult({
          status: 'verified',
          id: 'NP-CERT-831850',
          recipient: 'Akriti',
          role: 'Full-Stack Development Intern',
          duration: 'June 15, 2026 - July 15, 2026 (4 Weeks)',
          issuedDate: 'June 14, 2026',
          issuer: 'NayePankh Foundation (Reg. UP Govt. 80G/12A)',
          authorizer: 'Prashant Shukla (Founder & President)',
          cryptoHash: 'sha256-831850f857a66366f1a855f7ec48995a58a74e5025d1c2384a86b971a1c',
        });
      } else {
        setSearchResult({
          status: 'invalid',
          id: targetId,
        });
      }
    }, 1200);
  };

  const handleClear = () => {
    setSearchQuery('');
    setSearchResult(null);
    setSearched(false);
    setVerificationId('');
  };

  return (
    <div className="verification-container">
      <header className="verification-header">
        <h1>Credential Verification Portal</h1>
        <p>Verify the authenticity of NayePankh Foundation certificates and volunteer credentials</p>
      </header>

      <div className="verification-card glass-panel">
        <div className="search-bar-wrapper">
          <div className="input-with-icon">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Enter Certificate Verification ID (e.g. NP-CERT-831850)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
              onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
            />
          </div>
          <button className="btn-primary" onClick={() => handleVerify()} disabled={isSearching}>
            <span>{isSearching ? 'Verifying...' : 'Verify'}</span>
          </button>
          {searched && (
            <button className="btn-secondary" onClick={handleClear}>
              <span>Clear</span>
            </button>
          )}
        </div>

        {/* Searching Loader */}
        {isSearching && (
          <div className="lookup-loader">
            <div className="spinner" />
            <p>Querying NayePankh Registry Database...</p>
          </div>
        )}

        {/* Verification Result Panel */}
        {!isSearching && searchResult && (
          <div className={`result-panel ${searchResult.status}`}>
            {searchResult.status === 'verified' ? (
              <>
                <div className="result-header">
                  <div className="result-badge-verified">
                    <ShieldCheck size={24} />
                    <span>VERIFIED VALID CREDENTIAL</span>
                  </div>
                  <span className="cert-id-badge">{searchResult.id}</span>
                </div>

                <div className="result-grid">
                  <div className="result-item">
                    <User size={18} className="item-icon" />
                    <div className="item-meta">
                      <span className="item-label">Recipient Name</span>
                      <span className="item-value">{searchResult.recipient}</span>
                    </div>
                  </div>

                  <div className="result-item">
                    <Award size={18} className="item-icon" />
                    <div className="item-meta">
                      <span className="item-label">Internship Track</span>
                      <span className="item-value">{searchResult.role}</span>
                    </div>
                  </div>

                  <div className="result-item">
                    <Calendar size={18} className="item-icon" />
                    <div className="item-meta">
                      <span className="item-label">Duration</span>
                      <span className="item-value">{searchResult.duration}</span>
                    </div>
                  </div>

                  <div className="result-item">
                    <CheckCircle2 size={18} className="item-icon" />
                    <div className="item-meta">
                      <span className="item-label">Signing Authority</span>
                      <span className="item-value">{searchResult.authorizer}</span>
                    </div>
                  </div>

                  <div className="result-item full-width">
                    <Hash size={18} className="item-icon" />
                    <div className="item-meta">
                      <span className="item-label">Cryptographic Audit Hash</span>
                      <span className="item-value font-mono">{searchResult.cryptoHash}</span>
                    </div>
                  </div>
                </div>

                <div className="verification-audit-meta">
                  Verified against NayePankh Foundation registries on {searchResult.issuedDate}. Record is official and untampered.
                </div>
              </>
            ) : (
              <div className="invalid-result-content">
                <div className="result-badge-invalid">
                  <ShieldAlert size={28} />
                  <h2>UNVERIFIED OR INVALID CREDENTIAL</h2>
                </div>
                <p>
                  No active registry record found matching Certificate ID: <strong>{searchResult.id}</strong>.
                </p>
                <div className="invalid-tips">
                  <strong>Troubleshooting:</strong>
                  <ul>
                    <li>Double-check characters (IDs are case-sensitive and hyphen-separated).</li>
                    <li>Ensure the certificate was issued after the digitization system launch (June 2026).</li>
                    <li>For manual validation requests, please contact <strong>verification@nayepankh.org</strong>.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Default Help Screen */}
        {!searched && !isSearching && (
          <div className="default-search-prompt">
            <ShieldCheck size={48} className="shield-watermark" />
            <h3>Registry Audit Lookup</h3>
            <p>
              Candidates issued NayePankh certificates after June 2026 can be validated here. Type the verification identifier shown on the bottom of the certificate PDF to perform a live hash query.
            </p>
            <div className="demo-tip">
              <span>Demo Tip:</span> Try looking up <strong onClick={() => { setSearchQuery('NP-CERT-831850'); handleVerify('NP-CERT-831850'); }} style={{ cursor: 'pointer', textDecoration: 'underline', color: 'var(--accent-purple)' }}>NP-CERT-831850</strong>.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
