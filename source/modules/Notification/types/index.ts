// Notification Types
export interface Notification {
  _id: string;
  userId: string;
  message: string;
  type: string;
  read: boolean;
  createdAt: string;
  __v: number;
}

export interface NotificationGroup {
  date: string;
  notifications: Notification[];
}

export interface NotificationsResponse {
  success: boolean;
  message?: string;
  currentPage: number;
  totalPages: number;
  totalNotifications: number;
  data: NotificationGroup[];
}

export interface INotificationPreferenceResponse {
  success: boolean;
  message: string;
  user: IUser;
}

export interface IGetAllNotificationsRes {
  data: {
    items: {
      docs: [];
      limit: number;
      page: number;
      totalPages: number;
      totalDocs: number;
    };
  };
}

// Re-export IUser if needed (assuming it's defined elsewhere)
export interface IUser {
  // Add IUser properties here if needed
  [key: string]: any;
}
