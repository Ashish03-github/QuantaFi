import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { CustomizableSkeleton } from '../../../components/common';
import { useNotificationStyle } from '../styles';
import { scale } from '../../../theme/scale';

const dummyData = [
  {
    date: '',
    notifications: [
      { _id: '680f5e8860e0264c7a4da061' },
      { _id: '680f5e8860e0264c7a4da059' },
      { _id: '680f5e8860e0264c7a4da058' },
    ],
  },
  {
    date: '',
    notifications: [
      { _id: '680f5e8860e0264c7a4da099' },
      { _id: '680f5e8860e0264c7a4da061' },
    ],
  },
  {
    date: '',
    notifications: [
      { _id: '680f5e8860e0264c7a4da061' },
      { _id: '680f5e8860e0264c7a4da059' },
      { _id: '680f5e8860e0264c7a4da058' },
    ],
  },
];

const SkeletonList = () => {
  const { styles } = useNotificationStyle();

  const renderGroup = ({ item }: { item: typeof dummyData[0] }) => (
    <View style={{ marginTop: scale(10) }}>
      <Text style={styles.cardDateText}>{item.date}</Text>
      {item.notifications.map((_, i) => (
        <CustomizableSkeleton
          key={`${item.date}-${i}`}
          card={1}
          cardHeight={75}
          borderRadius={20}
          style={{ marginTop: scale(8) }}
        />
      ))}
    </View>
  );

  return (
    <FlatList
      data={dummyData}
      keyExtractor={(_, index) => index.toString()}
      renderItem={renderGroup}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default React.memo(SkeletonList);
