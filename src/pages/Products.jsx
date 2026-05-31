import { useNavigate } from "react-router-dom";

function Products() {

    const navigate = useNavigate();

    const products = [
        {
            id: 1,
            name: "Organic Cow Milk",
            price: "₹60/Litre",
            rating: "⭐ 4.9",
            image:
                "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200",
        },
        {
            id: 2,
            name: "Fresh Paneer",
            price: "₹350/Kg",
            rating: "⭐ 4.8",
            image:
                "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200",
        },
        {
            id: 3,
            name: "Desi Butter",
            price: "₹500/Kg",
            rating: "⭐ 4.9",
            image:
                "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200",
        },
        {
            id: 4,
            name: "Fresh Curd",
            price: "₹80/Kg",
            rating: "⭐ 4.7",
            image:
                "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200",
        },
    ];

    const addToCart = (product) => {

        const cart =
            JSON.parse(
                localStorage.getItem("cart")
            ) || [];

        const existing =
            cart.find(
                (item) =>
                    item.id === product.id
            );

        if (existing) {

            existing.quantity += 1;

        } else {

            cart.push({
                ...product,
                quantity: 1,
                price: Number(
                    product.price.replace(
                        /\D/g,
                        ""
                    )
                )
            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        // Notifications

        const notifications =
            JSON.parse(
                localStorage.getItem(
                    "notifications"
                )
            ) || [];

        notifications.unshift(
            `🛒 ${product.name} added to cart successfully`
        );

        localStorage.setItem(
            "notifications",
            JSON.stringify(notifications)
        );

        alert("Added To Cart 🛒");
    };

    return (
        <div className="products-page">

            {/* HERO BANNER */}

            <section className="products-banner">

                <div className="banner-overlay">

                    <h1> Premium Dairy Products</h1>

                    <p>
                        Fresh From Farm To Your Doorstep
                    </p>

                    <button
                        onClick={() =>
                            navigate("/dashboard")
                        }
                    >
                        Back To Dashboard
                    </button>

                </div>

            </section>

            {/* PRODUCTS */}

            <section className="products-container">

                <h2>Our Best Sellers</h2>

                <div className="products-grid">

                    {products.map((product) => (
                        <div
                            className="product-card-new"
                            key={product.id}
                        >

                            <img
                                src={product.image}
                                alt={product.name}
                            />

                            <div className="product-info">

                                <span className="rating">
                                    {product.rating}
                                </span>

                                <h3>{product.name}</h3>

                                <p className="price">
                                    {product.price}
                                </p>

                                <button
                                    onClick={() =>
                                        addToCart(product)
                                    }
                                >
                                    Add To Cart
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

            </section>

            {/* PARTNERS */}

            <section className="partners-section">

                <h2>Trusted By Industry Leaders</h2>

                <p>
                    We collaborate with leading dairy
                    and food brands to maintain the
                    highest quality standards.
                </p>

                <div className="logo-slider">

                    <div className="logo-track">

                        <img
                            src="https://logo.clearbit.com/amul.com"
                            alt="Amul"
                        />

                        <img
                            src="https://logo.clearbit.com/nestle.com"
                            alt="Nestle"
                        />

                        <img
                            src="https://logo.clearbit.com/britannia.co.in"
                            alt="Britannia"
                        />

                        <img
                            src="https://logo.clearbit.com/motherdairy.com"
                            alt="Mother Dairy"
                        />

                        <img
                            src="https://logo.clearbit.com/paragmilkfoods.com"
                            alt="Parag"
                        />

                        <img
                            src="https://logo.clearbit.com/amul.com"
                            alt="Amul"
                        />

                        <img
                            src="https://logo.clearbit.com/nestle.com"
                            alt="Nestle"
                        />

                        <img
                            src="https://logo.clearbit.com/britannia.co.in"
                            alt="Britannia"
                        />

                        <img
                            src="https://logo.clearbit.com/motherdairy.com"
                            alt="Mother Dairy"
                        />

                        <img
                            src="https://logo.clearbit.com/paragmilkfoods.com"
                            alt="Parag"
                        />

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Products;