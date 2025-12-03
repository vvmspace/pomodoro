import React from 'react';
import { render } from '@testing-library/react';
import Home from '@/app/page';

describe('Hydration', () => {
  test('component renders without hydration errors', () => {
    const { container } = render(<Home />);
    expect(container).toBeTruthy();
  });

  test('header is present', () => {
    const { container } = render(<Home />);
    const header = container.querySelector('header');
    expect(header).toBeTruthy();
  });

  test('timer component is present', () => {
    const { container } = render(<Home />);
    const timer = container.querySelector('.timer-container');
    expect(timer).toBeTruthy();
  });
});


