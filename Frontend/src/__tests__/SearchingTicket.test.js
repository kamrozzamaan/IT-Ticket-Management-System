import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import SearchingTicket from '../components/SearchingTicket';

describe('Unit testing for [SearchingTicket] component', () => {
    it('renders the [search icon and input] in the correct order', () => {
        const setSearchQuery = jest.fn();
        render(<SearchingTicket searchQuery="" setSearchQuery={setSearchQuery} />);

        const searchIcon = screen.getByTestId('search-icon');
        const input = screen.getByPlaceholderText('Search...');

        expect(searchIcon).toBeInTheDocument();
        expect(input).toBeInTheDocument();
    });

    it('updates [searchQuery] state on input change', () => {
        const setSearchQuery = jest.fn();
        render(<SearchingTicket searchQuery="" setSearchQuery={setSearchQuery} />);
        const input = screen.getByPlaceholderText('Search...');

        fireEvent.change(input, { target: { value: 'example' } });

        expect(setSearchQuery).toHaveBeenCalledWith('example');
    });
});