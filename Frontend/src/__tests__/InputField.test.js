import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import FormGroup from '../components/InputField';

describe('Unit testing [FormGroup] component', () => {
  const props = {
    controlId: 'exampleControlId',
    label: 'Example Label',
    type: 'text',
    placeholder: 'Example Placeholder',
    value: '',
    onChange: jest.fn(),
    errorMsg: '',
    children: null,
    disabled: false,
    readOnly: false,
  };

  it('Should [Render] label Correctly', () => {
    render(<FormGroup {...props} />);

    const label = screen.getByLabelText(props.label);
    
    expect(label).toBeInTheDocument();
  });

  it('Should displays an [error] message', () => {
    render(<FormGroup {...props} errorMsg="Example Error Message" />);

    const errorMsg = screen.getByText('Example Error Message');

    expect(errorMsg).toBeInTheDocument();
  });

  it('Should calls [onChange] callback on input change', () => {
    render(<FormGroup {...props} />);

    const input = screen.getByLabelText(props.label);

    fireEvent.change(input, { target: { value: 'example value' } });

    expect(props.onChange).toHaveBeenCalledWith(expect.any(Object));
  });

});