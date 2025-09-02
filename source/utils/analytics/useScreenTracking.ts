import { useEffect } from 'react';
import { useNavigationState } from '@react-navigation/native';
import { useAnalytics } from './useAnalytics';

export const useScreenTracking = () => {
  const navigationState = useNavigationState(state => state);
  const { logScreenView } = useAnalytics();

  useEffect(() => {
    if (navigationState) {
      const currentRoute = getActiveRoute(navigationState);
      if (currentRoute?.name) {
        logScreenView(currentRoute.name);
      }
    }
  }, [navigationState, logScreenView]);
};

// Helper function to get the active route from navigation state
const getActiveRoute = (state: any): any => {
  if (!state) return null;
  
  const route = state.routes[state.index || 0];

  if (route.state) {
    return getActiveRoute(route.state);
  }
  
  return route;
};
