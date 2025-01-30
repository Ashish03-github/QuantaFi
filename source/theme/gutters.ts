import {StyleSheet} from 'react-native';
import {MetricsSizes} from './variables';
import {UnionToIntersection} from './theme.type';

interface TBaseGutterMap {
  BM: {
    marginBottom: number;
  };
  TM: {
    marginTop: number;
  };
  RM: {
    marginRight: number;
  };
  LM: {
    marginLeft: number;
  };
  VM: {
    marginVertical: number;
  };
  HM: {
    marginHorizontal: number;
  };
  M: {
    margin: number;
  };
  /* Paddings */
  BP: {
    paddingBottom: number;
  };
  TP: {
    paddingTop: number;
  };
  RP: {
    paddingRight: number;
  };
  LP: {
    paddingLeft: number;
  };
  VP: {
    paddingVertical: number;
  };
  HP: {
    paddingHorizontal: number;
  };
  P: {
    padding: number;
  };
}
type TMetricGutterMap<MS extends string> = {
  [P in keyof TBaseGutterMap as `${MS}${P}`]: TBaseGutterMap[P];
};
type TUnionMetricGutterMap<U extends string> = {
  [K in U]: TMetricGutterMap<K>;
}[U];
type TGutterKeys = keyof typeof MetricsSizes;
type TGuttersUnion = TUnionMetricGutterMap<TGutterKeys>;
type TGutters = UnionToIntersection<TGuttersUnion>;

const Gutters = (): TGutters => {
  return StyleSheet.create({
    ...Object.entries(MetricsSizes).reduce(
      (acc, [key, value]) => ({
        ...acc,
        /* Margins */
        [`${key}BM`]: {
          marginBottom: value,
        },
        [`${key}TM`]: {
          marginTop: value,
        },
        [`${key}RM`]: {
          marginRight: value,
        },
        [`${key}LM`]: {
          marginLeft: value,
        },
        [`${key}VM`]: {
          marginVertical: value,
        },
        [`${key}HM`]: {
          marginHorizontal: value,
        },
        [`${key}M`]: {
          margin: value,
        },
        /* Paddings */
        [`${key}B`]: {
          paddingBottom: value,
        },
        [`${key}TP`]: {
          paddingTop: value,
        },
        [`${key}RP`]: {
          paddingRight: value,
        },
        [`${key}LP`]: {
          paddingLeft: value,
        },
        [`${key}VP`]: {
          paddingVertical: value,
        },
        [`${key}HP`]: {
          paddingHorizontal: value,
        },
        [`${key}P`]: {
          padding: value,
        },
      }),
      {},
    ),
  }) as TGutters;
};

export default Gutters;
