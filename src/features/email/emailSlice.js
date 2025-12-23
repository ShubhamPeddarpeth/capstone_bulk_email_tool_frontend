import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchGroupsApi, sendMailApi } from './services/emailAPi';

export const fetchGroups = createAsyncThunk(
  'email/fetchGroups',
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetchGroupsApi();

     console.log(res)
      return res.data.groups;
    } catch (err) {
      return rejectWithValue('failed to load groups');
    }
  }
);

export const sendBulkMail = createAsyncThunk(
  'email/sendMail',
  async (payload, { rejectWithValue }) => {
    try {
      await sendMailApi(payload);
    } catch (err) {
      return rejectWithValue('Failed to send emails');
    }
  }
);

const emailSlice = createSlice({
  name: 'email',
  initialState: {
    groups: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGroups.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGroups.fulfilled, (state, action) => {
        state.loading = false;
        state.groups = action.payload;
      })
      .addCase(fetchGroups.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed'
      })
      .addCase(sendBulkMail.pending, (state) => {
        state.loading = true;
      })
      .addCase(sendBulkMail.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(sendBulkMail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default emailSlice.reducer;
