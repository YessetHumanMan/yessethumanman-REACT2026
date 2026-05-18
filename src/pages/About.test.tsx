import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { About } from './About';

describe('About', () => {
  it('shows author info and RS School course link', () => {
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'About this app' })).toBeVisible();
    expect(screen.getByText('Author: Yesset Humanman.')).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'RS School React course' })
    ).toHaveAttribute('href', 'https://rs.school/courses/reactjs');
  });
});
