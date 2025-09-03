// import app from "./app.js";
// import cloudinary from "cloudinary";

// cloudinary.v2.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// app.listen(process.env.PORT, () => {
//   console.log(`Server listening at port ${process.env.PORT}`);
// });


import app from "./app.js";
import dotenv from "dotenv";
import cloudinary from "cloudinary";



// Load .env file (if inside backend/config/.env, change path below)
dotenv.config({ path: "./config/.env" });

// Cloudinary config
cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
console.log("✅ Cloudinary connected:", cloudinary.v2.config().cloud_name);


// Get PORT from .env (default 5000 if missing)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server listening at port ${PORT}`);
});
