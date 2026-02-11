import { createSlice } from '@reduxjs/toolkit';

export const appSlice = createSlice({
  name: 'app',
  initialState: {
    roomId: null,
  },
  reducers: {
    enterRoom: (state, action) => {
      state.roomId = action.payload.roomId;
    },
  },
});

// Export actions
export const { enterRoom } = appSlice.actions;

export const selectRoomId = (state) => state.app.roomId;
// Export reducer
export default appSlice.reducer;
