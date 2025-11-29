import app from "./app.js"

const main = () => {
  app.listen(app.get("port"))
  console.log("🚗 Servidor de Repuestos corriendo en el puerto", app.get("port"))
  console.log("📡 API disponible en http://localhost:" + app.get("port") + "/api/categorias")
}

main()
