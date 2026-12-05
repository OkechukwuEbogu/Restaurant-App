import "./Home.css";
import { LuSoup, LuFlame, LuLeaf, LuWine } from "react-icons/lu";
import gallery1 from "../../assets/images/gallery-1.jpg";
import gallery2 from "../../assets/images/gallery-2.jpg";
import gallery3 from "../../assets/images/gallery-3.jpg";
import gallery4 from "../../assets/images/gallery-4.jpg";
import gallery5 from "../../assets/images/gallery-5.png";
import selectionImg from "../../assets/images/chefs-selection.jpg";
import { FaStar } from "react-icons/fa";
import ReservationForm from "../../components/ReservationForm/ReservationForm";
import reservationImg from "../../assets/images/reservation.jpg";
import { Link } from "react-router-dom";
const highlights = [
  { icon: <LuSoup />, title: "Slow-simmered", subtitle: "Stews" },
  { icon: <LuFlame />, title: "Fire-grilled", subtitle: "Suya" },
  { icon: <LuLeaf />, title: "Fresh", subtitle: "Spices" },
  { icon: <LuWine />, title: "Refreshing", subtitle: "Drinks" },
];
// The data for the menu preview: a list of categories, and each category has a list of dishes.
// The prices are placeholders, we'll replace them with real ones later.
const menuPreview = [
  {
    category: "To Start",
    items: [
      {
        name: "Suya Skewers",
        description: "Spiced grilled beef, onions, tomato, yaji pepper",
        price: "$14",
      },
      {
        name: "Akara",
        description: "Black-eyed pea fritters with a fresh pepper sauce",
        price: "$10",
      },
    ],
  },
  {
    category: "Mains",
    items: [
      {
        name: "Jollof Rice & Chicken",
        description: "Smoky tomato rice, grilled chicken, fried plantain",
        price: "$22",
      },
      {
        name: "Egusi Soup & Pounded Yam",
        description: "Melon seed soup, spinach, assorted meats",
        price: "$25",
      },
      {
        name: "Vegetable Soup & Fufu",
        description: "Leafy greens, palm oil, peppers, soft fufu",
        price: "$23",
      },
    ],
  },
  {
    category: "Desserts",
    items: [
      {
        name: "Dodo & Ice Cream",
        description: "Fried sweet plantain, vanilla ice cream, honey",
        price: "$9",
      },
      {
        name: "Chin Chin",
        description: "Crunchy sweet fried dough bites",
        price: "$7",
      },
    ],
  },
];

