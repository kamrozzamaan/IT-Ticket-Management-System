import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import SortableColumn from '../components/SortableColumn';

describe('Unit testing for [SortableColumn] component', () => {
  it('Renders [label]', () => {
    render(<SortableColumn label="EmployeeId" />);

    const labelElement = screen.getByText(/EmployeeId/i);
    
    expect(labelElement).toBeInTheDocument();
  });
});

