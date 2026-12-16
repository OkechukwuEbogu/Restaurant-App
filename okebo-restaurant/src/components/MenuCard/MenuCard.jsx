import "./MenuCard.css";
import { useCart } from "../../context/CartContext";
import { useTranslation } from "react-i18next";

function MenuCard({ id, name, description, ingredients, price, dietary }) {
  const { addToCart } = useCart();
  const { t } = useTranslation();

  // Translate ingredient names
  const translateIngredient = (ingredient) => {
    return t(`menu.ingredientsList.${ingredient}`, ingredient);
  };

  // Translate dietary labels
  const translateDietary = (tag) => {
    return t(`menu.dietary.${tag}`, tag);
  };

  return (
    <article className="menu-card">
      <div className="menu-card-header">
        <h3 className="menu-card-name">{name}</h3>
        <span className="menu-card-price">${price.toFixed(2)}</span>
      </div>

      <p className="menu-card-description">{description}</p>

      <p className="menu-card-ingredients">
        <strong>{t("menu.ingredients")}:</strong>{" "}
        {ingredients.map(translateIngredient).join(", ")}
      </p>

      <div className="menu-card-footer">
        {dietary.length > 0 && (
          <ul className="menu-card-tags">
            {dietary.map((tag) => (
              <li className="menu-card-tag" key={tag}>
                {translateDietary(tag)}
              </li>
            ))}
          </ul>
        )}

        <button
          className="btn btn-primary menu-card-button"
          onClick={() => addToCart({ id, name, price })}
        >
          {t("menu.addToCart")}
        </button>
      </div>
    </article>
  );
}

export default MenuCard;
