/**
 * Utility to view user data from localStorage
 * Run this in your browser console or import it in your app
 */

export const viewUserData = () => {
  try {
    // Get all users
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Get current user
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    
    console.log('=== CURRENT USER ===');
    console.log(currentUser || 'No user is currently logged in');
    
    console.log('\n=== ALL USERS ===');
    console.table(allUsers);
    
    return {
      currentUser,
      allUsers
    };
  } catch (error) {
    console.error('Error reading user data:', error);
    return { error: error.message };
  }
};

// If running in browser console
if (typeof window !== 'undefined') {
  window.viewUserData = viewUserData;
  console.log('Run viewUserData() in the console to see user details');
}
