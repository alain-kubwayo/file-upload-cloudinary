import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";
import axios from "axios";

const ProductForm = () => {
    const [name, setName] = useState("");
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const getSignatureForUpload = async (folder) => {
        try {
            const res = await api.post("/sign-upload", { folder });
            return res.data;
        } catch (error) {
            console.log(error);
        }
    }

    const uploadFile = async (folder, timestamp, signature) => {
        const data = new FormData();
        data.append("folder", folder);
        data.append("file", image);
        data.append("timestamp", timestamp);
        data.append("signature", signature);
        data.append("api_key", import.meta.env.VITE_CLOUDINARY_API_KEY);

        try {
           const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
           const resourceType = "image" // can also be "video" if working with video files
           // API FORMAT: https://api.cloudinary.com/v1_1/<cloud name>/<resource_type>/upload
           const cloudinaryApi = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

           const res = await axios.post(cloudinaryApi, data);
           const { secure_url } = res.data;
           return secure_url; 
        } catch (error) {
            console.log(error);
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);

            // Get signature for image upload
            const { timestamp, signature } = await getSignatureForUpload("images"); // Pass in "videos" for videos folder
            const imgUrl = await uploadFile("images", timestamp, signature); 
            setImage(imgUrl);
            await api.post("/products", { name, price, image: imgUrl });
            navigate("/products");
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }

    return ( 
        <div className="max-w-md mx-auto">
            <h2>Product Form</h2>
            <form onSubmit={handleSubmit}>
                <label className="flex flex-col gap-1">
                    <span>Name: </span>
                    <input 
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="border px-2 py-1 rounded-lg"
                    />
                </label>
                <label className="flex flex-col gap-1">
                    <span>Price: </span>
                    <input 
                        type="number"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        className="border px-2 py-1 rounded-lg"
                    />
                </label>
                <label className="flex flex-col gap-1">
                    <span>Image: </span>
                    <input 
                        type="file"
                        accept="image/*" 
                        id="img"
                        onChange={e => setImage(prev => e.target.files[0])}
                        className="border px-2 py-1 rounded-lg"
                    />
                </label>
                <button 
                    type="submit" 
                    className="px-2 py-1 rounded-lg border mt-2"
                >{ isLoading ? 'Creating...' : 'Create'}</button>
            </form>
        </div>
     );
}
 
export default ProductForm;
