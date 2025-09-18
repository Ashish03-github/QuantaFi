import {useCallback} from 'react';
import {useToast} from '../../../hooks';
import {IBills} from '../types';

interface UseBillCardControllerProps {
  item: IBills;
  onEditPress?: (event: any) => void;
  onMarkPaidPress?: () => void;
}

export const useBillCardController = ({
  item,
  onEditPress,
  onMarkPaidPress,
}: UseBillCardControllerProps) => {
  const {showToast} = useToast();

  const paymentStatus = item.status === 'Paid' ? 'Paid' : 'Unpaid';
  const isMarkAsPaidDisabled = item.status === 'Paid';

  const handleMarkAsPaid = useCallback(() => {
    if (isMarkAsPaidDisabled) {
      showToast('warning', 'Bill is already marked as paid');
      return;
    }
    onMarkPaidPress?.();
  }, [isMarkAsPaidDisabled, onMarkPaidPress, showToast]);

  const handleEditPress = useCallback((event: any) => {
    onEditPress?.(event);
  }, [onEditPress]);

  return {
    paymentStatus,
    isMarkAsPaidDisabled,
    handleMarkAsPaid,
    handleEditPress,
  };
};
