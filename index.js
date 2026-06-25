// const http=require('http');
// const serverRequestHandler=(request,response)=>{
//     console.log(request.url);
//     if(request.url==='/') return response.end('Home page requested');
//     else if(request.url === '/movies') return response.end('Movies requested');
//     else return response.end('Page not found');
// };
// console.log('Creating server...');
// const server=http.createServer(serverRequestHandler);
// console.log('Server created successfully...');
// server.listen(3000,()=>console.log('server is running on port 3000'));


const express=require('express');
const mongoose=require('mongoose');
const Product=require('./models/Product');
const app=express();
//app.get('/',(req,res)=>{
  //  res.send('Default page Requested');
//})
app.use(express.json());
app.get('/api/products',async(req,res)=>{
    try{
        const products=await Product.find()
        return res.json({products});
    }catch(e){
        return res.status(500).json({message:'Error finding products',error:err.message});
    }
})
app.post('/api/products',async(req,res)=>{
    const product=new Product(req.body)
    try{
        await product.save()

    }catch(err){
        return res.status(500).json({message:'Error creating product',error:err.message});
    }
    return res.json({message: 'Product created successfully',product});
})
const MONGO_URL="mongodb+srv://Renuga_B:18-Mar-06@cluster0.fixvgek.mongodb.net/?appName=Cluster0"
mongoose.connect(MONGO_URL)
.then(()=>console.log("MongoDB connected successfully..."))
.catch((err)=>console.log("Error in connecting MongoDB: ",err.message));
app.listen(3000,()=> console.log('Server is running on port 3000'));