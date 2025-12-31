// const purchasedItems = [
//   {
//     id: "ORD-1001",
//     productName: "Wireless Headphones",
//     image: "https://via.placeholder.com/120",
//     price: 2499,
//     qty: 1,
//     status: "Delivered",
//     date: "2025-09-28"
//   },
//   {
//     id: "ORD-1002",
//     productName: "Smart Watch",
//     image: "https://via.placeholder.com/120",
//     price: 3999,
//     qty: 2,
//     status: "Processing",
//     date: "2025-09-29"
//   }
// ];

import { useEffect, useState } from "react";

const Purchased=()=> {
const [purchasedItems, setPurchasedItems] = useState([]);
  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("PurchasedItems")) || [];
    setPurchasedItems(Array.isArray(items) ? items : [items]);
  }, []);
  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold mb-6">Purchased Items</h1>

      <div className="space-y-4">
        {purchasedItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow p-4 flex flex-col md:flex-row gap-4"
          >
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-28 h-28 object-cover rounded-lg"
            />

            {/* Details */}
            <div className="flex-1">
              <h2 className="text-lg font-semibold">
                {item.name}
              </h2>

              <p className="text-sm text-gray-500">
                Order ID: {item.id}
              </p>

             

             
            </div>

            {/* Status */}
            <div className="flex items-center">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  item.status === "Delivered"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Purchased;
