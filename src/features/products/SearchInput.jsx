import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from './productsSlice';
import debounce from 'lodash/debounce';

const SearchInput = () => {
    const dispatch = useDispatch();
    const searchTerm = useSelector(state => state.products.searchTerm);
    const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

    const debouncedSearch = useMemo(
        () => debounce((term) => {
            dispatch(setSearchTerm(term));
        }, 400),
        [dispatch]
    );

    useEffect(() => {
        debouncedSearch(localSearchTerm);
        return () => debouncedSearch.cancel();
    }, [localSearchTerm, debouncedSearch]);

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Search products..."
                value={localSearchTerm}
                onChange={(e) => setLocalSearchTerm(e.target.value)}
            />
            {localSearchTerm && (
                <button onClick={() => setLocalSearchTerm('')}>✕</button>
            )}
        </div>
    );
};

export default SearchInput;
