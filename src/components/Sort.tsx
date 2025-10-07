import React from 'react';
import Select, { SingleValue, StylesConfig } from 'react-select';

interface SortOption {
  value: 'date' | 'priority';
  label: string;
}

interface SortSelectProps {
  sortBy: 'date' | 'priority';
  setSortBy: (value: 'date' | 'priority') => void;
}

const options: SortOption[] = [
  { value: 'date', label: 'Sort by Date Added' },
  { value: 'priority', label: 'Sort by Priority' },
];

const customStyles: StylesConfig<SortOption, false> = {
  control: (provided) => ({
    ...provided,
    borderRadius: '3px',
    paddingInline: '10px',
    fontSize: '1.2rem',
    textAlign: 'center',
    minHeight: '40px',
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected ? '#ffd166' : state.isFocused ? '#f0f0f0' : 'white',
    color: '#000',
    textAlign: 'center',
  }),
  singleValue: (provided) => ({
    ...provided,
    textAlign: 'center',
  }),
};

export default function SortSelect({ sortBy, setSortBy }: SortSelectProps) {
  const handleChange = (option: SingleValue<SortOption>) => {
    if (option) setSortBy(option.value);
  };

  return (
    <Select
      value={options.find((o) => o.value === sortBy)}
      onChange={handleChange}
      options={options}
      styles={customStyles}
      isSearchable={false}
    />
  );
}