jest.mock('../components/templateOption/TemplateOption', () => {
  return function MockTemplateOption() {
    return <div data-testid="template-option" />;
  };
});


import { screen, waitFor } from '@testing-library/react';
import Send from './Mailer.js';
import { renderWithStore } from '../test-utils';

describe('Send (Mailer) integration tests', () => {
  test('renders group dropdown from redux store', async () => {
    renderWithStore(<Send />, {
      preloadedState: {
        email: {
          groups: [{ _id: '1', name: 'Test Group' }],
          loading: false,
          error: null,
        },
      },
    });
    await waitFor(() => {
      expect(screen.getByText('Test Group')).toBeInTheDocument();
    });
  });

  test('shows loader when loading is true', async () => {
    renderWithStore(<Send />, {
      preloadedState: {
        email: {
          groups: [],
          loading: true,
          error: null,
        },
      },
    });
    await waitFor(() => {
      expect(screen.getByText(/loading please wait/i)).toBeInTheDocument();
    });
  });

  test('shows error message when API fails', async () => {
    renderWithStore(<Send />, {
      preloadedState: {
        email: {
          groups: [],
          loading: false,
          error: 'Failed to load groups',
        },
      },
    });
    await waitFor(() => {
      expect(screen.getByText(/Failed to load groups/i)).toBeInTheDocument();
    });
  });
});
