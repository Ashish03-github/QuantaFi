import {View, Text, StyleSheet, FlatList} from 'react-native';
import React, {useState, useEffect, useMemo} from 'react';
import {Content} from '../../../components/common';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {DrawerNavigation} from '../../../navigation';
import {useGetActiveDebt, useGetPaymentSchedule} from '../hooks';
import {Milestone, Debt, MilestonePayload} from '../types';
import MilestoneCard from '../components/MilestoneCard';
import AddMilestoneSheet from '../components/AddMilestoneSheet';
import CelebrationModal from '../components/CelebrationModal';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale, verticalScale} from '../../../theme/scale';
import Material from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  getDummyMilestones,
  getDummyMilestonesFromStore,
  initializeDummyMilestones,
} from '../utils/dummyMilestoneData';

type DebtMilestoneRouteParams = {
  debtId?: string;
};

const DebtMilestone = () => {
  const navigation = useNavigation<DrawerNavigation>();
  const route =
    useRoute<RouteProp<{params: DebtMilestoneRouteParams}, 'params'>>();
  const {Colors, Fonts, Layout} = useTheme();
  const {debtId: routeDebtId} = route.params || {};
  const {activeDebt} = useGetActiveDebt();

  const debtId = useMemo(() => {
    if (routeDebtId) return routeDebtId;
    if (activeDebt && activeDebt.length > 0) return activeDebt[0]._id;
    return undefined;
  }, [routeDebtId, activeDebt]);

  const [currentBottomSheet, setCurrentBottomSheet] = useState<
    'addMilestone' | 'editMilestone' | ''
  >('');
  const [editingMilestone, setEditingMilestone] = useState<Milestone | null>(
    null,
  );
  const [celebrationMilestone, setCelebrationMilestone] =
    useState<Milestone | null>(null);
  const [recentlyCompleted, setRecentlyCompleted] = useState<Milestone | null>(
    null,
  );

  // const milestonesWithProgress = getDummyMilestones();
  const [milestonesWithProgress, setMilestonesWithProgress] = useState<
    Milestone[]
  >([]);
  const [previousMilestones, setPreviousMilestones] = useState<Milestone[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (debtId) {
      initializeDummyMilestones(debtId);
      const milestones = getDummyMilestonesFromStore(debtId);
      setMilestonesWithProgress(milestones);
      setPreviousMilestones(milestones);
      setIsInitialized(true);
    } else {
      setMilestonesWithProgress([]);
      setPreviousMilestones([]);
      setIsInitialized(false);
    }
  }, [debtId]);

  useEffect(() => {
    if (!isInitialized || milestonesWithProgress.length === 0) return;
    const newlyCompleted = milestonesWithProgress.find(
      milestone =>
        milestone.isCompleted &&
        !previousMilestones.find(
          prev => prev._id === milestone._id && prev.isCompleted,
        ),
    );

    if (newlyCompleted) {
      setRecentlyCompleted(newlyCompleted);
      setCelebrationMilestone(newlyCompleted);
    }

    setPreviousMilestones(milestonesWithProgress);
  }, [milestonesWithProgress, isInitialized]);

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const handleAddMilestone = () => {
    if (!debtId) {
      return;
    }
    setEditingMilestone(null);
    setCurrentBottomSheet('addMilestone');
  };

  const handleCreateMilestone = async (data: MilestonePayload) => {
    try {
      setCurrentBottomSheet('');
      setEditingMilestone(null);
    } catch (error) {
      console.error('Error creating milestone:', error);
    }
  };

  const handleCloseBottomSheet = () => {
    setCurrentBottomSheet('');
    setEditingMilestone(null);
  };

  const handleCloseCelebration = () => {
    setCelebrationMilestone(null);
    setTimeout(() => {
      setRecentlyCompleted(null);
    }, 500);
  };

  const getBottomSheetDetails = () => {
    const returnValue = {
      text: '',
      content: <></>,
      contentHeight: verticalScale(500),
      handleClose: () => {},
    };

    if (
      currentBottomSheet === 'addMilestone' ||
      currentBottomSheet === 'editMilestone'
    ) {
      returnValue.text = editingMilestone ? 'Edit Milestone' : 'Add Milestone';
      returnValue.contentHeight = verticalScale(420);
      returnValue.handleClose = handleCloseBottomSheet;
      returnValue.content = (
        <AddMilestoneSheet
          debtId={debtId || ''}
          milestone={editingMilestone || undefined}
          onSubmit={handleCreateMilestone}
          onCancel={handleCloseBottomSheet}
        />
      );
    }

    return returnValue;
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Material
        name="trophy-outline"
        size={scale(60)}
        color={Colors.textGrey}
      />
      <Text style={styles.emptyText}>No milestones yet</Text>
      <Text style={styles.emptySubtext}>
        Create your first milestone to track your debt progress
      </Text>
    </View>
  );

  const renderCelebrationCard = () => {
    if (!recentlyCompleted) return null;

    return (
      <View style={styles.celebrationCard}>
        <View style={styles.celebrationIconContainer}>
          <Material name="trophy" size={scale(40)} color="#FFD700" />
          <View style={styles.confettiContainer}>
            <View style={[styles.confettiDot, {backgroundColor: '#88E1FA'}]} />
            <View style={[styles.confettiDot, {backgroundColor: '#FF6B9D'}]} />
            <View style={[styles.confettiDot, {backgroundColor: '#FFD93D'}]} />
          </View>
        </View>
        <View style={styles.celebrationTextContainer}>
          <Text style={styles.celebrationTitle}>Congratulations!</Text>
          <Text style={styles.celebrationMessage}>
            You've reached your milestone
          </Text>
        </View>
      </View>
    );
  };

  return (
    <Content
      onBackPress={() => navigation.goBack()}
      headerText="Debt Milestones"
      bottomButtonLabel="Add Milestone"
      showBottomSheet={!!currentBottomSheet}
      bottomButtonOnPress={handleAddMilestone}
      bottomSheetTitle={getBottomSheetDetails().text}
      bottomSheetContent={getBottomSheetDetails().content}
      onCloseBottomSheet={getBottomSheetDetails().handleClose}
      bottomSheetHeight={getBottomSheetDetails().contentHeight}>
      <View style={styles.container}>
        {milestonesWithProgress.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={milestonesWithProgress}
            keyExtractor={item => item._id}
            renderItem={({item}) => <MilestoneCard milestone={item} />}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={renderCelebrationCard()}
          />
        )}
      </View>

      <CelebrationModal
        visible={!!celebrationMilestone}
        milestoneName={celebrationMilestone?.name || ''}
        onClose={handleCloseCelebration}
      />
    </Content>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    listContainer: {
      paddingBottom: verticalScale(20),
    },
    emptyContainer: {
      flex: 1,
      ...Layout.colCenter,
      ...Layout.justifyContentCenter,
      paddingHorizontal: scale(40),
    },
    emptyText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font600,
      color: Colors.white,
      marginTop: verticalScale(20),
      textAlign: 'center',
    },
    emptySubtext: {
      ...Fonts.smallFontSize,
      ...Fonts.font400,
      color: Colors.textGrey,
      marginTop: verticalScale(8),
      textAlign: 'center',
    },
    loadingContainer: {
      flex: 1,
      ...Layout.colCenter,
      ...Layout.justifyContentCenter,
    },
    loadingText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font400,
      color: Colors.white,
    },
    celebrationCard: {
      backgroundColor: Colors.backgroundColor,
      borderWidth: 1,
      borderColor: Colors.backgroundColor2,
      borderRadius: scale(20),
      padding: scale(16),
      marginTop: verticalScale(16),
      ...Layout.row,
      ...Layout.alignItemsCenter,
    },
    celebrationIconContainer: {
      position: 'relative',
      marginRight: scale(16),
    },
    confettiContainer: {
      position: 'absolute',
      top: -scale(5),
      left: -scale(5),
      ...Layout.row,
      gap: scale(4),
    },
    confettiDot: {
      width: scale(6),
      height: scale(6),
      borderRadius: scale(3),
    },
    celebrationTextContainer: {
      flex: 1,
    },
    celebrationTitle: {
      ...Fonts.defaultFontSize,
      ...Fonts.font700,
      color: Colors.white,
      marginBottom: scale(4),
    },
    celebrationMessage: {
      ...Fonts.smallFontSize,
      ...Fonts.font400,
      color: Colors.white,
    },
  });

export default DebtMilestone;
