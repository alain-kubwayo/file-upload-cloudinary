import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setIsLoading(true);
                const res = await api.get("/products");
                setProducts(res.data.data);
            } catch (error) {
                console.log("ERROR FETCHING PRODUCTS: ", error);
            } finally {
                setIsLoading(false);
            }
        }

        fetchProducts();
    }, []);

    if (isLoading) return <p>Fetching products...</p>
    return (
        <>
            {products.length === 0 ? (
                <div className="text-center p-4">
                    <p className="mb-3">You have no products yet.</p>
                    <button 
                        onClick={() => navigate("/products/create")}
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                    >Add a Product</button>
                </div>
            ) : (
                <div className="max-w-5xl mx-auto p-4">
                    <h2 className="text-2xl font-bold mb-4">
                        List of Products
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {products.map(product => (
                            <div
                                key={product.id}
                                className="border rounded-lg p-4"
                            >
                                <img
                                    src={product.image}
                                    alt={`Picture of ${product.name}`}
                                    className="w-full h-40 object-cover rounded"
                                />

                                <h3 className="font-semibold mt-2">
                                    {product.name}
                                </h3>

                                <p className="text-gray-600">
                                    ${product.price}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}

export default Products;
