import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app heading', () => {
  render(<App />);
  const heading = screen.getByText(/welcome to skin care products/i);
  expect(heading).toBeInTheDocument();
});
