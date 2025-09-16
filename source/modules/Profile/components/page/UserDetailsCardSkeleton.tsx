import { View, Text } from 'react-native';
import React from 'react';

import { CustomizableSkeleton } from '../../../../components/common';
import useProfileStyle from './useProfileStyle';
import { UserIcon } from '../../../../assets/icons';
import { scale } from '../../../../theme/scale';

const UserDetailsCardSkeleton = () => {
    const { styles } = useProfileStyle();
    return (
        <View testID="skeleton-loader" style={styles.userDetailsContainer}>
            <CustomizableSkeleton card={1} borderRadius={100} style={styles.userIconContainer} />

            <CustomizableSkeleton card={1} style={[styles.editButton,{marginTop:scale(50)}]} />
        </View>
    );
};

export default UserDetailsCardSkeleton;
