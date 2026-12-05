// Menu.jsx - the full menu page (just a shell for now)
import "./Menu.css";
import MenuCard from "../../components/MenuCard/MenuCard";
import { menuItems, categories } from "../../data/menuItems";
import { useState } from "react";

// The dietary options shown as checkboxes (they must match the tags in menuItems.js)
const dietaryOptions = ["vegan", "vegetarian", "gluten-free"];

// The cheapest and most expensive dish, worked out from the data, for the slider.
// The "..." spreads the list of prices into separate values for Math.min and Math.max.
const lowestPrice = Math.min(...menuItems.map((item) => item.price));
const highestPrice = Math.max(...menuItems.map((item) => item.price));
function Menu() {
  // What the visitor has typed in the search box
  const [searchTerm, setSearchTerm] = useState("");

  // Which category button is selected ("All" means no category filter)
  const [selectedCategory, setSelectedCategory] = useState("All");

  // The ticked dietary options, as a list (empty = no dietary filter)
  const [selectedDiets, setSelectedDiets] = useState([]);

  // The most the visitor wants to pay. It starts at the highest price so nothing is hidden.
  const [maxPrice, setMaxPrice] = useState(highestPrice);
  // Called when a checkbox is clicked: adds the option if it's missing, removes it if present
  const toggleDiet = (diet) => {
    if (selectedDiets.includes(diet)) {
      // filter() builds a NEW list without this option
      setSelectedDiets(selectedDiets.filter((d) => d !== diet));
    } else {
      // [...list, item] builds a NEW list with the option added at the end
      setSelectedDiets([...selectedDiets, diet]);
    }
  };

  // Puts every filter back to its starting value
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedDiets([]);
    setMaxPrice(highestPrice);
  };

  // true if at least one filter has been changed (decides if "Clear filters" shows)
  const filtersActive =
    searchTerm !== "" ||
    selectedCategory !== "All" ||
    selectedDiets.length > 0 ||
    maxPrice !== highestPrice;

  const filteredItems = menuItems.filter((item) => {
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(term) ||
      item.ingredients.join(" ").toLowerCase().includes(term);

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    // every() is true only if ALL the ticked options are satisfied.
    // With nothing ticked it is true, so no dish is hidden.
    // A vegan dish is also fine for someone who ticked "vegetarian".
    const matchesDiet = selectedDiets.every(
      (diet) =>
        item.dietary.includes(diet) ||
        (diet === "vegetarian" && item.dietary.includes("vegan")),
    );

    const matchesPrice = item.price <= maxPrice;

    // The dish is kept only if it passes all four checks
    return matchesSearch && matchesCategory && matchesDiet && matchesPrice;
  });
  return (
    <main>
      {/* The page banner: a dark area at the top, so the transparent navbar
          blends in just like it does on the home page */}
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            Our <span className="accent">Menu</span>
          </h1>
        </div>
      </section>

      <section className="menu-page">
        {/* THE FILTERS */}
        <div className="menu-filters">
          {/* value comes from state, and onChange updates the state on every keystroke.
              event.target.value is the text currently in the box. */}
          <input
            className="menu-search"
            type="search"
            placeholder="Search dishes or ingredients..."
            aria-label="Search the menu"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <div className="menu-categories">
            {/* ['All', ...categories] makes a new list with "All" in front of our categories */}
            {["All", ...categories].map((category) => (
              <button
                key={category}
                // The selected button also gets the "active" class
                className={
                  selectedCategory === category
                    ? "category-button active"
                    : "category-button"
                }
                // Clicking changes the state, and the page updates by itself
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          {/* DIETARY CHECKBOXES, PRICE SLIDER AND CLEAR BUTTON */}
          <div className="menu-extra-filters">
            <div className="diet-filters">
              {dietaryOptions.map((diet) => (
                <label className="diet-option" key={diet}>
                  {/* checked comes from state, and clicking calls toggleDiet */}
                  <input
                    type="checkbox"
                    checked={selectedDiets.includes(diet)}
                    onChange={() => toggleDiet(diet)}
                  />
                  {diet}
                </label>
              ))}
            </div>

            <div className="price-filter">
              <label htmlFor="max-price">
                Up to <strong>${maxPrice}</strong>
              </label>
              {/* event.target.value is always TEXT, so Number() turns it into a number */}
              <input
                id="max-price"
                type="range"
                min={lowestPrice}
                max={highestPrice}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
              />
            </div>

            {/* Drawn only when at least one filter is active */}
            {filtersActive && (
              <button className="clear-button" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* THE DISHES */}
        {categories.map((category) => {
          // Only the dishes of this category that passed the filters
          const itemsInCategory = filteredItems.filter(
            (item) => item.category === category,
          );

          // If nothing is left in this category, draw nothing for it
          if (itemsInCategory.length === 0) return null;

          return (
            <div className="menu-section" key={category}>
              <h2 className="menu-section-title">{category}</h2>
              <div className="menu-grid">
                {itemsInCategory.map((item) => (
                  <MenuCard
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    description={item.description}
                    ingredients={item.ingredients}
                    price={item.price}
                    dietary={item.dietary}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* If no dish passed the filters, show a message instead */}
        {filteredItems.length === 0 && (
          <p className="menu-empty">
            No dishes match your search. Try different words or another
            category.
          </p>
        )}
      </section>
    </main>
  );
}

export default Menu;
