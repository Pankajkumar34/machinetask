import { useEffect, useState } from "react";
import ProductCard from "../components/card"

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [sortedProducts, setSortedProducts] = useState([]);
    const [isCheck, setIscheck] = useState("")
    const addPurchase = (purchasedItems) => {
        const existingPurchases = JSON.parse(localStorage.getItem("PurchasedItems")) || [];
        if (existingPurchases.some(purchase => purchase.id === purchasedItems.id)) {
            const removeitem = existingPurchases.filter((i) => i.id !== purchasedItems.id)
            
            localStorage.setItem("PurchasedItems", JSON.stringify(removeitem))
            const productUpdate = JSON.parse(localStorage.getItem("products"))
            const newProduct = productUpdate.map((i) => {
                if (i.id === purchasedItems.id) {
                   return { ...i, Ispurchased: false };
                }
                return i
            })
            console.log(newProduct,"newProduct")
            localStorage.setItem("products",JSON.stringify(newProduct))
            
            setProducts(JSON.parse(localStorage.getItem("products")))

            return;
        } else {
            purchasedItems.Ispurchased = true
            const newPurchase = [...existingPurchases, purchasedItems];
            const item = localStorage.setItem("PurchasedItems", JSON.stringify(newPurchase));
            const products = JSON.parse(localStorage.getItem("products")) || [];
            const updatedProducts = products.map(product =>
                product.id === purchasedItems.id ? { ...product, Ispurchased: true } : product
            );
            localStorage.setItem("products", JSON.stringify(updatedProducts));
            alert("Item purchased successfully");
            setIscheck(purchasedItems.id)
        }
    }

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("products")) || [];

        setProducts(Array.isArray(items) ? items : [items]);
    }, []);

    const deleteItem = (id) => {

        const updatedProducts = products.filter(product => product.id !== id);
        localStorage.setItem("products", JSON.stringify(updatedProducts));
        setProducts(updatedProducts);
    }
    useEffect(() => {
        if (!products.length) return;

        const sorted = [...products].sort((a, b) => {
            if (a?.Ispurchased !== b?.Ispurchased) {
                return a.Ispurchased ? 1 : -1;
            }

            return b.createdAt - a.createdAt;
        });

        setSortedProducts(sorted);
    }, [products, isCheck]);

    return (
        <div className="container mx-auto px-6 py-10">
            <h2 className="text-2xl font-bold mb-6"> Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} addPurchase={addPurchase} deleteItem={deleteItem} />
                ))}
            </div>
        </div>
    )

}

export default HomePage