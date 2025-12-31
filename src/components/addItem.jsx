import { useEffect, useState } from "react";
import { StarIcon } from "@heroicons/react/24/solid";
import { getEmptyFields } from "get_input_empty_fields";
import OnChangeInput from "onchangeinput";
import { useNavigate } from "react-router-dom";

const validationRules = {
    name: {
        pattern: /^[A-Za-z\s]+$/,
        errorMessage: {
            patternMsg: "Only letters are allowed"
        }
    },

    price: {
        pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
        errorMessage: {
            patternMsg: "Only numbers are allowed"
        }
    },

    category: {
        pattern: /^[A-Za-z\s]+$/,
        errorMessage: {
            patternMsg: "Only letters are allowed"
        }
    },
   
};

export default function AddItemForm() {
    const navigation = useNavigate()

    const { values, errors, handleChange, resetForm, setErrors } = OnChangeInput(
        {
            name: "",
            price: "",
            category: "",
        },
        validationRules
    );

    const [previewImg, setPreviewImg] = useState(null);
    const [submittedItem, setSubmittedItem] = useState(null);

    const handleFileChange = (e) => {
        const { files } = e.target;

        const file = files[0];
        setPreviewImg(URL.createObjectURL(file));

    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        const emptyFields = getEmptyFields(values);
        if (emptyFields.length > 0) {
            emptyFields.forEach(field => {
                setErrors((prev) => ({ ...prev, [field]: `${field} is required` })); 
            });
            alert(JSON.stringify(emptyFields))
        } else {
            const existItem = JSON.parse(localStorage.getItem("products")) || [];

            const item = { ...values, image: previewImg,id:Date.now().toString().slice(-8),createdAt: Date.now() ,isPurchased: false, };
            const newItem = [...existItem, item];
            localStorage.setItem("products", JSON.stringify(newItem));
            resetForm();
            setPreviewImg(null);
            navigation('/')
        }

    };


    return (
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

            <div className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold mb-5">Add New Item</h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Product name"
                        value={values.name}
                        onChange={handleChange}
                        className="w-full border px-4 py-2 rounded-lg"

                    />
                    {errors.name && <p style={{ color: '#e74c3c', fontSize: '12px', fontStyle: 'italic' }}>{errors.name}.</p>}

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={values.price}
                        onChange={handleChange}
                        className="w-full border px-4 py-2 rounded-lg"

                    />
                    {errors.price && <p style={{ color: '#e74c3c', fontSize: '12px', fontStyle: 'italic' }}>{errors.price}.</p>}

                    <select
                        name="category"
                        value={values.category}
                        onChange={handleChange}
                        className="w-full border px-4 py-2 rounded-lg"

                    >
                        <option value="">Select category</option>
                        <option value="electronics">Electronics</option>
                        <option value="fashion">Fashion</option>
                        <option value="books">Books</option>
                    </select>
                    {errors.category && <p style={{ color: '#e74c3c', fontSize: '12px', fontStyle: 'italic' }}>{errors.category}.</p>}

                    
                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full"
                    />

                    <button
                        type="submit"
                        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800"
                    >
                        Add Item
                    </button>
                </form>
            </div>

            {/* PREVIEW */}
            {values && (
                <div className="bg-white rounded-xl shadow-md overflow-hidden">

                    <img
                        src={previewImg || "https://via.placeholder.com/400x300?text=Image+Preview"}
                        alt="preview"
                        className="w-full h-56 object-cover"
                    />

                    <div className="p-4">
                        <h3 className="text-lg font-semibold">
                            {values.name}
                        </h3>



                        <p className="text-sm text-gray-500 mt-2">
                            {values.description}
                        </p>

                        <p className="text-xl font-bold mt-3">
                            ₹{values.price}
                        </p>

                        <span className="inline-block mt-2 text-xs bg-gray-200 px-2 py-1 rounded">
                            {values.category}
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
