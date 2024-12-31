import express from 'express'
import authRoutes from './routes/auth.route.js'
import movieRoutes from './routes/movieroute.js'
import tvRoutes from './routes/tvroute.js'
import searchRoutes from './routes/searchroute.js'
import { protectRoute } from './middleware/protectRoute.js'
import { ENV_VARS } from './config/envVars.js'
import { connectDB } from './config/db.js'
import cookieParser from 'cookie-parser'
import path from "path";


const app= express()
const PORT = ENV_VARS.PORT
app.use(express.json()) // with allow the req body 
app.use(cookieParser())
const __dirname = path.resolve();

app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/movie",protectRoute,movieRoutes)
app.use("/api/v1/tv",protectRoute,tvRoutes)
app.use("/api/v1/search",protectRoute,searchRoutes)


if (ENV_VARS.NODE_ENV === "production") {
	app.use(express.static(path.join(__dirname, "/frontend/dist")));

	app.get("*", (req, res) => {
		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
	});
}


app.listen(PORT,()=>{
 console.log("Server started at http://localhost:"+PORT)
 connectDB()
})
