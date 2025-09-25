import { useState, useMemo } from "react";

export default function App() {
  const [query, setQuery] = useState("");

  const fruits = [
    "Apple",
    "Banana",
    "Orange",
    "Mango",
    "Pineapple",
    "Grapes",
    "Watermelon",
    "Strawberry",
    "Blueberry",
    "Kiwi",
  ];

  const filteredFruits = useMemo(() => {
    console.log("Filtering list..."); 
    return fruits.filter((fruit) =>
      fruit.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, fruits]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6">Fruit List Filter</h1>

      <input
        type="text"
        placeholder="Search fruit..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-6 p-2 border rounded-lg w-64 shadow"
      />

      <ul className="space-y-2">
        {filteredFruits.length > 0 ? (
          filteredFruits.map((fruit, index) => (
            <li
              key={index}
              className="p-3 bg-pink-200 border text-center rounded-lg shadow-sm hover:bg-pink-400 transition"
            >
              {fruit}
            </li>
          ))
        ) : (
          <p className="text-gray-500">No fruits found.</p>
        )}
      </ul>
    </div>
  );
}
