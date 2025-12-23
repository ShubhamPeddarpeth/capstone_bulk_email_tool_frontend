import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';
import emailReducer from './features/email/emailSlice';

export function renderWithStore(
  ui,
  {
    preloadedState = {},
    store = configureStore({
      reducer: { email: emailReducer },
      preloadedState,
    }),
    route = '/',
  } = {}
) {
  return {
    ...render(
      <Provider store={store}>
        <MemoryRouter
          initialEntries={[route]}
          future={{ v7_relativeSplatPath: true, v7_startTransition: true }}
        >
          {ui}
        </MemoryRouter>
      </Provider>
    ),
    store,
  };
}
