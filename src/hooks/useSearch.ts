import { useState, useEffect, useCallback } from 'react';
import { DataService } from '../utils/dataService';
import { Resource } from '../types/resource';

interface UseSearchResult {
  query: string;
  results: Resource[];
  isSearching: boolean;
  setQuery: (query: string) => void;
  performSearch: (searchQuery: string) => void;
}

export const useSearch = (initialQuery: string = '', debounceMs: number = 300): UseSearchResult => {
  const [query, setQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [results, setResults] = useState<Resource[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Debounce the query
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  // Perform search when debounced query changes
  useEffect(() => {
    if (debouncedQuery.trim()) {
      const searchResults = DataService.searchResources(debouncedQuery);
      setResults(searchResults);
    } else {
      setResults([]);
    }
    setIsSearching(false);
  }, [debouncedQuery]);

  // Allow immediate search without debouncing
  const performSearch = useCallback((searchQuery: string) => {
    setQuery(searchQuery);
    setDebouncedQuery(searchQuery);
    if (searchQuery.trim()) {
      const searchResults = DataService.searchResources(searchQuery);
      setResults(searchResults);
    } else {
      setResults([]);
    }
    setIsSearching(false);
  }, []);

  return {
    query,
    results,
    isSearching,
    setQuery,
    performSearch,
  };
};
