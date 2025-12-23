jest.mock('axios');

import emailReducer, { fetchGroups, sendBulkMail } from './emailSlice';

describe('emailSlice unit tests', () => {
  test('should return initial state', () => {
    const state = emailReducer(undefined, { type: 'unknown' });

    expect(state).toEqual({
      groups: [],
      loading: false,
      error: null,
    });
  });

  test('should set loading true when fetchGroups pending', () => {
    const state = emailReducer(undefined, fetchGroups.pending());

    expect(state.loading).toBe(true);
  });

  test('should store groups when fetchGroups fulfilled', () => {
    const mockGroups = [{ _id: '1', name: 'Test Group' }];

    const state = emailReducer(undefined, fetchGroups.fulfilled(mockGroups));

    expect(state.groups).toEqual(mockGroups);
    expect(state.loading).toBe(false);
  });

  test('should set error when fetchGroups rejected', () => {
    const state = emailReducer(
      undefined,
      fetchGroups.rejected(null, null, 'Failed')
    );

    expect(state.error).toBeTruthy();
    expect(state.loading).toBe(false);
  });

  test('should set loading when sending mail', () => {
    const state = emailReducer(undefined, sendBulkMail.pending());

    expect(state.loading).toBe(true);
  });
});
