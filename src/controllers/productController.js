const redis = require("../config/redis");
const Product = require("../models/product.model");

const getProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Redis me check karo
    const cachedProduct = await redis.get(`product:${id}`);

    if (cachedProduct) {
      return res.json({
        source: "redis",
        data: JSON.parse(cachedProduct),
      });
    }

    // 2. Redis me nahi mila → MongoDB se data lo
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // 3. MongoDB ka data Redis me 5 minutes ke liye save karo
    await redis.set(
      `product:${id}`,
      JSON.stringify(product),
      {
        EX: 300,
      }
    );

    // 4. Response
    return res.json({
      source: "mongodb",
      data: product,
    });

  } catch (error) {
    console.error("Get Product Error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  getProduct,
};











// import redis from "../config/redis";
// import Product from "../models/product.model";

// export const getProduct = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Redis se check
//     const cachedProduct = await redis.get(`product:${id}`);

//     if (cachedProduct) {
//       return res.json({
//         source: "redis",
//         data: JSON.parse(cachedProduct),
//       });
//     }

//     // Redis me nahi mila → MongoDB
//     const product = await Product.findById(id);

//     if (!product) {
//       return res.status(404).json({
//         message: "Product not found",
//       });
//     }

//     // MongoDB ka data Redis me save
//     await redis.set(
//       `product:${id}`,
//       JSON.stringify(product),
//       {
//         EX: 300,
//       }
//     );

//     return res.json({
//       source: "mongodb",
//       data: product,
//     });

//   } catch (error) {
//     res.status(500).json({
//       message: "Server error",
//     });
//   }
// };