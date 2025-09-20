import React from 'react';

function TestApp() {
  return (
    <div style={{ 
      padding: '40px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8fafc',
      minHeight: '100vh'
    }}>
      <h1 style={{ 
        color: '#1e293b', 
        fontSize: '32px',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        🎉 React Dashboard is Working!
      </h1>
      
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '600px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#3b82f6', marginBottom: '15px' }}>
          Deployment Successful ✅
        </h2>
        
        <p style={{ 
          color: '#64748b', 
          fontSize: '16px',
          lineHeight: '1.6',
          marginBottom: '20px'
        }}>
          Your React dashboard has been successfully deployed to Vercel!
          This confirms that React is working properly.
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px',
          marginTop: '25px'
        }}>
          <div style={{
            backgroundColor: '#f0f9ff',
            padding: '15px',
            borderRadius: '8px',
            border: '1px solid #0ea5e9'
          }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0369a1' }}>
              $45,231
            </div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              Total Revenue
            </div>
          </div>
          
          <div style={{
            backgroundColor: '#f0fdf4',
            padding: '15px',
            borderRadius: '8px',
            border: '1px solid #10b981'
          }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>
              2,345
            </div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              Active Users
            </div>
          </div>
        </div>
        
        <div style={{
          marginTop: '25px',
          padding: '15px',
          backgroundColor: '#fef3c7',
          borderRadius: '8px',
          border: '1px solid #f59e0b'
        }}>
          <strong style={{ color: '#92400e' }}>Status:</strong>
          <span style={{ color: '#92400e', marginLeft: '10px' }}>
            React app is running perfectly on Vercel! 🚀
          </span>
        </div>
      </div>
    </div>
  );
}

export default TestApp;