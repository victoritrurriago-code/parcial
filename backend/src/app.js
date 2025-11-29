import express from "express"
import cors from "cors"
import categoriaRoutes from "./routes/categorias.routes.js"

const app = express()

app.set("port", process.env.PORT || 5000)

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/categorias", categoriaRoutes)

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({
    message: "API de Inventario de Repuestos de Carro",
    version: "1.0.0",
  })
})

export default app
