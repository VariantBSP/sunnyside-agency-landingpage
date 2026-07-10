import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Sunnyside landing page routing', () => {
  it('renders the home hero section by default', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getByRole('heading', { name: /we are creatives/i })).toBeInTheDocument();
  });

  it('shows the about page content for the about route', () => {
    window.history.pushState({}, '', '/about');
    render(<App />);

    expect(screen.getByRole('heading', { name: /about sunnyside/i })).toBeInTheDocument();
  });
});
