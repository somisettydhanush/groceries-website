import React, { useState } from 'react';

// Data for our products
const productsData = {
  'food-drinks': [
    { name: 'Fresh Papaya', rating: 5, price: '₹45.00', image: 'https://static.vecteezy.com/system/resources/previews/051/158/624/non_2x/isolated-papaya-fruit-with-slice-on-a-transparent-background-free-png.png' },
    { name: 'Mixed Berries', rating: 4, price: '₹900.00', image: 'https://png.pngtree.com/png-vector/20240630/ourmid/pngtree-a-berry-breeze-mocktail-the-drink-mixes-berries-png-image_12943957.png' },
    { name: 'Strawberries', rating: 5, price: '₹390.00', image: 'https://static.vecteezy.com/system/resources/previews/029/200/252/non_2x/strawberry-transparent-background-free-png.png' },
    { name: 'Avvacado juice', rating: 5, price: '₹125.00', image: 'https://static.vecteezy.com/system/resources/thumbnails/050/086/287/small/glass-of-avocado-juice-isolated-on-transparent-background-creamy-tropical-beverage-healthy-smoothie-drink-for-recipes-png.png' },
  ],
  'bread-cake': [
    { name: 'Sourdough Bread', rating: 5, price: '₹120.00', image: 'https://static.vecteezy.com/system/resources/previews/044/863/688/non_2x/bread-sourdough-bread-isolated-on-a-transparent-background-free-png.png' },
    { name: 'Chocolate Cake', rating: 5, price: '₹600.00', image: 'https://file.aiquickdraw.com/imgcompressed/img/compressed_db3cbeacae82294633dc4abb46bccbd6.webp' },
    { name: 'Vanilla Cupcakes', rating: 4, price: '₹85.00', image: 'https://static.vecteezy.com/system/resources/previews/056/253/243/non_2x/vanilla-cupcake-with-smooth-swirl-frosting-on-transparent-background-free-png.png' },
    { name: 'Butter Croissant', rating: 5, price: '₹40.00', image: 'https://littlefrenchhouse.in/bakery/wp-content/uploads/2021/01/Butter-Croissant.png' },
  ],
  'dried-foods': [
    { name: 'Dried Apricots', rating: 5, price: '₹950.00', image: 'https://png.pngtree.com/png-clipart/20241005/original/pngtree-dried-apricot-clipart-on-transparent-background-png-image_16211435.png' },
    { name: 'Medjool Dates', rating: 5, price: '₹1200.00', image: 'https://png.pngtree.com/png-clipart/20250514/original/pngtree-closeup-of-medjool-dates-on-transparent-background-healthy-snack-png-image_20975149.png' },
    { name: 'Sun-dried Raisins', rating: 4, price: '₹1400.00', image: 'https://static.vecteezy.com/system/resources/previews/046/828/365/non_2x/dried-raisins-isolated-on-transparent-background-png.png' },
    { name: 'Dried Figs', rating: 5, price: '₹2100.00', image: 'https://static.vecteezy.com/system/resources/previews/055/451/307/non_2x/dried-figs-clustered-together-on-a-clean-transparent-background-showcasing-natural-texture-and-color-dried-figsisolated-on-background-free-png.png' },
  ],
  'vegetables': [
    { name: 'Organic Carrots', rating: 5, price: '₹60.00', image: 'https://png.pngtree.com/png-clipart/20250122/original/pngtree-fresh-organic-carrots-in-a-neat-stack-png-image_20009282.png' },
    { name: 'Vine Tomatoes', rating: 5, price: '₹70.00', image: 'https://static.vecteezy.com/system/resources/previews/049/951/145/non_2x/cherry-tomatoes-on-vine-white-background-cut-out-transparent-png.png' },
    { name: 'Fresh Cucumbers', rating: 4, price: '₹40.00', image: 'https://static.vecteezy.com/system/resources/previews/029/720/727/non_2x/cucumber-transparent-background-png.png' },
    { name: 'Bell Peppers', rating: 5, price: '₹80.00', image: 'https://purepng.com/public/uploads/thumbnail/purepng.com-bell-peppervegetables-chilli-bell-pepper-pepper-capsicum-sweet-pepper-chili-941524726191mx7tk.png' },
  ],
};

