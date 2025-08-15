import React from 'react';

const Header = ({ searchTerm, setSearchTerm, selectedCategory, setSelectedCategory }) => {
  const categories = ["All", "Tech", "Travel", "Food"];

  return (
    <header className="header">
      <h1>My Blog</h1>
      <input
        type="text"
        placeholder="Search posts..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={selectedCategory === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Header;
