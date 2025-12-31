

 const ProductCard=({ product,addPurchase ,deleteItem})=> {
    
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
    
      <div className="relative">
        <div className="absolute top-3 right-3">
        <input
          type="checkbox"
          onChange={() => addPurchase(product)}
         checked={product.Ispurchased?true:false}
          title="Mark as Purchased"
          className="w-5 h-5 cursor-pointer"
        />
      </div>
        <img
          src={product.image || "blob:http://localhost:5173/d238085c-8696-4c3f-978f-d78eda9f98df"}
          alt={product.name}
          className="w-full h-56 object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">
          {product.name}
        </h3>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-xl font-bold text-gray-900">
            ₹{product.price}
          </span>
        </div>

        <button
          className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
          onClick={() => addPurchase(product)}
        >
         Purchesed
        </button>
         <button
          onClick={()=>deleteItem(product.id)}
          className="mt-4 w-full bg-[#ff0000] text-white py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;