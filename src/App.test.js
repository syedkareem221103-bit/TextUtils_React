import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders text analysis heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/enter the text to analyze below/i);
  expect(headingElement).toBeInTheDocument();
});

test('closes the alert when its close button is clicked', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /close alert/i }));

  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

test('applies dark mode styling when the toggle is enabled', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('switch', { name: /enable darkmode/i }));

  expect(document.querySelector('.app')).toHaveClass('dark');
  expect(screen.getByRole('heading', { name: /enter the text to analyze below/i }).parentElement)
    .toHaveClass('dark-mode');
  expect(screen.getByRole('textbox', { name: /text to analyze/i }))
    .toHaveClass('textform-area');
  expect(screen.getByRole('button', { name: /convert to uppercase/i }))
    .toHaveClass('textform-button');
});

test('shows the reference light-mode controls and removes extra spaces', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /your text summary/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /remove extra spaces/i })).toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: /text to analyze/i }))
    .toHaveClass('textform-area');

  fireEvent.change(screen.getByRole('textbox', { name: /text to analyze/i }), {
    target: { value: '  hello    world  ' },
  });
  fireEvent.click(screen.getByRole('button', { name: /remove extra spaces/i }));

  expect(screen.getByRole('textbox', { name: /text to analyze/i })).toHaveValue('hello world');
});

test('shows word and character counts when Analyze Text is clicked', () => {
  render(<App />);
  fireEvent.change(screen.getByRole('textbox', { name: /text to analyze/i }), {
    target: { value: 'Count these words' },
  });

  fireEvent.click(screen.getByRole('button', { name: /analyze text/i }));

  expect(screen.getByRole('status')).toHaveTextContent(
    'Words: 3 | Characters: 17',
  );
});
