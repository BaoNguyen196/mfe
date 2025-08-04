import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

// Extract the Copyright component from Signin.js for testing
function Copyright() {
	return (
		<Typography variant="body2" color="textSecondary" align="center">
			{'Copyright © '}
			<Link color="inherit" to="/">
				Your Website
			</Link>{' '}
			{new Date().getFullYear()}
			{'.'}
		</Typography>
	);
}

// Mock Material-UI components for testing
jest.mock('@material-ui/core/Typography', () => {
	return function MockTypography({ children, ...props }) {
		return <div data-testid="typography" {...props}>{children}</div>;
	};
});

jest.mock('react-router-dom', () => ({
	...jest.requireActual('react-router-dom'),
	Link: ({ children, to, ...props }) => <a href={to} {...props}>{children}</a>
}));

// Helper function to render component with Router
const renderWithRouter = (component) => {
	return render(
		<BrowserRouter>
			{component}
		</BrowserRouter>
	);
};

describe('Copyright Component', () => {
	test('renders copyright text with current year', () => {
		renderWithRouter(<Copyright />);

		expect(screen.getByText(/copyright ©/i)).toBeInTheDocument();
		expect(screen.getByText(new Date().getFullYear().toString())).toBeInTheDocument();
	});

	test('renders website link', () => {
		renderWithRouter(<Copyright />);

		const websiteLink = screen.getByRole('link', { name: /your website/i });
		expect(websiteLink).toBeInTheDocument();
		expect(websiteLink).toHaveAttribute('href', '/');
	});

	test('displays proper text structure', () => {
		renderWithRouter(<Copyright />);

		const copyrightElement = screen.getByTestId('typography');
		expect(copyrightElement).toHaveTextContent(`Copyright © Your Website ${new Date().getFullYear()}.`);
	});
});