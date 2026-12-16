// Menu.jsx - displays menu items fetched from the database
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./Menu.css";
import MenuCard from "../../components/MenuCard/MenuCard";
import API_URL from "../../services/api";

// The dietary options shown as checkboxes
const dietaryOptions = ["vegan", "vegetarian", "gluten-free"];

function Menu() {
  const { t } = useTranslation();

  // Menu items received from the backend
  const [menuItems, setMenuItems] = useState([]);

  // Loading and error states for the API request
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDiets, setSelectedDiets] = useState([]);
  const [maxPrice, setMaxPrice] = useState(0);

  // Fetch available menu items when the page loads
  useEffect(() => {
    async function fetchMenu() {
      try {
        const response = await fetch(`${API_URL}/menu`);

        if (!response.ok) {
          throw new Error("Could not load the menu.");
        }

        const data = await response.json();

        // Make sure the response is an array
        if (!Array.isArray(data)) {
          throw new Error("The menu data is not in the expected format.");
        }

        setMenuItems(data);

        // Set the price slider to the highest price from the database
        if (data.length > 0) {
          const highest = Math.max(...data.map((item) => Number(item.price)));
          setMaxPrice(highest);
        }
      } catch (error) {
        console.error("Menu fetch error:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMenu();
  }, []);

  // Get the available categories from the database menu items
  const categories = [...new Set(menuItems.map((item) => item.category))];

  // Work out the cheapest and most expensive dishes
  const prices = menuItems.map((item) => Number(item.price));
  const lowestPrice = prices.length > 0 ? Math.min(...prices) : 0;
  const highestPrice = prices.length > 0 ? Math.max(...prices) : 0;

  // Translate category names while keeping their database values unchanged
  const translateCategory = (category) => {
    if (category === "All") return t("menu.all");

    const categoryKey = category.toLowerCase();
    return t(`menu.categories.${categoryKey}`, category);
  };

  // Add or remove a dietary option when its checkbox is clicked
  const toggleDiet = (diet) => {
    if (selectedDiets.includes(diet)) {
      setSelectedDiets(selectedDiets.filter((d) => d !== diet));
    } else {
      setSelectedDiets([...selectedDiets, diet]);
    }
  };

  // Reset all filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedDiets([]);
    setMaxPrice(highestPrice);
  };

  // Check whether any filter has been changed
  const filtersActive =
    searchTerm !== "" ||
    selectedCategory !== "All" ||
    selectedDiets.length > 0 ||
    maxPrice !== highestPrice;

  // Apply the selected filters to the database menu items
  const filteredItems = menuItems.filter((item) => {
    const term = searchTerm.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(term) ||
      (Array.isArray(item.ingredients)
        ? item.ingredients.join(" ").toLowerCase().includes(term)
        : false);

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    // Every selected dietary option must be satisfied
    const matchesDiet = selectedDiets.every(
      (diet) =>
        item.dietary?.includes(diet) ||
        (diet === "vegetarian" && item.dietary?.includes("vegan")),
    );

    const matchesPrice = Number(item.price) <= maxPrice;

    return matchesSearch && matchesCategory && matchesDiet && matchesPrice;
  });

  return (
    <main>
      {/* PAGE BANNER */}
      <section className="page-banner dark-section">
        <div className="page-banner-content">
          <p className="eyebrow eyebrow-wave">Okẹ́bo Restaurant</p>
          <h1 className="section-title">
            {t("menu.ourMenu")}{" "}
            <span className="accent">{t("menu.title")}</span>
          </h1>
        </div>
      </section>

      <section className="menu-page">
        {/* Show a message while the menu is loading */}
        {loading && <p>{t("menu.loading")}</p>}

        {/* Show an error if the request fails */}
        {!loading && error && (
          <p className="menu-empty">{t("menu.loadError")}</p>
        )}

        {/* Display the menu after it has loaded successfully */}
        {!loading && !error && (
          <>
            {/* FILTERS */}
            <div className="menu-filters">
              <input
                className="menu-search"
                type="search"
                placeholder={t("menu.search")}
                aria-label={t("menu.search")}
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <div className="menu-categories">
                {["All", ...categories].map((category) => (
                  <button
                    key={category}
                    className={
                      selectedCategory === category
                        ? "category-button active"
                        : "category-button"
                    }
                    onClick={() => setSelectedCategory(category)}
                  >
                    {translateCategory(category)}
                  </button>
                ))}
              </div>

              {/* DIETARY FILTERS AND PRICE SLIDER */}
              <div className="menu-extra-filters">
                <div className="diet-filters">
                  {dietaryOptions.map((diet) => (
                    <label className="diet-option" key={diet}>
                      <input
                        type="checkbox"
                        checked={selectedDiets.includes(diet)}
                        onChange={() => toggleDiet(diet)}
                      />
                      {t(`menu.dietary.${diet}`)}
                    </label>
                  ))}
                </div>

                {menuItems.length > 0 && (
                  <div className="price-filter">
                    <label htmlFor="max-price">
                      {t("menu.upTo")} <strong>${maxPrice}</strong>
                    </label>

                    <input
                      id="max-price"
                      type="range"
                      min={lowestPrice}
                      max={highestPrice}
                      value={maxPrice}
                      onChange={(event) =>
                        setMaxPrice(Number(event.target.value))
                      }
                    />
                  </div>
                )}

                {filtersActive && (
                  <button className="clear-button" onClick={clearFilters}>
                    {t("menu.clearFilters")}
                  </button>
                )}
              </div>
            </div>

            {/* MENU DISHES */}
            {categories.map((category) => {
              const itemsInCategory = filteredItems.filter(
                (item) => item.category === category,
              );

              if (itemsInCategory.length === 0) return null;

              return (
                <div className="menu-section" key={category}>
                  <h2 className="menu-section-title">
                    {translateCategory(category)}
                  </h2>

                  <div className="menu-grid">
                    {itemsInCategory.map((item) => (
                      <MenuCard
                        key={item.id ?? item.menu_item_id}
                        id={item.id ?? item.menu_item_id}
                        name={item.name}
                        description={item.description}
                        ingredients={item.ingredients ?? []}
                        price={Number(item.price)}
                        dietary={item.dietary ?? []}
                      />
                    ))}
                  </div>
                </div>
              );
            })}

            {/* EMPTY SEARCH RESULTS */}
            {filteredItems.length === 0 && (
              <p className="menu-empty">{t("menu.noResults")}</p>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Menu;
