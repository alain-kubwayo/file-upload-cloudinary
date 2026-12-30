import { prisma } from "../config/db.js";

export const createProduct = async (req, res) => {
    try {
        const { name, price, image } = req.body ?? {};

        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                message: "Product name is required",
            });
        }

        if (typeof image !== "string" || !image.trim()) {
            return res.status(400).json({
                message: "Product image is required",
            });
        }

        if (
            price === undefined ||
            price === null ||
            price === "" ||
            !Number.isFinite(Number(price)) ||
            !Number.isInteger(Number(price)) ||
            Number(price) < 0
        ) {
            return res.status(400).json({
                message: "Price must be a whole number greater than or equal to 0",
            });
        }

        const product = await prisma.product.create({
            data: {
                name: name.trim(),
                price: Number(price),
                image: image.trim(),
            },
        });

        return res.status(201).json({
            message: "Product created successfully",
            data: product,
        });

    } catch (error) {
        console.error("CREATE PRODUCT ERROR:", error);

        return res.status(500).json({
            message: "Something went wrong while creating the product",
        });
    }
};


export const getAllProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        return res.status(200).json({
            message: "Products fetched successfully",
            data: products,
        });

    } catch (error) {
        console.error("GET PRODUCTS ERROR:", error);

        return res.status(500).json({
            message: "Something went wrong while fetching products",
        });
    }
};
