import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

jest.mock('framer-motion', () => {
  const ReactRuntime: any = require('react');
  const motionProps = new Set([
    'animate',
    'exit',
    'initial',
    'layout',
    'layoutId',
    'transition',
    'variants',
    'viewport',
    'whileHover',
    'whileInView',
    'whileTap',
  ]);

  return {
    useReducedMotion: () => false,
    motion: new Proxy(
      {},
      {
        get: (_, tag) =>
          ReactRuntime.forwardRef((props: any, ref: any) => {
            const cleanProps = Object.entries(props).reduce(
              (acc, [key, value]) => {
                if (!motionProps.has(key)) {
                  acc[key] = value;
                }

                return acc;
              },
              {} as Record<string, unknown>
            );

            return (
              ReactRuntime.createElement(
                tag as string,
                { ref, ...cleanProps },
                props.children
              )
            );
          })
      }
    ),
  };
});

const renderApp = () =>
  render(
    <BrowserRouter
      future={{
        v7_relativeSplatPath: true,
        v7_startTransition: true,
      }}
    >
      <App />
    </BrowserRouter>
  );

describe('App routes', () => {
  const dateOptions = new Intl.DateTimeFormat().resolvedOptions();

  beforeEach(() => {
    window.history.pushState({}, '', '/');
    window.localStorage.clear();
    jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['en-US']);
    jest.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
      ...dateOptions,
      timeZone: 'UTC',
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders the portfolio home page and featured work', () => {
    renderApp();

    expect(
      screen.getByRole('heading', {
        name: 'Julian Dower',
      })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/julian dower/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('link', { name: /play wissenwert/i })
    ).toHaveAttribute('href', 'https://wissenwert.juliandower.com');
    expect(
      screen.getByRole('link', { name: /open wisp-anchor/i })
    ).toHaveAttribute('href', 'https://wisp-anchor.juliandower.com');
    expect(
      screen.getByRole('link', { name: 'Open Claimberry' })
    ).toHaveAttribute('href', 'https://claimberry.juliandower.com');
    expect(
      screen.getByRole('link', { name: 'Open Snowarc' })
    ).toHaveAttribute('href', 'https://snowarc.juliandower.com');
    expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('href', '/cv');
    expect(screen.queryByRole('link', { name: /soundcloud/i })).not.toBeInTheDocument();
  });

  test('redirects /portfolio to the home experience', () => {
    window.history.pushState({}, '', '/portfolio');

    renderApp();

    expect(
      screen.getByRole('heading', {
        name: /julian dower/i,
      })
    ).toBeInTheDocument();
  });

  test('renders the contact page', () => {
    window.history.pushState({}, '', '/contact');

    renderApp();

    expect(
      screen.getByRole('heading', {
        name: 'Contact',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /email dower\.julian@gmail\.com/i })
    ).toHaveAttribute('href', 'mailto:dower.julian@gmail.com');
    expect(screen.queryByRole('link', { name: /soundcloud/i })).not.toBeInTheDocument();
  });

  test('defaults to German for a German-speaking region and remembers a manual override', () => {
    jest.mocked(Intl.DateTimeFormat.prototype.resolvedOptions).mockReturnValue({
      ...dateOptions,
      timeZone: 'Europe/Vienna',
    });
    const { unmount } = renderApp();

    expect(document.documentElement).toHaveAttribute('lang', 'de');
    expect(screen.getByRole('heading', { name: 'Projekte' })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Snowarc öffnen' })
    ).toHaveAttribute('href', 'https://snowarc.juliandower.com');

    fireEvent.click(screen.getByRole('button', { name: 'Auf Englisch wechseln' }));
    expect(document.documentElement).toHaveAttribute('lang', 'en');
    expect(screen.getByRole('heading', { name: 'Work' })).toBeInTheDocument();

    unmount();
    window.history.pushState({}, '', '/contact');
    renderApp();
    expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
  });

  test('uses a German browser language outside German-speaking regions', () => {
    jest.spyOn(window.navigator, 'languages', 'get').mockReturnValue(['de-CH']);
    window.history.pushState({}, '', '/cv');
    renderApp();

    expect(document.documentElement).toHaveAttribute('lang', 'de');
    expect(screen.getByRole('heading', { name: 'Berufserfahrung' })).toBeInTheDocument();
  });
});
