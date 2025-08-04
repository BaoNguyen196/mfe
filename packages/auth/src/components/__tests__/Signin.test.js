import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import SignIn from '../Signin';

// Helper function to render component with Router
const renderWithRouter = (component) => {
	return render(
		<BrowserRouter>
			{component}
		</BrowserRouter>
	);
};

describe('SignIn Component', () => {
	const mockOnSignIn = jest.fn();

	beforeEach(() => {
		mockOnSignIn.mockClear();
	});

	test('renders sign in form correctly', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		expect(screen.getByRole('heading', { name: /sign in/i })).toBeInTheDocument();
		expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
		expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
		expect(screen.getByRole('checkbox', { name: /remember me/i })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
	});

	test('renders all form fields with correct attributes', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const emailField = screen.getByLabelText(/email address/i);
		const passwordField = screen.getByLabelText(/password/i);

		expect(emailField).toHaveAttribute('type', 'email');
		expect(emailField).toHaveAttribute('name', 'email');
		expect(emailField).toBeRequired();

		expect(passwordField).toHaveAttribute('type', 'password');
		expect(passwordField).toHaveAttribute('name', 'password');
		expect(passwordField).toBeRequired();
	});

	test('renders lock icon', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		// Material-UI icons are rendered as SVG elements
		const lockIcon = document.querySelector('svg[data-testid="LockOutlinedIcon"]');
		expect(lockIcon).toBeInTheDocument();
	});

	test('calls onSignIn when sign in button is clicked', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const signInButton = screen.getByRole('button', { name: /sign in/i });
		fireEvent.click(signInButton);

		expect(mockOnSignIn).toHaveBeenCalledTimes(1);
	});

	test('allows user to type in email field', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const emailField = screen.getByLabelText(/email address/i);
		await user.type(emailField, 'test@example.com');

		expect(emailField).toHaveValue('test@example.com');
	});

	test('allows user to type in password field', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const passwordField = screen.getByLabelText(/password/i);
		await user.type(passwordField, 'password123');

		expect(passwordField).toHaveValue('password123');
	});

	test('allows user to toggle remember me checkbox', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const checkbox = screen.getByRole('checkbox', { name: /remember me/i });
		expect(checkbox).not.toBeChecked();

		await user.click(checkbox);
		expect(checkbox).toBeChecked();

		await user.click(checkbox);
		expect(checkbox).not.toBeChecked();
	});

	test('renders sign up link', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const signUpLink = screen.getByRole('link', { name: /don't have an account\? sign up/i });
		expect(signUpLink).toBeInTheDocument();
		expect(signUpLink).toHaveAttribute('href', '/auth/signup');
	});

	test('renders copyright section', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		expect(screen.getByText(/copyright ©/i)).toBeInTheDocument();
		expect(screen.getByText(new Date().getFullYear().toString())).toBeInTheDocument();
	});

	test('prevents default form submission', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const form = screen.getByRole('form');
		const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
		const preventDefaultSpy = jest.spyOn(submitEvent, 'preventDefault');

		fireEvent.submit(form, submitEvent);

		expect(preventDefaultSpy).toHaveBeenCalled();
	});

	test('renders with proper form validation attributes', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const form = screen.getByRole('form');
		expect(form).toHaveAttribute('noValidate');
	});

	test('email field has autofocus', () => {
		renderWithRouter(<SignIn onSignIn={mockOnSignIn} />);

		const emailField = screen.getByLabelText(/email address/i);
		expect(emailField).toHaveAttribute('autoFocus');
	});

	test('component renders without crashing when onSignIn is not provided', () => {
		expect(() => {
			renderWithRouter(<SignIn />);
		}).not.toThrow();
	});
});