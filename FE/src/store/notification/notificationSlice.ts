import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { INotificationDto } from '@/services/notification/notification.service';

interface NotificationState {
  items: INotificationDto[];
  unreadCount: number;
}

const initialState: NotificationState = {
  items: [],
  unreadCount: 0,
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    setNotifications(state, action: PayloadAction<INotificationDto[]>) {
      state.items = action.payload;
      state.unreadCount = action.payload.filter((x) => !x.isRead).length;
    },

    setUnreadCount(state, action: PayloadAction<number>) {
      state.unreadCount = action.payload;
    },

    markAsRead(state, action: PayloadAction<string>) {
      state.unreadCount = Math.max(0, state.unreadCount - 1);
    },
  },
});

export const { setNotifications, setUnreadCount, markAsRead } = notificationSlice.actions;

export default notificationSlice.reducer;
