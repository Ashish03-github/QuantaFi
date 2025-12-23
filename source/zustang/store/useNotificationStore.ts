import { create } from 'zustand';

interface NotificationData {
    id:string,
    title?:string,
    body?:string,
    data?:any
}

interface NotificationStore {
    unreadNotification: NotificationData | null;
    setUnreadNotification: (notification: NotificationData | null) => void;
    clearUnreadIfMatched: (id: string) => void;
    clearUnread: () => void;
}

export const useNotificationStore = create<NotificationStore>((set, get)=>({
    unreadNotification:null,
    setUnreadNotification : (notification) => set({unreadNotification:notification}),
    clearUnreadIfMatched : (id) => {
        let current = get().unreadNotification;
        if(current?.id === id) {
            set({unreadNotification:null});
        }
    },
    clearUnread: () => set({ unreadNotification: null }),
}));
