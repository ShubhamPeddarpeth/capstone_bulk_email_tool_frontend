import { createSlice, createAsyncThunk } from '@reactjs/toolkit';
import { sendBulkEmails } from './services/emailApi';

export const sendEmailsThunk = createAsyncTHunk(
  'email/send',
  async (payload, { rejectWithValue }) => {
    try {
      const res = await sendBulkEmails(payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || 'Bulk email failed'
      );
    }
  }
);

const emailSlice = createSlice({
  name: 'email',
  initailState: {
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sendEmailsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendEmailsThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(sendBulkEmails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default emailSlice.reducer;
