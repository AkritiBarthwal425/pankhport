import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, AlertCircle, Download, ExternalLink, RefreshCw } from 'lucide-react';

export default function Dashboard({ setActiveTab, setVerificationId }) {
  const [tasksCompleted, setTasksCompleted] = useState(39);
  const totalTasks = 50;
  const progressPercent = Math.round((tasksCompleted / totalTasks) * 100);
  
  const [showCertModal, setShowCertModal] = useState(false);
  const [simulatedTasks, setSimulatedTasks] = useState([
    { id: 1, name: 'Project Report', type: 'Technical', status: 'Pending', due: 'Due Jan 31' },
    { id: 2, name: 'Content Plan', type: 'Marketing', status: 'Approved', due: 'Completed Jan 24' },
    { id: 3, name: 'Market Analysis', type: 'Fundraising', status: 'In Review', due: 'Due Jan 28' },
  ]);

  const handleSimulateCompletion = () => {
    setTasksCompleted(50);
    setSimulatedTasks(prev => prev.map(t => ({ ...t, status: 'Approved', due: 'Completed Just Now' })));
  };

  const handleReset = () => {
    setTasksCompleted(39);
    setSimulatedTasks([
      { id: 1, name: 'Project Report', type: 'Technical', status: 'Pending', due: 'Due Jan 31' },
      { id: 2, name: 'Content Plan', type: 'Marketing', status: 'Approved', due: 'Completed Jan 24' },
      { id: 3, name: 'Market Analysis', type: 'Fundraising', status: 'In Review', due: 'Due Jan 28' },
    ]);
  };

  const leaderboard = [
    { rank: 1, name: 'Rohan Gupta', points: 2450, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=60&h=60' },
    { rank: 2, name: 'Anya Sharma', points: 2310, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=60&h=60' },
    { rank: 3, name: 'Akriti', points: 2280, avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=60&h=60', currentUser: true },
    { rank: 4, name: 'Vikram Singh', points: 2150, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=60&h=60' },
  ];

  // Circle progress computations
  const radius = 60;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-meta">
          <h1>Welcome back, Akriti!</h1>
          <span>Sunday, June 14, 2026 • Live Operations Portal</span>
        </div>
        <div className="header-controls">
          {progressPercent < 100 ? (
            <button className="btn-primary" onClick={handleSimulateCompletion}>
              <RefreshCw size={18} />
              <span>Complete Final Tasks</span>
            </button>
          ) : (
            <button className="btn-secondary" onClick={handleReset}>
              <RefreshCw size={18} />
              <span>Reset State</span>
            </button>
          )}
        </div>
      </header>

      {/* Top Cards: Stats Section */}
      <section className="stats-grid">
        {/* Progress Tracker Card */}
        <div className="glass-panel stat-card progress-tracker-card">
          <h3>Intern Progress Tracker</h3>
          <div className="progress-content">
            <div className="progress-svg-wrapper">
              <svg height={radius * 2} width={radius * 2}>
                <circle
                  stroke="rgba(255, 255, 255, 0.05)"
                  fill="transparent"
                  strokeWidth={stroke}
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                />
                <circle
                  stroke="url(#progressGrad)"
                  fill="transparent"
                  strokeWidth={stroke}
                  strokeDasharray={circumference + ' ' + circumference}
                  style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.8s ease-in-out' }}
                  r={normalizedRadius}
                  cx={radius}
                  cy={radius}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ff9f43" />
                    <stop offset="100%" stopColor="#ff5252" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="progress-center-text">
                <span className="percent-num">{progressPercent}%</span>
              </div>
            </div>
            
            <div className="progress-details">
              <div className="progress-row">
                <span className="label">Milestone Status:</span>
                <span className="value">{progressPercent === 100 ? 'Completed' : 'Active'}</span>
              </div>
              <div className="progress-row">
                <span className="label">Tasks Finished:</span>
                <span className="value">{tasksCompleted} / {totalTasks}</span>
              </div>
              <div className="progress-bar-wrapper">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${progressPercent}%`, background: 'linear-gradient(90deg, #ff9f43, #ff5252)' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Performance Line Chart Card */}
        <div className="glass-panel stat-card performance-chart-card">
          <div className="chart-header">
            <h3>Weekly Performance Metrics</h3>
            <span className="chart-range">June 8-14, 2026</span>
          </div>
          <div className="chart-wrapper">
            <svg viewBox="0 0 450 180" className="performance-svg">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(139, 92, 246, 0.35)" />
                  <stop offset="100%" stopColor="rgba(139, 92, 246, 0.0)" />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="40" y1="20" x2="430" y2="20" stroke="rgba(255,255,255,0.04)" />
              <line x1="40" y1="60" x2="430" y2="60" stroke="rgba(255,255,255,0.04)" />
              <line x1="40" y1="100" x2="430" y2="100" stroke="rgba(255,255,255,0.04)" />
              <line x1="40" y1="140" x2="430" y2="140" stroke="rgba(255,255,255,0.04)" />

              {/* Chart Path Area */}
              <path
                d="M 40 140 Q 90 90 140 110 T 240 50 T 340 95 T 430 40 L 430 140 Z"
                fill="url(#chartGrad)"
              />

              {/* Chart Path Stroke */}
              <path
                d="M 40 140 Q 90 90 140 110 T 240 50 T 340 95 T 430 40"
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Data Node Indicators */}
              <circle cx="140" cy="110" r="4.5" fill="#8b5cf6" stroke="#fff" strokeWidth="1.5" />
              <circle cx="240" cy="50" r="4.5" fill="#a855f7" stroke="#fff" strokeWidth="1.5" />
              <circle cx="340" cy="95" r="4.5" fill="#ec4899" stroke="#fff" strokeWidth="1.5" />
              <circle cx="430" cy="40" r="4.5" fill="#f43f5e" stroke="#fff" strokeWidth="1.5" />

              {/* Tooltip Overlay Mock */}
              <rect x="200" y="10" width="80" height="28" rx="6" fill="#150f2b" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" />
              <text x="240" y="27" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="500">92% Peaks</text>

              {/* Axes Labels */}
              <text x="40" y="160" fill="var(--text-muted)" fontSize="10" textAnchor="middle">Mon</text>
              <text x="105" y="160" fill="var(--text-muted)" fontSize="10" textAnchor="middle">Tue</text>
              <text x="170" y="160" fill="var(--text-muted)" fontSize="10" textAnchor="middle">Wed</text>
              <text x="235" y="160" fill="var(--text-muted)" fontSize="10" textAnchor="middle">Thu</text>
              <text x="300" y="160" fill="var(--text-muted)" fontSize="10" textAnchor="middle">Fri</text>
              <text x="365" y="160" fill="var(--text-muted)" fontSize="10" textAnchor="middle">Sat</text>
              <text x="430" y="160" fill="var(--text-muted)" fontSize="10" textAnchor="middle">Sun</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Main Grid: Submissions and Leaderboard */}
      <section className="dashboard-grid">
        {/* Task Submissions */}
        <div className="glass-panel table-card">
          <div className="card-header">
            <h3>Weekly Task Submissions</h3>
            <span className="card-badge">Recent Activity</span>
          </div>
          <div className="table-wrapper">
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task Name</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {simulatedTasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <div className="task-title-cell">
                        <span className="task-name">{task.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="dept-tag">{task.type}</span>
                    </td>
                    <td>
                      <span className={`status-badge ${task.status.toLowerCase().replace(' ', '-')}`}>
                        {task.status === 'Approved' && <CheckCircle2 size={13} />}
                        {task.status === 'Pending' && <Clock size={13} />}
                        {task.status === 'In Review' && <AlertCircle size={13} />}
                        <span>{task.status}</span>
                      </span>
                    </td>
                    <td className="due-cell">{task.due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Leaderboard Widget */}
        <div className="glass-panel leaderboard-card">
          <div className="card-header">
            <h3>Top Intern Leaderboard</h3>
            <span className="card-badge">Points Pool</span>
          </div>
          <div className="leaderboard-list">
            {leaderboard.map((item) => (
              <div 
                key={item.rank} 
                className={`leaderboard-item ${item.currentUser ? 'current-user-highlight' : ''}`}
              >
                <div className="item-left">
                  <span className={`rank-badge rank-${item.rank}`}>{item.rank}</span>
                  <img src={item.avatar} alt={item.name} className="user-thumbnail" />
                  <span className="user-name">{item.name} {item.currentUser && '(You)'}</span>
                </div>
                <div className="item-right">
                  <span className="points-display">{item.points} pts</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verifiable Certificate Module */}
      <section className="certificate-section glass-panel">
        <div className="cert-left">
          <Award size={32} className="cert-icon" />
          <div className="cert-info-text">
            <h3>Verifiable Certificate Download</h3>
            <p>
              {progressPercent === 100 
                ? 'Your internship is successfully complete! Download your cryptographically verifiable completion certificate.' 
                : 'Complete all 50 weekly tasks and department projects to unlock your verifiable certificate and letter of recommendation.'}
            </p>
          </div>
        </div>
        <div className="cert-right">
          <button 
            className="btn-primary" 
            disabled={progressPercent < 100}
            onClick={() => setShowCertModal(true)}
            style={{ opacity: progressPercent < 100 ? 0.5 : 1, cursor: progressPercent < 100 ? 'not-allowed' : 'pointer' }}
          >
            <Download size={18} />
            <span>Download Certificate</span>
          </button>
        </div>
      </section>

      {/* Certificate Modal */}
      {showCertModal && (
        <div className="modal-overlay" onClick={() => setShowCertModal(false)}>
          <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Verifiable Certificate Preview</h2>
              <button className="close-btn" onClick={() => setShowCertModal(false)}>×</button>
            </div>
            
            {/* The Certificate Graphic */}
            <div className="certificate-mock">
              <div className="certificate-border">
                <div className="cert-brand">
                  <img src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=96,h=96,fit=crop,f=png/YKbL494Mv8Ip3qgy/logo-AVLW2LLWZkI8v845.png" alt="NayePankh Logo" />
                  <h4>NayePankh Foundation</h4>
                </div>
                
                <h1 className="cert-title">CERTIFICATE OF INTERNSHIP</h1>
                <p className="cert-subtitle">This is proudly presented to</p>
                <h2 className="cert-recipient">Akriti</h2>
                <p className="cert-text">
                  for successfully completing their 4-week internship as a <strong>Full-Stack Development Intern</strong> at NayePankh Foundation. During this tenure, they showed outstanding dedication and technical excellence in digitizing internal processes.
                </p>
                
                <div className="cert-signature-section">
                  <div className="cert-sign">
                    <span className="sign-graphic">Prashant Shukla</span>
                    <hr />
                    <span className="sign-title">Founder & President</span>
                  </div>
                  
                  {/* Verification QR Code Mockup */}
                  <div className="cert-qr-block">
                    <div className="qr-box">
                      <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <rect x="2" y="2" width="6" height="6" />
                        <rect x="16" y="2" width="6" height="6" />
                        <rect x="2" y="16" width="6" height="6" />
                        <rect x="9" y="9" width="6" height="6" fill="currentColor" />
                        <path d="M10 2h4M2 10h4M16 10h6M10 14h4M10 20h4M20 16v6" />
                      </svg>
                    </div>
                    <div className="qr-meta">
                      <span className="cert-id-label">Verify ID:</span>
                      <span className="cert-id-value">NP-CERT-831850</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn-primary" 
                onClick={() => {
                  setVerificationId("NP-CERT-831850");
                  setActiveTab("verify");
                  setShowCertModal(false);
                }}
              >
                <ExternalLink size={16} />
                <span>Verify Credential Instantly</span>
              </button>
              <button className="btn-secondary" onClick={() => alert("Downloaded PDF locally (Simulation)")}>
                <Download size={16} />
                <span>Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
