import express from "express";
import mongoose from "mongoose";
import { Product } from "./model/Product.js";
import { createClient } from "redis";

const app = express();

app.use(express.json());

const client = await createClient({
  url: 'redis://localhost:6379'
})
.on('error', (err) => console.log('Redis Client Error', err))
.connect();

console.log('Connected to Redis!');

mongoose.connect('mongodb://akil:%40kil2004@localhost:27017/node_cache?authSource=admin');

app.get('/api/products', async (req,res) => {

    const Key = generateCacheKey(req);
  
    const cachedProducts = await client.get(Key);
    if(cachedProducts) {
        console.log('Cache Hit!');
        res.json(JSON.parse(cachedProducts));
        return;
    }

    console.log('Cache Miss!');

    const query = {};
    
    if(req.query.category) {
        query.category = req.query.category;
    }
   const products = await Product.find(query);

   if(products.length) {
        await client.set(Key,JSON.stringify(products));
   }
   
   res.json(products); 
});

app.put('/api/products/:id', async(req,res) => {
    const productId = req.params.id;
    const updateData = req.body;

    const updateProduct = await Product.findByIdAndUpdate(
        productId,
        { $set: updateData },
        { new: true }
    );

    if(!updateProduct) {
        return res.status(404).json({
            success: false,
            message: 'Product not found',
        });
    }

    const listCacheKey = 'api:products*';
    const keys = await client.keys(listCacheKey);
    if(keys.length > 0) {
        await client.del(keys);
    }

    res.json({
        success: true,
        message: 'Product Updated successfully',
    })
})

function generateCacheKey(req) {
    const baseUrl = req.path.replace(/^\/+|\/+$/g,'').replace(/\//g, ':');
    const params = req.query;
    const sortedParams = Object.keys(params)
        .sort()
        .map((Key) => `${Key}=${params[Key]}`)
        .join('&');
    return sortedParams ? `${baseUrl}:${sortedParams}` : baseUrl; 
}

app.listen(4000, ()=> {
    console.log("Server listening on port 4000");
})