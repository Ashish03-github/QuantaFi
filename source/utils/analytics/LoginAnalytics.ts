import { analyticsService, EVENT_NAMES, AnalyticsDebugConfig } from './index';

/**
 * LoginAnalytics service provides specific methods for tracking login-related events
 * This service encapsulates all login analytics logic and provides a clean interface
 */
export class LoginAnalytics {
  private static debugConfig = AnalyticsDebugConfig.getInstance();

  /**
   * Track login attempt start
   * @param method - Login method used (email, google, apple)
   */
  static async trackLoginAttempt(method: 'email' | 'google' | 'apple'): Promise<void> {
    try {
      await analyticsService.logEvent(EVENT_NAMES.LOGIN, { 
        method, 
        success: true,
        attempt_type: 'start'
      });
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('login_attempt_debug', {
          method,
          success: true,
          attempt_type: 'start',
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track login attempt:', error);
    }
  }

  /**
   * Track successful login
   * @param method - Login method used (email, google, apple)
   * @param userId - User ID after successful login
   * @param userType - User type (free, premium)
   */
  static async trackLoginSuccess(
    method: 'email' | 'google' | 'apple', 
    userId: string, 
    userType: 'free' | 'premium' = 'free'
  ): Promise<void> {
    try {
      // Set user properties
      await analyticsService.setUserId(userId);
      await analyticsService.setUserType(userType);
      
      // Track successful login event
      await analyticsService.logEvent(EVENT_NAMES.LOGIN, { 
        method, 
        success: true,
        user_id: userId,
        user_type: userType
      });
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('login_success_debug', {
          method,
          success: true,
          user_id: userId,
          user_type: userType,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track login success:', error);
    }
  }

  /**
   * Track failed login
   * @param method - Login method used (email, google, apple)
   * @param reason - Reason for failure
   * @param errorDetails - Additional error details
   */
  static async trackLoginFailure(
    method: 'email' | 'google' | 'apple', 
    reason: string, 
    errorDetails?: Record<string, any>
  ): Promise<void> {
    try {
      await analyticsService.logEvent(EVENT_NAMES.LOGIN, { 
        method, 
        success: false,
        failure_reason: reason,
        ...errorDetails
      });
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('login_failure_debug', {
          method,
          success: false,
          failure_reason: reason,
          ...errorDetails,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track login failure:', error);
    }
  }

  /**
   * Track login validation failure
   * @param field - Field that failed validation (email, password)
   * @param reason - Specific validation reason
   */
  static async trackValidationFailure(
    field: 'email' | 'password', 
    reason: string
  ): Promise<void> {
    try {
      await analyticsService.logEvent(EVENT_NAMES.LOGIN_VALIDATION_FAILED, { 
        field, 
        reason,
        timestamp: new Date().toISOString()
      });
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('validation_failure_debug', {
          field,
          reason,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track validation failure:', error);
    }
  }

  /**
   * Track API login failure
   * @param method - Login method used
   * @param errorMessage - Error message from API
   * @param errorType - Type of error
   */
  static async trackApiLoginFailure(
    method: 'email' | 'google' | 'apple',
    errorMessage: string,
    errorType: string = 'api_failure'
  ): Promise<void> {
    try {
      await analyticsService.logEvent(EVENT_NAMES.LOGIN_FAILED, {
        method,
        error_message: errorMessage,
        error_type: errorType,
        timestamp: new Date().toISOString()
      });
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('api_failure_debug', {
          method,
          error_message: errorMessage,
          error_type: errorType,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track API login failure:', error);
    }
  }

  /**
   * Track logout
   */
  static async trackLogout(): Promise<void> {
    try {
      await analyticsService.logLogout();
      await analyticsService.clearUserData();
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('logout_debug', {
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track logout:', error);
    }
  }

  /**
   * Track social login provider action
   * @param provider - Social login provider (google, apple)
   * @param action - Action taken (selected, cancelled, failed)
   */
  static async trackSocialLoginProviderAction(
    provider: 'google' | 'apple',
    action: 'selected' | 'cancelled' | 'failed'
  ): Promise<void> {
    try {
      await analyticsService.logEvent('social_login_provider_action', {
        provider,
        action,
        timestamp: new Date().toISOString()
      });
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('social_login_action_debug', {
          provider,
          action,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track social login provider action:', error);
    }
  }

  /**
   * Track login screen view
   * @param source - Source of navigation to login screen
   */
  static async trackLoginScreenView(source?: string): Promise<void> {
    try {
      await analyticsService.logScreenView('Login', 'LoginScreen');
      if (source) {
        await analyticsService.logEvent('login_screen_viewed', {
          source,
          timestamp: new Date().toISOString()
        });
      }
      
      // Log debug information if debug mode is enabled
      if (this.debugConfig.getDebugMode()) {
        this.debugConfig.logDebugEvent('screen_view_debug', {
          screen_name: 'Login',
          screen_class: 'LoginScreen',
          source,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Failed to track login screen view:', error);
    }
  }

  /**
   * Enable debug mode for login analytics
   */
  static async enableDebugMode(): Promise<void> {
    await this.debugConfig.enableDebugMode();
  }

  /**
   * Disable debug mode for login analytics
   */
  static async disableDebugMode(): Promise<void> {
    await this.debugConfig.disableDebugMode();
  }

  /**
   * Test login analytics configuration
   */
  static async testAnalytics(): Promise<void> {
    await this.debugConfig.testAnalytics();
  }

  /**
   * Get analytics configuration info
   */
  static async getAnalyticsInfo(): Promise<void> {
    await this.debugConfig.getAnalyticsInfo();
  }
}

export default LoginAnalytics;
