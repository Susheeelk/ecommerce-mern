import React, { useState } from "react";
import CategoryPage from "./Category";
import RestaurantPage from "./Product";
import RestaurantGridPage from "./Products";
import Product from "./Product";
import Products from "./Products";


const HomePage = () => {
    const [activeCategoryId, setActiveCategoryId] = useState(null);

    return (
        <div className="pt-16">

            <CategoryPage
                activeCategoryId={activeCategoryId}
                setActiveCategoryId={setActiveCategoryId}
            />

            {/* Top Picks Section */}
            <section className="mx-auto max-w-7xl px-4 py-6 border-b border-gray-200">
                <Product categoryId={activeCategoryId} />
            </section>

        </div>
    );
};

export default HomePage;
