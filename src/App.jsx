import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Onboarding from './components/Onboarding';
import Verification from './components/Verification';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [verificationId, setVerificationId] = useState('');

  // Routing render
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            setActiveTab={setActiveTab} 
            setVerificationId={setVerificationId} 
          />
        );
      case 'onboarding':
        return <Onboarding />;
      case 'verify':
        return (
          <Verification 
            verificationId={verificationId} 
            setVerificationId={setVerificationId} 
          />
        );
      default:
        return (
          <Dashboard 
            setActiveTab={setActiveTab} 
            setVerificationId={setVerificationId} 
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Workspace Area */}
      <main className="main-content">
        <div className="content-inner">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
