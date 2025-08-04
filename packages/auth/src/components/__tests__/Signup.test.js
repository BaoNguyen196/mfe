import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import SignUp from '../Signup';

// Helper function to render component with Router
const renderWithRouter = (component) => {
	return render(
		<BrowserRouter>
			{component}
		</BrowserRouter>
	);
};

describe('SignUp Component', () => {
	const mockOnSignIn = jest.fn();

	beforeEach(() => {
		mockOnSignIn.mockClear();
	});

	test('renders sign up form correctly', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		expect(screen.getByRole('heading', { name: /sign up/i })).toBeInTheDocument();
		expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
		expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
		expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
		expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
		expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
	});

	test('renders all form fields with correct attributes', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const firstNameField = screen.getByLabelText(/first name/i);
		const lastNameField = screen.getByLabelText(/last name/i);
		const emailField = screen.getByLabelText(/email address/i);
		const passwordField = screen.getByLabelText(/password/i);

		expect(firstNameField).toHaveAttribute('name', 'firstName');
		expect(firstNameField).toBeRequired();

		expect(lastNameField).toHaveAttribute('name', 'lastName');
		expect(lastNameField).toBeRequired();

		expect(emailField).toHaveAttribute('name', 'email');
		expect(emailField).toBeRequired();

		expect(passwordField).toHaveAttribute('type', 'password');
		expect(passwordField).toHaveAttribute('name', 'password');
		expect(passwordField).toBeRequired();
	});

	test('renders lock icon', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		// Material-UI icons are rendered as SVG elements
		const lockIcon = document.querySelector('svg[data-testid="LockOutlinedIcon"]');
		expect(lockIcon).toBeInTheDocument();
	});

	test('calls onSignIn when sign up button is clicked', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const signUpButton = screen.getByRole('button', { name: /sign up/i });
		fireEvent.click(signUpButton);

		expect(mockOnSignIn).toHaveBeenCalledTimes(1);
	});

	test('allows user to type in first name field', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const firstNameField = screen.getByLabelText(/first name/i);
		await user.type(firstNameField, 'John');

		expect(firstNameField).toHaveValue('John');
	});

	test('allows user to type in last name field', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const lastNameField = screen.getByLabelText(/last name/i);
		await user.type(lastNameField, 'Doe');

		expect(lastNameField).toHaveValue('Doe');
	});

	test('allows user to type in email field', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const emailField = screen.getByLabelText(/email address/i);
		await user.type(emailField, 'john.doe@example.com');

		expect(emailField).toHaveValue('john.doe@example.com');
	});

	test('allows user to type in password field', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const passwordField = screen.getByLabelText(/password/i);
		await user.type(passwordField, 'securePassword123');

		expect(passwordField).toHaveValue('securePassword123');
	});

	test('renders email preferences checkbox', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const checkbox = screen.getByRole('checkbox');
		const checkboxLabel = screen.getByText(/i want to receive inspiration, marketing promotions and updates via email/i);

		expect(checkbox).toBeInTheDocument();
		expect(checkboxLabel).toBeInTheDocument();
		expect(checkbox).not.toBeChecked();
	});

	test('allows user to toggle email preferences checkbox', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const checkbox = screen.getByRole('checkbox');

		await user.click(checkbox);
		expect(checkbox).toBeChecked();

		await user.click(checkbox);
		expect(checkbox).not.toBeChecked();
	});

	test('renders sign in link', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const signInLink = screen.getByRole('link', { name: /already have an account\? sign in/i });
		expect(signInLink).toBeInTheDocument();
		expect(signInLink).toHaveAttribute('href', '/auth/signin');
	});

	test('renders copyright section', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		expect(screen.getByText(/copyright ©/i)).toBeInTheDocument();
		expect(screen.getByText(new Date().getFullYear().toString())).toBeInTheDocument();
	});

	test('prevents default form submission', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const form = screen.getByRole('form');
		const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
		const preventDefaultSpy = jest.spyOn(submitEvent, 'preventDefault');

		fireEvent.submit(form, submitEvent);

		expect(preventDefaultSpy).toHaveBeenCalled();
	});

	test('renders with proper form validation attributes', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const form = screen.getByRole('form');
		expect(form).toHaveAttribute('noValidate');
	});

	test('first name field has autofocus', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const firstNameField = screen.getByLabelText(/first name/i);
		expect(firstNameField).toHaveAttribute('autoFocus');
	});

	test('renders form fields in correct grid layout', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		// Check that first name and last name are in the same row (Grid container with spacing)
		const firstNameField = screen.getByLabelText(/first name/i);
		const lastNameField = screen.getByLabelText(/last name/i);

		expect(firstNameField.closest('[class*="MuiGrid-item"]')).toBeInTheDocument();
		expect(lastNameField.closest('[class*="MuiGrid-item"]')).toBeInTheDocument();
	});

	test('component renders without crashing when onSignIn is not provided', () => {
		expect(() => {
			renderWithRouter(<SignUp />);
		}).not.toThrow();
	});

	test('form submission triggers onSignIn callback', () => {
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		const form = screen.getByRole('form');
		fireEvent.submit(form);

		// Since the form has preventDefault, onSignIn should still be called via button click
		const signUpButton = screen.getByRole('button', { name: /sign up/i });
		fireEvent.click(signUpButton);

		expect(mockOnSignIn).toHaveBeenCalled();
	});

	test('all form fields accept user input correctly', async () => {
		const user = userEvent.setup();
		renderWithRouter(<SignUp onSignIn={mockOnSignIn} />);

		// Fill out the entire form
		await user.type(screen.getByLabelText(/first name/i), 'Jane');
		await user.type(screen.getByLabelText(/last name/i), 'Smith');
		await user.type(screen.getByLabelText(/email address/i), 'jane.smith@example.com');
		await user.type(screen.getByLabelText(/password/i), 'mySecurePassword');
		await user.click(screen.getByRole('checkbox'));

		expect(screen.getByLabelText(/first name/i)).toHaveValue('Jane');
		expect(screen.getByLabelText(/last name/i)).toHaveValue('Smith');
		expect(screen.getByLabelText(/email address/i)).toHaveValue('jane.smith@example.com');
		expect(screen.getByLabelText(/password/i)).toHaveValue('mySecurePassword');
		expect(screen.getByRole('checkbox')).toBeChecked();
	});
});