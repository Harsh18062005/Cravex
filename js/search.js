// CraveX Food Search & Filter Engine

const Search = {
  /**
   * Filter and sort the foods array based on multiple conditions
   * @param {Array} foods - Original food array
   * @param {Object} criteria - Search/Filter options { query, category, maxPrice, sortBy, vegOnly }
   */
  filter: function(foods, criteria) {
    let results = [...foods];

    // 1. Text Search Query (Matches name, description, ingredients, or category)
    if (criteria.query && criteria.query.trim() !== '') {
      const q = criteria.query.toLowerCase().trim();
      results = results.filter(f => 
        f.name.toLowerCase().includes(q) || 
        f.description.toLowerCase().includes(q) ||
        f.ingredients.some(ing => ing.toLowerCase().includes(q)) ||
        f.category.toLowerCase().includes(q)
      );
    }

    // 2. Category Filter ('all' or specific categories)
    if (criteria.category && criteria.category !== 'all') {
      const cat = criteria.category.toLowerCase().trim();
      results = results.filter(f => f.category === cat);
    }

    // 3. Price Filter (Maximum Limit)
    if (criteria.maxPrice && criteria.maxPrice > 0) {
      results = results.filter(f => f.price <= Number(criteria.maxPrice));
    }

    // 4. Veg / Non-Veg Badge Filters
    if (criteria.vegOnly) {
      results = results.filter(f => f.veg === true);
    }

    // 5. Sorting
    if (criteria.sortBy) {
      switch (criteria.sortBy) {
        case 'price-low':
          results.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          results.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          results.sort((a, b) => b.rating - a.rating);
          break;
        case 'calories':
          results.sort((a, b) => a.calories - b.calories);
          break;
        case 'delivery':
          results.sort((a, b) => a.deliveryTime - b.deliveryTime);
          break;
        default:
          // Default: Popularity/Rating
          results.sort((a, b) => b.rating - a.rating);
      }
    }

    return results;
  }
};
