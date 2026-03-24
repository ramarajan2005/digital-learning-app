import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext';

function TestComponent() {
  const { isLoggedIn, role, user, login, logout } = useAuth();
  return (
    <div>
      <div data-testid="isLoggedIn">{isLoggedIn.toString()}</div>
      <div data-testid="role">{String(role)}</div>
      <div data-testid="user">{user ? user.name : 'null'}</div>
      <button onClick={() => login('student')}>Login Student</button>
      <button onClick={() => login('faculty')}>Login Faculty</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

describe('AuthContext', () => {
  it('provides default auth state', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
    expect(screen.getByTestId('role')).toHaveTextContent('null');
    expect(screen.getByTestId('user')).toHaveTextContent('null');
  });

  it('allows logging in as student', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    act(() => {
      screen.getByText('Login Student').click();
    });

    expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
    expect(screen.getByTestId('role')).toHaveTextContent('student');
    expect(screen.getByTestId('user')).toHaveTextContent('ramarajan s');
  });

  it('allows logging out', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    act(() => {
      screen.getByText('Login Student').click();
    });
    expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');

    act(() => {
      screen.getByText('Logout').click();
    });
    expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
    expect(screen.getByTestId('role')).toHaveTextContent('null');
  });
});
