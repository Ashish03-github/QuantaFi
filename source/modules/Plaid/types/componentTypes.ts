import { BankAccount, Institution } from './accountTypes'
import { Transaction, DuplicateTransaction } from './transactionTypes'
import { ImportProgress, SyncStatus } from './syncTypes'

// Component Props Types
export interface BankAccountCardProps {
  account: BankAccount;
  onPress?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

export interface InstitutionSelectorProps {
  institutions: Institution[];
  onSelect: (institution: Institution) => void;
  loading?: boolean;
}

export interface ReconnectBannerProps {
  itemId: string;
  institutionName: string;
  reason: string;
  onReconnect: () => void;
  onDismiss: () => void;
  canDismiss?: boolean;
}

export interface ImportProgressBottomSheetProps {
  visible: boolean;
  progress: ImportProgress;
  onCancel?: () => void;
  onComplete?: () => void;
  onClose: () => void;
}

export interface DuplicateConfirmationBottomSheetProps {
  visible: boolean;
  duplicate: DuplicateTransaction;
  transaction1: Transaction;
  transaction2: Transaction;
  onKeepBoth: () => void;
  onMerge: (primaryId: string) => void;
  onDismiss: () => void;
  onClose: () => void;
}

export interface SyncStatusIndicatorProps {
  status: SyncStatus;
  lastSyncTime?: string;
  syncDuration?: number;
  onSync?: () => void;
  isLoading?: boolean;
  error?: string;
  size?: 'small' | 'medium' | 'large';
}


