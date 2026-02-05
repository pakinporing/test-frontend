import axios from 'axios';
import { useState, useEffect } from 'react';

export default function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const fetchData = async () => {
    try {
      const rs = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${searchTerm}`
      );
      setDebouncedSearch(rs.data.name);
    } catch (error: any) {
      console.log(error);
      if (error.response && error.response.data) {
        setDebouncedSearch(error.response.data);
      }
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchTerm) {
        fetchData();
      }
    }, 1000); // หน่วงเวลา 500ms

    return () => clearTimeout(handler); // เคลียร์ timeout ถ้าพิมพ์ใหม่ก่อนครบ 500ms
  }, [searchTerm]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border p-2"
      />
      <p>กำลังค้นหา: {debouncedSearch}</p>
    </div>
  );
}