const galleryImages = [
  { src: gallery1, alt: "Jollof Rice & Chicken" },
  { src: gallery2, alt: "Assorted Beans" },
  { src: gallery3, alt: "Amala and ewedu" },
  { src: gallery4, alt: "Suya Skewers" },
  { src: gallery5, alt: "ofada rice, moimoi and peper sauce" },
];
function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero dark-section" id="home">
        <div className="hero-content">
          {/* The small label above the heading */}
          <p className="eyebrow">West African cooking · Made to share</p>

          {/* The heading: the span with "accent" makes that word gold and italic */}
          <h1>
            Real flavor, made to be <span className="accent">shared.</span>
          </h1>

          <p className="hero-text">
            Slow-simmered stews, smoky grills and the warmth of a West African
            table, cooked fresh and made for sharing.
          </p>

          {/* Two buttons: btn-light is filled, btn-outline is just a border */}
          <div className="hero-buttons">
            <a href="#reservations" className="btn btn-light">
              Reserve a Table
            </a>
            <Link to="/menu" className="btn btn-outline">
              Explore the Menu
            </Link>
          </div>
        </div>
      </section>
      {/* HIGHLIGHTS SECTION: four short points on a cream background */}
      <section className="highlights">
        <div className="highlights-grid">
          {/* .map() goes through the list above and builds one block per item.
              "key" gives React a unique label for each block so it can track them. */}
          {highlights.map((item) => (
            <div className="highlight" key={item.title}>
              <div className="highlight-icon">{item.icon}</div>
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-subtitle">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>
      {/* FEATURED DISH SECTION: dark photo with text on the right */}
      <section className="featured dark-section">
        <div className="featured-content">
          <div className="featured-text">
            {/* "eyebrow-wave" adds the wavy line under the label */}
            <p className="eyebrow eyebrow-wave">From our kitchen</p>

            <h2 className="section-title">
              Vegetable Soup &amp; <span className="accent">Fufu</span>
            </h2>

            <p className="featured-description">
              A rich, leafy vegetable soup simmered with palm oil, peppers and
              warm spices, served with soft, freshly pounded fufu. Comfort food
              made the slow way, and best shared.
            </p>

            <Link to="/menu" className="btn btn-outline">
              View the Menu
            </Link>
          </div>
        </div>
      </section>
      {/* CHEF'S SELECTION SECTION: intro and photo on the left, menu on the right */}
      <section className="selection">
        <div className="selection-grid">
          {/* LEFT SIDE */}
          <div className="selection-intro">
            <p className="eyebrow eyebrow-wave">Chef’s selection</p>
            <h2 className="section-title">
              A Taste of <span className="accent">Okẹ́bo.</span>
            </h2>
            <p className="selection-text">
              A few of the dishes that define Okẹ́bo: slow-cooked soups,
              fire-grilled favorites and the flavors of West Africa.
            </p>
            <a href="#reservations" className="btn btn-primary">
              Reserve a Table
            </a>

            <img
              className="selection-image"
              src={selectionImg}
              alt="A plated dish from Okẹ́bo"
            />
          </div>

          {/* RIGHT SIDE: one block per category, and inside each, one row per dish */}
          <div className="selection-menu">
            {menuPreview.map((group) => (
              <div className="menu-group" key={group.category}>
                <h3 className="menu-group-title">{group.category}</h3>
                <ul className="menu-list">
                  {group.items.map((item) => (
                    <li className="menu-item" key={item.name}>
                      <div className="menu-item-header">
                        <span className="menu-item-name">{item.name}</span>
                        <span className="menu-item-price">{item.price}</span>
                      </div>
                      <p className="menu-item-description">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* OUR STORY SECTION: dark photo with text on the left */}
      {/* id="story" is what the "Our Story" link in the navbar scrolls to */}
      <section className="story dark-section" id="story">
        <div className="story-content">
          <div className="story-text">
            <p className="eyebrow eyebrow-wave">Our story</p>

            <h2 className="section-title">
              A neighborhood kitchen with{" "}
              <span className="accent">West African roots.</span>
            </h2>

            {/* Placeholder story: replace it with your real one */}
            <p className="story-paragraph">
              Okẹ́bo began with the meals we grew up around: big pots on the
              stove, the smell of palm oil and pepper, and a table that always
              had room for one more.
            </p>
            <p className="story-paragraph">
              We cook those dishes the way they were taught to us, with fresh
              ingredients, patient simmering and plenty of spice, and we serve
              them in a room where everyone is treated like family.
            </p>
          </div>
        </div>
      </section>
      {/* GALLERY SECTION */}
      <section className="gallery" id="gallery">
        <div className="gallery-container">
          <p className="eyebrow eyebrow-wave">At Okẹ́bo</p>
          <h2 className="section-title">
            Pull Up a <span className="accent">Chair.</span>
          </h2>

          {/* One <div> per photo, built from the list with .map() like before */}
          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <div className="gallery-item" key={image.alt}>
                {/* loading="lazy" tells the browser to load a photo only when
                    the visitor scrolls close to it, which makes the page faster */}
                <img src={image.src} alt={image.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* TESTIMONIAL SECTION: a guest review centered over a dark photo */}
      <section className="testimonial dark-section">
        <div className="testimonial-content">
          {/* aria-label lets screen readers announce "5 out of 5 stars" instead of five icons */}
          <div className="testimonial-stars" aria-label="5 out of 5 stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          {/* Sample review: replace it with a real one */}
          <blockquote className="testimonial-quote">
            “The jollof rice alone is worth the trip, and the warmth of the
            staff made it feel like Sunday at home.”
          </blockquote>

          <p className="testimonial-name">Amara O.</p>
          <p className="testimonial-role">Guest</p>
        </div>
      </section>
      {/* RESERVATION SECTION: intro and photo on the left, form on the right */}
      {/* id="reservations" is where the "Reserve a Table" buttons scroll to */}
      <section className="booking" id="reservations">
        <div className="booking-grid">
          <div className="booking-intro">
            <p className="eyebrow eyebrow-wave">Your table is waiting</p>
            <h2 className="section-title">
              Come hungry, leave <span className="accent">happy.</span>
            </h2>
            <p className="booking-text">
              Book a table for tonight, or plan a birthday, a family gathering
              or a corporate event with us.
            </p>
            <img
              className="booking-image"
              src={reservationImg}
              alt="A table set for dinner at Okẹ́bo"
            />
          </div>

          {/* Our form component, used like an HTML tag */}
          <ReservationForm />
        </div>
      </section>
    </main>
  );
}

export default Home;
