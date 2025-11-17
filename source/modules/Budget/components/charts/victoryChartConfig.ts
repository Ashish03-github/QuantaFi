import { scale, verticalScale } from '../../../../theme/scale';
import { ThemeColors, ThemeFonts } from '../../../../theme/theme.type';

export interface VictoryChartConfig {
  domainPadding: { x: number; y: number };
  padding: {
    left: number;
    right: number;
    top?: number;
    bottom: number;
  };
  yAxis: {
    tickFormat: (t: number) => string;
    style: {
      axis: { stroke: string; strokeWidth: number };
      ticks: { stroke: string; strokeWidth: number };
      tickLabels: {
        fill: string;
        fontFamily?: string;
        fontWeight?: string;
        fontSize?: number;
      };
      grid?: { stroke: string };
    };
  };
  xAxis: {
    tickFormat: (t: string) => string;
    style: {
      axis: { stroke: string; strokeWidth: number };
      ticks: { stroke: string; strokeWidth: number };
      tickLabels: {
        fill: string;
        fontFamily?: string;
        fontWeight?: string;
        fontSize?: number;
      };
      grid?: { stroke: string };
    };
  };
  bar: {
    width: number;
    cornerRadius: number;
    offset?: number;
  };
  animation: {
    duration: number;
    onLoad: { duration: number };
  };
  label: {
    dy: number;
    style: {
      fill: string | ((datum: any) => string);
      fontFamily?: string;
      fontWeight?: string;
      fontSize?: number;
    };
  };
}

export const getVictoryChartConfig = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  maxValue: number,
  options?: {
    padding?: Partial<VictoryChartConfig['padding']>;
    domainPadding?: Partial<VictoryChartConfig['domainPadding']>;
    barWidth?: number;
    barOffset?: number;
    labelDy?: number;
    showGrid?: boolean;
  },
): VictoryChartConfig => {
  const defaultPadding = {
    left: scale(36),
    right: scale(40),
    bottom: scale(30),
  };

  const defaultDomainPadding = {
    x: scale(50),
    y: verticalScale(40),
  };

  return {
    domainPadding: {
      ...defaultDomainPadding,
      ...options?.domainPadding,
    },
    padding: {
      ...defaultPadding,
      ...options?.padding,
    },
    yAxis: {
      tickFormat: (t: number) => `$${t}`,
      style: {
        axis: {
          stroke: Colors.lightGrey || '#6C6C6C',
          strokeWidth: 1,
        },
        ticks: {
          stroke: Colors.lightGrey || '#6C6C6C',
          strokeWidth: 1,
        },
        tickLabels: {
          fill: Colors.lightGrey || '#6C6C6C',
          ...Fonts.font500,
          ...Fonts.sz10,
        },
        grid: options?.showGrid
          ? { stroke: Colors.lightGrey || '#6C6C6C' }
          : { stroke: 'transparent' },
      },
    },
    xAxis: {
      tickFormat: (t: string) => t,
      style: {
        axis: {
          stroke: Colors.lightGrey || '#6C6C6C',
          strokeWidth: 1,
        },
        ticks: {
          stroke: Colors.lightGrey || '#6C6C6C',
          strokeWidth: 1,
        },
        tickLabels: {
          fill: Colors.lightGrey || '#6C6C6C',
          ...Fonts.font500,
          ...Fonts.sz10,
        },
        grid: { stroke: 'transparent' },
      },
    },
    bar: {
      width: options?.barWidth || scale(25),
      cornerRadius: scale(3),
      offset: options?.barOffset || scale(30),
    },
    animation: {
      duration: 400,
      onLoad: { duration: 400 },
    },
    label: {
      dy: options?.labelDy || -8,
      style: {
        fill: Colors.primaryColor || 'rgb(59, 145, 153)',
        ...Fonts.font500,
        ...Fonts.sz10,
      },
    },
  };
};

export const getComparisonChartConfig = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  maxValue: number,
): VictoryChartConfig => {
  return getVictoryChartConfig(Colors, Fonts, maxValue, {
    padding: {
      left: scale(36), // Normal gap for first category from left edge
      right: scale(40),
      bottom: scale(30),
    },
    domainPadding: {
      x: scale(45), // No gap between categories (bars will be very close together)
      y: verticalScale(40),
    },
    barWidth: scale(25),
    barOffset: scale(30),
    labelDy: -8,
    showGrid: false,
  });
};

