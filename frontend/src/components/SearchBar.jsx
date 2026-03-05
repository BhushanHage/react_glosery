import { useState } from 'react';

export default function SearchBar({ placeholder = 'Search...', onChange }) {
  const [term, setTerm] = useState('');

  function handleChange(e) {
    const value = e.target.value;
    setTerm(value);
    if (onChange) onChange(value);
  }

  return (
    <input
      type="text"
      value={term}
      onChange={handleChange}
      placeholder={placeholder}
      className="border p-2 rounded w-full"
    />
  );
}
