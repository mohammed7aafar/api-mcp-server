/**
 * Authentication manager for NBTA API
 * Handles token management and session state
 */

class AuthManager {
  constructor() {
    this.token = null;
    this.user = null;
    this.baseUrl = process.env.NBTA_API_BASE_URL || 'https://api.nbta.store';
    this.testCredentials = {
      phoneNumber: '+9647702090876',
      otp: '000111'
    };
  }

  /**
   * Check if we have a valid token
   */
  isAuthenticated() {
    return this.token !== null;
  }

  /**
   * Get the current authentication token
   */
  getToken() {
    return this.token;
  }

  /**
   * Get the current user
   */
  getUser() {
    return this.user;
  }

  /**
   * Get base URL for API calls
   */
  getBaseUrl() {
    return this.baseUrl;
  }

  /**
   * Get authentication headers
   */
  getAuthHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  /**
   * Initiate authentication with phone number
   */
  async initiateAuth(phoneNumber = this.testCredentials.phoneNumber) {
    try {
      const response = await fetch(`${this.baseUrl}/client/auth/initiate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone_number: phoneNumber
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Auth initiation failed: ${JSON.stringify(errorData)}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error initiating authentication:', error);
      throw error;
    }
  }

  /**
   * Verify OTP and get authentication token
   */
  async verifyOTP(phoneNumber = this.testCredentials.phoneNumber, otp = this.testCredentials.otp) {
    try {
      const response = await fetch(`${this.baseUrl}/client/auth/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone_number: phoneNumber,
          otp: otp
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`OTP verification failed: ${JSON.stringify(errorData)}`);
      }

      const data = await response.json();
      
      // Store authentication data
      this.token = data.token;
      this.user = data.user;
      
      console.log(`Authentication successful for user: ${this.user?.id}`);
      return data;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      throw error;
    }
  }

  /**
   * Auto-authenticate using test credentials
   */
  async autoAuthenticate() {
    try {
      console.log('Attempting auto-authentication...');
      
      // First, initiate auth
      await this.initiateAuth();
      
      // Then verify with test OTP
      const result = await this.verifyOTP();
      
      console.log('Auto-authentication successful');
      return result;
    } catch (error) {
      console.error('Auto-authentication failed:', error);
      throw error;
    }
  }

  /**
   * Ensure authentication is valid (auto-authenticate if needed)
   */
  async ensureAuthenticated() {
    if (!this.isAuthenticated()) {
      await this.autoAuthenticate();
    }
    return this.token;
  }

  /**
   * Clear authentication state
   */
  logout() {
    this.token = null;
    this.user = null;
    console.log('Authentication cleared');
  }

  /**
   * Make an authenticated API request
   */
  async makeRequest(endpoint, options = {}) {
    // Ensure we're authenticated
    await this.ensureAuthenticated();
    
    const url = endpoint.startsWith('http') ? endpoint : `${this.baseUrl}${endpoint}`;
    
    const requestOptions = {
      method: 'GET',
      ...options,
      headers: {
        ...this.getAuthHeaders(),
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, requestOptions);
      
      if (!response.ok) {
        // Handle authentication errors
        if (response.status === 401) {
          console.log('Token expired, attempting re-authentication...');
          this.logout();
          await this.autoAuthenticate();
          
          // Retry the request with new token
          const retryOptions = {
            ...requestOptions,
            headers: {
              ...this.getAuthHeaders(),
              ...options.headers
            }
          };
          
          const retryResponse = await fetch(url, retryOptions);
          if (!retryResponse.ok) {
            const errorData = await retryResponse.json().catch(() => ({}));
            throw new Error(`API request failed after retry: ${retryResponse.status} ${retryResponse.statusText}. ${JSON.stringify(errorData)}`);
          }
          
          return await retryResponse.json();
        }
        
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`API request failed: ${response.status} ${response.statusText}. ${JSON.stringify(errorData)}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`API request error for ${endpoint}:`, error);
      throw error;
    }
  }
}

// Create a singleton instance
const authManager = new AuthManager();

export default authManager;
