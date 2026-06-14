import React from 'react';
import { LayoutDashboard, FileSignature, ShieldCheck, LogOut, Settings } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'onboarding', name: 'Onboarding', icon: FileSignature },
    { id: 'verify', name: 'Verify Credentials', icon: ShieldCheck },
  ];

  return (
    <aside className="sidebar-container glass-panel">
      {/* Header / Brand */}
      <div className="sidebar-brand">
        <img 
          src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=96,h=96,fit=crop,f=png/YKbL494Mv8Ip3qgy/logo-AVLW2LLWZkI8v845.png" 
          alt="NayePankh Logo" 
          className="brand-logo"
        />
        <div className="brand-meta">
          <h2>PankhPort</h2>
          <span>NayePankh Operations</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} className="nav-icon" />
              <span>{item.name}</span>
              {isActive && <div className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      {/* Profile summary at the bottom */}
      <div className="sidebar-footer">
        <div className="user-profile">
          <img 
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100&h=100" 
            alt="User Avatar" 
            className="user-avatar"
          />
          <div className="user-info">
            <h4>Akriti</h4>
            <span>Intern ID: NP23A45</span>
          </div>
        </div>
        
        <div className="footer-actions">
          <button className="footer-btn" title="Settings">
            <Settings size={18} />
          </button>
          <button className="footer-btn logout-btn" title="Log Out" onClick={() => alert("Simulated Logout")}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}
