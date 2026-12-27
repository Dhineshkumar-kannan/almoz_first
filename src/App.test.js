import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Almoz home experience', () => {
  render(<App />);
  expect(screen.getByText(/Build smarter/i)).toBeInTheDocument();
});
