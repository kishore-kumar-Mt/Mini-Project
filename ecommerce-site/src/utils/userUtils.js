/**
 * User-related utility functions
 */

// Clear all user accounts from localStorage
export const clearAllUsers = () => {
  try {
    // Remove all users
    localStorage.setItem('users', JSON.stringify([]));
    
    // Clear current user session
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
    
    return true;
  } catch (error) {
    console.error('Error clearing user data:', error);
    return false;
  }
};

// Helper to hash password (in a real app, use a proper hashing library like bcrypt)
export const hashPassword = (password) => {
  if (!password) return '';
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString();
};

// Get all users from localStorage
export const getUsers = () => {
  try {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users from localStorage:', error);
    return [];
  }
};

// Save users to localStorage
export const saveUsers = (users) => {
  try {
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  } catch (error) {
    console.error('Error saving users to localStorage:', error);
    return false;
  }
};

// Get current user
export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error reading current user from localStorage:', error);
    return null;
  }
};

// Set current user
export const setCurrentUser = (userData) => {
  try {
    // Get existing user data to preserve all fields
    const existingUser = getUsers().find(u => u.id === userData.id) || {};
    
    // Merge existing data with updates, preserving all fields
    const user = {
      ...existingUser,  // Preserve all existing data
      id: userData.id,
      name: userData.name,
      email: userData.email,
      token: userData.token,
      role: userData.role || 'user',
      profile: {
        ...(existingUser.profile || {}),  // Preserve existing profile
        ...(userData.profile || {})       // Apply any profile updates
      },
      preferences: {
        ...(existingUser.preferences || {}),  // Preserve existing preferences
        ...(userData.preferences || {})       // Apply any preference updates
      },
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');
    return true;
  } catch (error) {
    console.error('Error setting current user:', error);
    return false;
  }
};

// Logout user
export const logoutUser = () => {
  try {
    // Get current user before logging out
    const currentUser = getCurrentUser();
    
    if (currentUser) {
      // Save the user data (without auth tokens) back to users array
      const users = getUsers();
      const userIndex = users.findIndex(u => u.id === currentUser.id);
      
      if (userIndex !== -1) {
        // Remove sensitive data before saving
        const { token, ...userWithoutToken } = currentUser;
        users[userIndex] = userWithoutToken;
        saveUsers(users);
      }
    }
    
    // Only clear authentication-related data
    localStorage.removeItem('currentUser');
    localStorage.setItem('isLoggedIn', 'false');
    
    return true;
  } catch (error) {
    console.error('Error during logout:', error);
    return false;
  }
};

// Create a new user
export const createUser = (userData) => {
  try {
    const users = getUsers();
    const newUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: userData.name.trim(),
      email: userData.email.toLowerCase().trim(),
      password: hashPassword(userData.password),
      token: `token_${Date.now()}_${Math.random().toString(36).substr(2, 16)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      isActive: true,
      role: 'user',
      profile: {
        avatar: '',
        phone: '',
        address: {
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: ''
        }
      },
      preferences: {
        theme: 'dark',
        notifications: true,
        newsletter: false
      },
      orders: [],
      wishlist: [],
      paymentMethods: []
    };

    users.push(newUser);
    const saved = saveUsers(users);
    
    if (!saved) {
      throw new Error('Failed to save user data');
    }

    return newUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

// Authenticate user
export const authenticateUser = (email, password) => {
  try {
    const users = getUsers();
    const user = users.find(
      u => u.email === email.toLowerCase().trim() && 
           u.password === hashPassword(password)
    );

    if (!user || !user.isActive) {
      return { success: false, message: 'Invalid credentials or inactive account' };
    }

    // Update last login time
    user.lastLogin = new Date().toISOString();
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = user;
      saveUsers(users);
    }

    return {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        token: user.token,
        role: user.role || 'user',
        preferences: user.preferences || {}
      }
    };
  } catch (error) {
    console.error('Authentication error:', error);
    return { success: false, message: 'An error occurred during authentication' };
  }
};
