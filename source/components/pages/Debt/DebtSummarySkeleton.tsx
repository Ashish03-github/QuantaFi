import { View, Text } from 'react-native';
import React from 'react';
import useDebtStyle from './useDebtStyle';
import { CustomizableSkeleton } from '../../common';
import { scale } from '../../../theme/scale';

const DebtSummarySkeleton = () => {
    const {  styles } = useDebtStyle();
    return (
        <View style={styles.remainingDebtAndInterestItemContainer}>
            <View style={styles.remainingDebtAndInterestContainer}>
                <CustomizableSkeleton card={1} style={styles.remainingDebtAndInterestItemSkeleted} />
                <CustomizableSkeleton card={1} style={styles.remainingDebtAndInterestItemSkeleted} />
            </View>

            <CustomizableSkeleton
                card={1}
                style={{
                    width:scale(300),
                    height:scale(16),
                    marginTop:scale(10),
                }}
            />

            <CustomizableSkeleton
                card={1}
                style={{
                    width:scale(250),
                    height:scale(16),
                    marginTop:scale(10),
                }}
            />
        </View>
    );
};

export default DebtSummarySkeleton;
