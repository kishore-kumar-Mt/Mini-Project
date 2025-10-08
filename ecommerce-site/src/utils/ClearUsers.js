import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clearAllUsers } from './userUtils';

const ClearUsers = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear all user data when component mounts
    const success = clearAllUsers();
    
    if (success) {
      console.log('All user data has been cleared');
      // Redirect to home page after a short delay
      const timer = setTimeout(() => {
        navigate('/');
      }, 2000);
      
      return () => clearTimeout(timer);
    } else {
      console.error('Failed to clear user data');
    }
  }, [navigate]);

  return (
    <div className="clear-users-container" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#0a0e17',
      color: '#fff',
      textAlign: 'center',
      padding: '20px'
    }}>
      <div>
        <h2 style={{ color: '#39ff14', marginBottom: '20px' }}>Clearing User Data</h2>
        <p>All user data has been successfully removed.</p>
        <p>Redirecting to home page...</p>
      </div>
    </div>
  );
};

export default ClearUsers;
