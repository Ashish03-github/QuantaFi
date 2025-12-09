import { Milestone, MilestoneType } from '../types';
let dummyIdCounter = 1;
const generateDummyId = () => `dummy_milestone_${dummyIdCounter++}`;

export const getDummyMilestones = (debtId = '1234'): Milestone[] => {
  if (!debtId) return [];

  const now = new Date();
  const futureDate = new Date(now);
  futureDate.setMonth(futureDate.getMonth() + 6);
  const completedDate = new Date(now);
  completedDate.setDate(completedDate.getDate() - 1);

  return [
    {
      _id: generateDummyId(),
      debtId,
      name: 'First Payment Made',
      type: 'payment_count' as MilestoneType,
      targetValue: 1,
      currentValue: 1,
      progress: 100,
      isCompleted: true,
      completedAt: completedDate.toISOString(),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      _id: generateDummyId(),
      debtId,
      name: 'Balance Under $5,000',
      type: 'balance_threshold' as MilestoneType,
      targetValue: 5000,
      currentValue: 2500,
      progress: 50,
      isCompleted: false,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      _id: generateDummyId(),
      debtId,
      name: 'Pay Off 50% of Debt',
      type: 'custom_amount' as MilestoneType,
      targetValue: 10000,
      currentValue: 10000,
      progress: 100,
      isCompleted: true,
      completedAt: completedDate.toISOString(),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      _id: generateDummyId(),
      debtId,
      name: 'Debt Free by End of Year',
      type: 'date_based' as MilestoneType,
      targetValue: 0,
      currentValue: 0,
      progress: 30,
      isCompleted: false,
      targetDate: futureDate.toISOString().split('T')[0],
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      _id: generateDummyId(),
      debtId,
      name: '10 Payments Completed',
      type: 'payment_count' as MilestoneType,
      targetValue: 10,
      currentValue: 8,
      progress: 80,
      isCompleted: false,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      _id: generateDummyId(),
      debtId,
      name: 'Balance Under $1,000',
      type: 'balance_threshold' as MilestoneType,
      targetValue: 1000,
      currentValue: 500,
      progress: 50,
      isCompleted: false,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
  ];
};

let dummyMilestonesStore: Milestone[] = [];
export const initializeDummyMilestones = (debtId?: string) => {
  if (!debtId) {
    return;
  }
  const existingMilestones = dummyMilestonesStore.filter(m => m.debtId === debtId);
  if (existingMilestones.length === 0) {
    const initialMilestones = getDummyMilestones(debtId);
    dummyMilestonesStore.push(...initialMilestones);
  }
};
export const getDummyMilestonesFromStore = (debtId?: string): Milestone[] => {
  if (!debtId) return [];
  return dummyMilestonesStore.filter(m => m.debtId === debtId);
};

export const updateDummyMilestoneProgress = (
  milestoneId: string,
  progress: number,
  currentValue?: number,
): Milestone | null => {
  const milestone = dummyMilestonesStore.find(m => m._id === milestoneId);
  if (!milestone) return null;

  const updatedProgress = Math.max(0, Math.min(100, progress));
  const wasCompleted = milestone.isCompleted;
  const isNowCompleted = updatedProgress >= 100;

  milestone.progress = updatedProgress;
  if (currentValue !== undefined) {
    milestone.currentValue = currentValue;
  }
  milestone.updatedAt = new Date().toISOString();

  if (isNowCompleted && !wasCompleted) {
    milestone.isCompleted = true;
    milestone.completedAt = new Date().toISOString();
  } else if (!isNowCompleted && wasCompleted) {
    milestone.isCompleted = false;
    milestone.completedAt = undefined;
  }

  return milestone;
};




