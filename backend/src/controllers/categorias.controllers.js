import getConnection from "../db/database.js"

const getCategorias = async (req, res) => {
  try {
    const connection = await getConnection()
    const result = await connection.query(
      "SELECT CategoriaID, CategoriaNombre, Descripcion, Imagen, TipoCategoria FROM categorias ORDER BY CategoriaID DESC",
    )

    res.json(result)
  } catch (error) {
    console.error("ERROR al obtener categorías:", error.message)
    res.status(500).json({ error: error.message })
  }
}

const getCategoriaById = async (req, res) => {
  try {
    const { id } = req.params
    const connection = await getConnection()
    const result = await connection.query("SELECT * FROM categorias WHERE CategoriaID = ?", [id])

    if (result.length === 0) {
      return res.status(404).json({ message: "Categoría no encontrada" })
    }

    res.json(result[0])
  } catch (error) {
    console.error("ERROR al obtener categoría:", error.message)
    res.status(500).json({ error: error.message })
  }
}

const createCategoria = async (req, res) => {
  try {
    const { CategoriaNombre, Descripcion, Imagen, TipoCategoria } = req.body

    if (!CategoriaNombre || !Descripcion) {
      return res.status(400).json({
        error: "El nombre y descripción son requeridos",
      })
    }

    const connection = await getConnection()
    const result = await connection.query(
      "INSERT INTO categorias (CategoriaNombre, Descripcion, Imagen, TipoCategoria) VALUES (?, ?, ?, ?)",
      [CategoriaNombre, Descripcion, Imagen, TipoCategoria],
    )

    res.status(201).json({
      message: "Categoría creada exitosamente",
      id: result.insertId,
    })
  } catch (error) {
    console.error("ERROR al crear categoría:", error.message)
    res.status(500).json({ error: error.message })
  }
}

const updateCategoria = async (req, res) => {
  try {
    const { id } = req.params
    const { CategoriaNombre, Descripcion, Imagen, TipoCategoria } = req.body

    const connection = await getConnection()
    const result = await connection.query(
      "UPDATE categorias SET CategoriaNombre = ?, Descripcion = ?, Imagen = ?, TipoCategoria = ? WHERE CategoriaID = ?",
      [CategoriaNombre, Descripcion, Imagen, TipoCategoria, id],
    )

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Categoría no encontrada" })
    }

    res.json({ message: "Categoría actualizada exitosamente" })
  } catch (error) {
    console.error("ERROR al actualizar categoría:", error.message)
    res.status(500).json({ error: error.message })
  }
}

const deleteCategoria = async (req, res) => {
  try {
    const { id } = req.params

    const connection = await getConnection()
    const result = await connection.query("DELETE FROM categorias WHERE CategoriaID = ?", [id])

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Categoría no encontrada" })
    }

    res.json({ message: "Categoría eliminada exitosamente" })
  } catch (error) {
    console.error("ERROR al eliminar categoría:", error.message)
    res.status(500).json({ error: error.message })
  }
}

export const methodHTTP = {
  getCategorias,
  getCategoriaById,
  createCategoria,
  updateCategoria,
  deleteCategoria,
}
