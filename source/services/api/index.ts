/**
 * API Services Index
 * Central export point for all API services
 */

// Base API utilities
export { get, post, put, patch, del, apiRequest } from './baseApi';

// Feature APIs
export { default as incomeApi } from './incomeApi';
export { default as categorizationRulesApi } from './categorizationRulesApi';
export { default as debtMilestonesApi } from './debtMilestonesApi';
export { default as billCalendarApi } from './billCalendarApi';
export { default as mlPredictionApi } from './mlPredictionApi';

// Types
export * from './types';
