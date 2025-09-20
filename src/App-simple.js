import React, { useState } from 'react';
import './App.css';

// Simple test component
function SimpleApp() {
  return (
    <div className="app" style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#1e293b', marginBottom: '20px' }}>React Dashboard</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#64748b', fontSize: '14px', marginBottom: '10px' }}>TOTAL REVENUE</h3>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>$45,231</div>
          <div style={{ color: '#10b981', fontSize: '14px' }}>+20.1% from last month</div>
        </div>
        
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#64748b', fontSize: '14px', marginBottom: '10px' }}>ACTIVE USERS</h3>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>2,345</div>
          <div style={{ color: '#10b981', fontSize: '14px' }}>+15.3% from last month</div>
        </div>
        
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#64748b', fontSize: '14px', marginBottom: '10px' }}>ORDERS</h3>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>1,234</div>
          <div style={{ color: '#ef4444', fontSize: '14px' }}>-2.4% from last month</div>
        </div>
        
        <div style={{
          background: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#64748b', fontSize: '14px', marginBottom: '10px' }}>CONVERSION RATE</h3>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>3.24%</div>
          <div style={{ color: '#10b981', fontSize: '14px' }}>+5.2% from last month</div>
        </div>
      </div>
      
      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#1e293b' }}>Dashboard Status</h2>
        <p style={{ color: '#64748b', lineHeight: '1.6' }}>
          ✅ React app is working correctly<br/>
          ✅ Components are rendering<br/>
          ✅ Styles are applied<br/>
          ✅ Responsive design is active
        </p>
        
        <div style={{ marginTop: '20px', padding: '15px', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #0ea5e9' }}>
          <strong style={{ color: '#0369a1' }}>Next Steps:</strong>
          <ul style={{ margin: '10px 0', paddingLeft: '20px', color: '#0369a1' }}>
            <li>Add interactive charts</li>
            <li>Implement smooth animations</li>
            <li>Add sidebar navigation</li>
            <li>Include data visualization</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SimpleApp;