import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description:{
        type:String,
    },
    category:{
        type: String,
        required: true,
    },
    price:{
        type:String,
        required: true,
    },
    rating:{
        type:String,
        default:0,
    }
}, {timestamps: true});

// Index for search optimization
productSchema.index({
    name: "text",
    description: "text",
});

const Product = mongoose.model("Product", productSchema);

export default Product;