import "./MenuCard.css";
import { useCart } from "../../context/CartContext";

// The curly braces in the parentheses unpack the props we receive, so inside
// the component we can just write name, price, and so on.
function MenuCard({ id, name, description, ingredients, price, dietary }) {
  const { addToCart } = useCart();
  return (
    <article className="menu-card">
      <div className="menu-card-header">
        <h3 className="menu-card-name">{name}</h3>
        {/* toFixed(2) shows the number with 2 decimals: 14 becomes 14.00 */}
        <span className="menu-card-price">${price.toFixed(2)}</span>
      </div>

      <p className="menu-card-description">{description}</p>

      {/* join(', ') turns the list into one line: "Beef, Onions, Tomato" */}
      <p className="menu-card-ingredients">
        <strong>Ingredients:</strong> {ingredients.join(", ")}
      </p>
      <div className="menu-card-footer">
        {dietary.length > 0 && (
          <ul className="menu-card-tags">
            {dietary.map((tag) => (
              <li className="menu-card-tag" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}

        {/* Clicking sends this dish's id, name and price to the cart */}
        <button
          className="btn btn-primary menu-card-button"
          onClick={() => addToCart({ id, name, price })}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default MenuCard;
