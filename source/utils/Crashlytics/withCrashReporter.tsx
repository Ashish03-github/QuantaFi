import React, {useEffect} from 'react';
import CrashReporter from './CrashReporter';

export function withCrashReporter<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  screenName: string,
): React.FC<P> {
  const ComponentWithCrashReporter: React.FC<P> = props => {
    useEffect(() => {
      // on mount
      CrashReporter.setScreen(screenName);
      CrashReporter.logEvent(`${screenName} mounted`);

      return () => {
        // on unmount
        CrashReporter.logEvent(`${screenName} unmounted`);
      };
    }, []);

    return <WrappedComponent {...props} />;
  };

  ComponentWithCrashReporter.displayName = `withCrashReporter(${
    WrappedComponent.displayName || WrappedComponent.name || 'Component'
  })`;

  return ComponentWithCrashReporter;
}
