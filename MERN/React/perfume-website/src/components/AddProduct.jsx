
import { useState } from "react";
import axios from "axios";

function AddProduct() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            alert("Please select an image");
            return;
        }

        try {
            const formData = new FormData();

            formData.append("title", title);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("thumbnail", image);

            const response = await axios.post(
                "http://localhost:3000/products/addproduct",
                formData
            );

            console.log(response.data);

            alert("Product added successfully!");

            // Reset form
            setTitle("");
            setDescription("");
            setPrice("");
            setImage(null);

            e.target.reset();

        } catch (error) {
            console.log(error);

            console.log("Backend Error:", error.response?.data);

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );
        }
    };

    return (
        <div>
            <h1>Add Product</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0] || null)}
                    required
                />

                <br /><br />

                <button type="submit">
                    Add Product
                </button>

            </form>
        </div>
    );
}

export default AddProduct;
