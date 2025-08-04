# Auth Package Testing

This package includes comprehensive unit tests for the authentication components.

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

## Test Structure

The tests are organized in the `src/components/__tests__/` directory:

- `Signin.test.js` - Tests for the SignIn component
- `Signup.test.js` - Tests for the SignUp component  
- `Copyright.test.js` - Tests for the Copyright component

## Test Coverage

The tests cover:

### SignIn Component
- ✅ Renders correctly with all form fields
- ✅ Form field validation attributes
- ✅ User interactions (typing, clicking)
- ✅ Callback function execution
- ✅ Navigation links
- ✅ Form submission prevention
- ✅ Accessibility attributes

### SignUp Component  
- ✅ Renders correctly with all form fields
- ✅ Form field validation attributes
- ✅ User interactions (typing, checking boxes)
- ✅ Callback function execution
- ✅ Navigation links
- ✅ Grid layout structure
- ✅ Form submission prevention

### Copyright Component
- ✅ Displays current year
- ✅ Website link functionality
- ✅ Text structure

## Testing Dependencies

- **Jest**: Testing framework
- **React Testing Library**: React component testing utilities
- **@testing-library/jest-dom**: Custom Jest matchers
- **@testing-library/user-event**: User interaction simulation

## Mock Requirements

The tests include proper mocking for:
- React Router DOM navigation
- Material-UI components and themes
- CSS/style imports