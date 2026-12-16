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
import { useTranslation } from "react-i18next";

const galleryImages = [
  { src: gallery1, alt: "galleryAlt1" },
  { src: gallery2, alt: "galleryAlt2" },
  { src: gallery3, alt: "galleryAlt3" },
  { src: gallery4, alt: "galleryAlt4" },
  { src: gallery5, alt: "galleryAlt5" },
];

function Home() {
  const { t } = useTranslation();

  // Highlights displayed below the hero section
  const highlights = [
    {
      icon: <LuSoup />,
      title: t("home.slowTitle"),
      subtitle: t("home.slowSubtitle"),
    },
    {
      icon: <LuFlame />,
      title: t("home.fireTitle"),
      subtitle: t("home.fireSubtitle"),
    },
    {
      icon: <LuLeaf />,
      title: t("home.freshTitle"),
      subtitle: t("home.freshSubtitle"),
    },
    {
      icon: <LuWine />,
      title: t("home.drinksTitle"),
      subtitle: t("home.drinksSubtitle"),
    },
  ];

  // Menu preview displayed on the home page
  const menuPreview = [
    {
      category: t("home.starters"),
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
      category: t("home.mains"),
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
      category: t("home.desserts"),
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

  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero dark-section" id="home">
        <div className="hero-content">
          <p className="eyebrow">{t("home.heroEyebrow")}</p>

          <h1>
            {t("home.heroTitle")}{" "}
            <span className="accent">{t("home.heroAccent")}</span>
          </h1>

          <p className="hero-text">{t("home.heroText")}</p>

          <div className="hero-buttons">
            <a href="#reservations" className="btn btn-light">
              {t("home.reserveButton")}
            </a>
            <Link to="/menu" className="btn btn-outline">
              {t("home.exploreMenu")}
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS SECTION */}
      <section className="highlights">
        <div className="highlights-grid">
          {highlights.map((item, index) => (
            <div className="highlight" key={index}>
              <div className="highlight-icon">{item.icon}</div>
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-subtitle">{item.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED DISH SECTION */}
      <section className="featured dark-section">
        <div className="featured-content">
          <div className="featured-text">
            <p className="eyebrow eyebrow-wave">{t("home.fromKitchen")}</p>

            <h2 className="section-title">
              {t("home.featuredTitle")}{" "}
              <span className="accent">{t("home.featuredAccent")}</span>
            </h2>

            <p className="featured-description">
              {t("home.featuredDescription")}
            </p>

            <Link to="/menu" className="btn btn-outline">
              {t("home.viewMenu")}
            </Link>
          </div>
        </div>
      </section>

      {/* CHEF'S SELECTION SECTION */}
      <section className="selection">
        <div className="selection-grid">
          <div className="selection-intro">
            <p className="eyebrow eyebrow-wave">{t("home.chefsSelection")}</p>

            <h2 className="section-title">
              {t("home.tasteTitle")}{" "}
              <span className="accent">{t("home.tasteAccent")}</span>
            </h2>

            <p className="selection-text">{t("home.selectionText")}</p>

            <a href="#reservations" className="btn btn-primary">
              {t("home.reserveButton")}
            </a>

            <img
              className="selection-image"
              src={selectionImg}
              alt={t("home.selectionImageAlt")}
            />
          </div>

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

      {/* OUR STORY SECTION */}
      <section className="story dark-section" id="story">
        <div className="story-content">
          <div className="story-text">
            <p className="eyebrow eyebrow-wave">{t("home.storyLabel")}</p>

            <h2 className="section-title">
              {t("home.storyTitle")}{" "}
              <span className="accent">{t("home.storyAccent")}</span>
            </h2>

            <p className="story-paragraph">{t("home.storyParagraph1")}</p>

            <p className="story-paragraph">{t("home.storyParagraph2")}</p>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="gallery" id="gallery">
        <div className="gallery-container">
          <p className="eyebrow eyebrow-wave">{t("home.galleryLabel")}</p>

          <h2 className="section-title">
            {t("home.galleryTitle")}{" "}
            <span className="accent">{t("home.galleryAccent")}</span>
          </h2>

          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <div className="gallery-item" key={image.alt}>
                <img
                  src={image.src}
                  alt={t(`home.${image.alt}`)}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="testimonial dark-section">
        <div className="testimonial-content">
          <div className="testimonial-stars" aria-label="5 out of 5 stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <blockquote className="testimonial-quote">
            {t("home.testimonialQuote")}
          </blockquote>

          <p className="testimonial-name">Amara O.</p>
          <p className="testimonial-role">{t("home.testimonialRole")}</p>
        </div>
      </section>

      {/* RESERVATION SECTION */}
      <section className="booking" id="reservations">
        <div className="booking-grid">
          <div className="booking-intro">
            <p className="eyebrow eyebrow-wave">{t("home.bookingEyebrow")}</p>

            <h2 className="section-title">
              {t("home.bookingTitle")}{" "}
              <span className="accent">{t("home.bookingAccent")}</span>
            </h2>

            <p className="booking-text">{t("home.bookingText")}</p>

            <img
              className="booking-image"
              src={reservationImg}
              alt={t("home.bookingImageAlt")}
            />
          </div>

          <ReservationForm />
        </div>
      </section>
    </main>
  );
}

export default Home;
