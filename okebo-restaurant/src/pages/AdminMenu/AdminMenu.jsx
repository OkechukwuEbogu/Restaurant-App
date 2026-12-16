import { useEffect, useState } from "react";
import API_URL from "../../services/api";
import "./AdminMenu.css";

// Initial form values
const emptyForm = {
  name: "",
  category: "Starters",
  description: "",
  ingredients: "",
  price: "",
  dietary: "",
  available: true,
};

function AdminMenu() {
  const [menuItems, setMenuItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch every menu item, including unavailable items
  async function fetchMenuItems() {
    try {
      const response = await fetch(`${API_URL}/menu/all`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load menu items.");
      }

      if (!Array.isArray(data)) {
        throw new Error("Unexpected menu data.");
      }

      setMenuItems(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMenuItems();
  }, []);

  // Update form fields
  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  // Reset the form and cancel editing
  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setMessage("");
  }

  // Prepare an existing item for editing
  function handleEdit(item) {
    setForm({
      name: item.name || "",
      category: item.category || "Starters",
      description: item.description || "",
      ingredients: Array.isArray(item.ingredients)
        ? item.ingredients.join(", ")
        : "",
      price: item.price ?? "",
      dietary: Array.isArray(item.dietary) ? item.dietary.join(", ") : "",
      available: Boolean(item.available),
    });

    setEditingId(item.id ?? item.menu_item_id);
    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Add a new item or update an existing one
  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    // Convert comma-separated text into arrays
    const menuData = {
      name: form.name.trim(),
      category: form.category,
      description: form.description.trim(),
      ingredients: form.ingredients
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      price: Number(form.price),
      dietary: form.dietary
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean),
      available: form.available,
    };

    try {
      const url = editingId
        ? `${API_URL}/menu/${editingId}`
        : `${API_URL}/menu`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(menuData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save menu item.");
      }

      setMessage(data.message);
      setForm(emptyForm);
      setEditingId(null);

      await fetchMenuItems();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  // Delete a menu item
  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this menu item?",
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/menu/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not delete menu item.");
      }

      setMessage(data.message);
      await fetchMenuItems();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <main className="admin-menu">
      <div className="admin-menu-heading">
        <p className="admin-menu-eyebrow">OKEBO RESTAURANT</p>
        <h1>Menu Management</h1>
        <p>Manage your restaurant dishes, prices and availability.</p>
      </div>

      {/* ADD / EDIT FORM */}
      <section className="admin-menu-form-section">
        <h2>{editingId ? "Edit Menu Item" : "Add New Menu Item"}</h2>

        {error && <p className="admin-menu-error">{error}</p>}
        {message && <p className="admin-menu-message">{message}</p>}

        <form className="admin-menu-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <label>
              Dish Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Category
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="Starters">Starters</option>
                <option value="Mains">Mains</option>
                <option value="Desserts">Desserts</option>
                <option value="Beverages">Beverages</option>
              </select>
            </label>

            <label>
              Price ($)
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
              />
            </label>

            <label className="admin-availability-field">
              <input
                type="checkbox"
                name="available"
                checked={form.available}
                onChange={handleChange}
              />
              Available for customers
            </label>
          </div>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="3"
            />
          </label>

          <label>
            Ingredients
            <input
              name="ingredients"
              value={form.ingredients}
              onChange={handleChange}
              placeholder="Beef, Onions, Tomatoes"
              required
            />
          </label>

          <label>
            Dietary Tags
            <input
              name="dietary"
              value={form.dietary}
              onChange={handleChange}
              placeholder="vegan, vegetarian, gluten-free"
            />
          </label>

          <div className="admin-form-actions">
            <button
              type="submit"
              className="admin-save-button"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Menu Item"
                  : "Add Menu Item"}
            </button>

            {editingId && (
              <button
                type="button"
                className="admin-cancel-button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </div>
        </form>
      </section>

      {/* MENU ITEM LIST */}
      <section className="admin-menu-list-section">
        <div className="admin-menu-list-heading">
          <h2>All Menu Items</h2>
          <span>{menuItems.length} items</span>
        </div>

        {loading ? (
          <p>Loading menu items...</p>
        ) : menuItems.length === 0 ? (
          <p>No menu items found.</p>
        ) : (
          <div className="admin-menu-list">
            {menuItems.map((item) => {
              const id = item.id ?? item.menu_item_id;

              return (
                <article className="admin-menu-item" key={id}>
                  <div className="admin-menu-item-info">
                    <div className="admin-menu-item-top">
                      <h3>{item.name}</h3>
                      <strong>${Number(item.price).toFixed(2)}</strong>
                    </div>

                    <p className="admin-menu-item-category">{item.category}</p>

                    <p>{item.description}</p>

                    <p className="admin-menu-item-ingredients">
                      <strong>Ingredients:</strong>{" "}
                      {item.ingredients?.join(", ") || "None listed"}
                    </p>

                    <div className="admin-menu-item-status">
                      <span
                        className={
                          item.available
                            ? "admin-available"
                            : "admin-unavailable"
                        }
                      >
                        {item.available ? "Available" : "Unavailable"}
                      </span>
                    </div>
                  </div>

                  <div className="admin-menu-item-actions">
                    <button onClick={() => handleEdit(item)}>Edit</button>

                    <button
                      className="admin-delete-button"
                      onClick={() => handleDelete(id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminMenu;