// Reusable Product Card Component
const ProductCard = ({ name, rating, price, image }) => (
    <div className="product-card">
        <div className="product-card__image-container">
            <img src={image} alt={name} className="product-card__image" />
        </div>
        <div className="product-card__info">
            <div className="product-card__rating">{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</div>
            <h3 className="product-card__name">{name}</h3>
            <p className="product-card__price">{price}</p>
        </div>
    </div>
);

// Navigation Bar Component
const Navbar = () => (
    <nav className="navbar">
        <div className="container navbar__content">
            <a href="#" className="navbar__logo">🍏 BiteBasket.in</a>
            <div className="navbar__links">
                <a href="#" className="navbar__link">Home</a>
                <a href="#" className="navbar__link">Shop</a>
                <a href="#" className="navbar__link">Product</a>
                <a href="#" className="navbar__link">Contact</a>
            </div>
            <div className="navbar__icons">
                <svg xmlns="http://www.w3.org/2000/svg" className="navbar__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <svg xmlns="http://www.w3.org/2000/svg" className="navbar__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                <div className="navbar__cart-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" className="navbar__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    <span className="navbar__cart-badge">0</span>
                </div>
            </div>
        </div>
    </nav>
);

// Hero Section Component
const Hero = () => (
    <header className="hero">
        <div className="container hero__container">
            <div className="hero__text">
                <span className="hero__subtitle">From Our Fields to Your Fork – 100% Natural & Organic</span>
                <h1 className="hero__title">Tasty & Healthy Organic Food</h1>
                <a href="#" className="hero__button">Shop Now</a>
            </div>
            <div className="hero__image-container">
                <img src="https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=2938&auto=format&fit=crop" alt="Fresh organic vegetables" className="hero__image" />
            </div>
        </div>
    </header>
);

// Promo Section Component
const Promo = () => (
    <section className="promo-section">
        <div className="promo-card promo-card--large">
            <div>
                <h2 className="promo-card__title">Green lemon & <br /> Orange Juice</h2>
                <a href="#" className="promo-card__button">Shop Now</a>
            </div>
            <img src="https://png.pngtree.com/png-clipart/20241002/original/pngtree-fresh-orange-fruit-juice-isolated-on-transparent-background-png-image_16159909.png" alt="Orange Juice" className="promo-card__image--large" />
        </div>
        <div className="promo-card__group">
            <div className="promo-card promo-card--small">
                <div>
                    <h3 className="promo-card__title--small">Up to 60% off Fresh Almond Seed</h3>
                    <p className="promo-card__subtitle">From ₹599</p>
                </div>
                <img src="https://static.vecteezy.com/system/resources/previews/029/335/089/non_2x/almonds-transparent-background-png.png" alt="Almonds" className="promo-card__image--small" />
            </div>
            <div className="promo-card promo-card--small">
                <div>
                    <h3 className="promo-card__title--small">50% off in Fresh Mango Drinks</h3>
                    <a href="#" className="promo-card__link">Shop Now</a>
                </div>
                <img src="https://static.vecteezy.com/system/resources/previews/051/965/866/non_2x/glass-of-mango-juice-with-mango-slice-on-transparent-background-free-png.png" alt="Mango" className="promo-card__image--small" />
            </div>
        </div>
    </section>
);

// Products Section Component
const Products = () => {
    const [activeTab, setActiveTab] = useState('food-drinks');
    const tabs = [
        { id: 'food-drinks', label: 'FOOD & DRINKS' },
        { id: 'bread-cake', label: 'BREAD & CAKE' },
        { id: 'dried-foods', label: 'DRIED FOODS' },
        { id: 'vegetables', label: 'VEGETABLES' },
    ];

    return (
        <section className="products-section">
            <h2 className="products-section__title">Our Products</h2>
            <div className="products-section__tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`products-section__tab-link ${activeTab === tab.id ? 'active' : ''}`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className="products-section__grid">
                {productsData[activeTab].map(product => (
                    <ProductCard key={product.name} {...product} />
                ))}
            </div>
        </section>
    );
};

// Footer Component
const Footer = () => (
    <footer className="footer">
        <div className="container">
            <p>&copy; 2025 Broccoli. All Rights Reserved.</p>
        </div>
    </footer>
);

// Main App Component with embedded CSS
export default function App() {
  return (
    <>
      <style>{`
        /* CSS Variables */
        :root {
            --lime-50: #f7fee7; --lime-500: #84cc16; --lime-600: #65a30d;
            --orange-50: #fff7ed; --yellow-50: #fefce8; --gray-50: #f9fafb;
            --gray-100: #f3f4f6; --gray-500: #6b7280; --gray-700: #374151;
            --gray-800: #1f293b; --white: #ffffff; --yellow-400: #facc15;
        }
        /* Basic Styles */
        body { font-family: 'Inter', sans-serif; margin: 0; background-color: var(--white); color: var(--gray-800); }
        a { text-decoration: none; color: inherit; }
        .container { max-width: 1280px; margin: 0 auto; padding: 0 1rem; }
        
        /* Navbar */
        .navbar { background-color: var(--white); box-shadow: 0 1px 2px 0 rgba(0,0,0,0.05); position: sticky; top: 0; z-index: 50; }
        .navbar__content { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; }
        .navbar__logo { font-size: 1.5rem; font-weight: 700; color: var(--lime-600); }
        .navbar__links { display: none; }
        .navbar__icons { display: flex; align-items: center; gap: 1rem; }
        .navbar__icon { width: 1.5rem; height: 1.5rem; color: var(--gray-700); cursor: pointer; transition: color 0.3s; }
        .navbar__icon:hover { color: var(--lime-500); }
        .navbar__cart-icon { position: relative; }
        .navbar__cart-badge { position: absolute; top: -0.5rem; right: -0.5rem; background-color: var(--lime-500); color: var(--white); font-size: 0.75rem; border-radius: 9999px; width: 1.25rem; height: 1.25rem; display: flex; align-items: center; justify-content: center; }
        
        /* Hero */
        .hero { background-color: var(--gray-50); padding: 4rem 1rem; }
        .hero__container { display: flex; flex-direction: column; align-items: center; gap: 2rem; }
        .hero__text { text-align: center; }
        .hero__subtitle { color: var(--gray-500); }
        .hero__title { font-size: 2.5rem; font-weight: 700; margin: 0.5rem 0 1.5rem; }
        .hero__button { background-color: var(--lime-500); color: var(--white); font-weight: 600; padding: 0.75rem 2rem; border-radius: 0.375rem; transition: background-color 0.3s; }
        .hero__button:hover { background-color: var(--lime-600); }
        .hero__image-container { width: 100%; }
        .hero__image { width: 100%; height: auto; border-radius: 0.5rem; }

        /* Promo Section */
        .promo-section { display: grid; grid-template-columns: 1fr; gap: 2rem; margin-bottom: 4rem; }
        .promo-card { padding: 1.5rem; border-radius: 0.5rem; display: flex; align-items: center; justify-content: space-between; }
        .promo-card--large { background-color: var(--lime-50); }
        .promo-card--small { background-color: var(--orange-50); }
        .promo-card__group { display: flex; flex-direction: column; gap: 2rem; }
        .promo-card__group .promo-card--small:last-child { background-color: var(--yellow-50); }
        .promo-card__title { font-size: 2rem; font-weight: 700; }
        .promo-card__title--small { font-size: 1.25rem; font-weight: 700; }
        .promo-card__subtitle { color: var(--gray-500); margin-top: 0.5rem; }
        .promo-card__button { display: inline-block; margin-top: 1rem; background-color: var(--lime-500); color: var(--white); font-weight: 600; padding: 0.5rem 1.5rem; border-radius: 0.375rem; transition: background-color 0.3s; }
        .promo-card__button:hover { background-color: var(--lime-600); }
        .promo-card__link { display: inline-block; margin-top: 0.5rem; color: var(--lime-500); font-weight: 600; }
        .promo-card__link:hover { text-decoration: underline; }
        .promo-card__image--large { width: 10rem; height: auto; margin-left: auto; }
        .promo-card__image--small { width: 6rem; height: auto; }

        /* Products Section */
        .products-section__title { font-size: 2.25rem; font-weight: 700; text-align: center; margin-bottom: 2rem; }
        .products-section__tabs { display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; border-bottom: 1px solid #e5e7eb; }
        .products-section__tab-link { padding: 0.5rem 0; border: 2px solid transparent; background: none; cursor: pointer; font-size: 1rem; color: var(--gray-500); }
        .products-section__tab-link.active { color: var(--lime-500); border-bottom-color: var(--lime-500); }
        .products-section__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; }

        /* Product Card */
        .product-card { text-align: center; }
        .product-card__image-container { background-color: var(--gray-100); border-radius: 0.5rem; padding: 1rem; overflow: hidden; }
        .product-card__image { width: 100%; height: 10rem; object-fit: contain; transition: transform 0.3s; }
        .product-card:hover .product-card__image { transform: scale(1.1); }
        .product-card__info { margin-top: 1rem; }
        .product-card__rating { color: var(--yellow-400); }
        .product-card__name { font-weight: 600; color: var(--gray-700); margin-top: 0.25rem; }
        .product-card__price { font-weight: 700; color: var(--gray-800); }

        /* Footer */
        .footer { background-color: var(--gray-800); color: var(--white); text-align: center; padding: 2rem 1rem; }

        /* Responsive Media Queries */
        @media (min-width: 768px) {
            .navbar__links { display: flex; align-items: center; gap: 1.5rem; }
            .hero__container { flex-direction: row; text-align: left; }
            .hero__text { text-align: left; }
            .hero__title { font-size: 3.75rem; }
            .promo-section { grid-template-columns: repeat(2, 1fr); }
            .products-section__grid { grid-template-columns: repeat(4, 1fr); }
        }
      `}</style>
      <div className="app-container">
        <Navbar />
        <Hero />
        <main className="container">
          <Promo />
          <Products />
        </main>
        <Footer />
      </div>
    </>
  );
}
