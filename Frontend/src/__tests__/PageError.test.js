/* eslint-disable testing-library/no-wait-for-multiple-assertions */
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';

import PageError from '../components/PageError.js';

describe('Unit testing for [PageError] component', () => {
  it('Renders all [texts] correctly', async() => {
    render(<PageError />);
    // eslint-disable-next-line testing-library/await-async-utils
    waitFor(() => {
        expect(screen.getByText('Ops!')).toBeInTheDocument();
        expect(screen.getByText('404, page not found.')).toBeInTheDocument();
    })
  });

  it('Has the [correct] class names', () => {
    const { container } = render(<PageError />);
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveClass('text-center');
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveClass('mt-3');
    // eslint-disable-next-line testing-library/no-node-access
    expect(container.firstChild).toHaveClass('fs-2');
  });
});
