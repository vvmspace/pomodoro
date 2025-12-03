import React from 'react';
import { render, waitFor } from '@testing-library/react';
import Home from '@/app/page';

describe('Document title', () => {
  test('shows countdown in title after render', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(document.title).toContain('25:00');
      expect(document.title).toContain('Trabajo');
    });
  });
});


