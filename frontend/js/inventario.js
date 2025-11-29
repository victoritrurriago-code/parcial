import { obtainCategories, createCategory, deleteCategory } from "../apiConnection/consumeApi.js"
import bootstrap from "bootstrap" // Declare the bootstrap variable

let categoriesData = []

document.addEventListener("DOMContentLoaded", () => {
  getCategories()
  setupFormSubmit()
})

async function getCategories() {
  const loadingAlert = document.getElementById("loadingAlert")
  const errorAlert = document.getElementById("errorAlert")
  const tbody = document.querySelector("tbody")

  // Show loading
  loadingAlert.classList.remove("d-none")
  errorAlert.classList.add("d-none")
  tbody.innerHTML = ""

  try {
    categoriesData = await obtainCategories()

    // Hide loading
    loadingAlert.classList.add("d-none")

    // Update counter
    document.getElementById("totalCategorias").textContent = categoriesData.length

    // Render categories
    renderCategories(categoriesData)
  } catch (error) {
    loadingAlert.classList.add("d-none")
    errorAlert.classList.remove("d-none")
    document.getElementById("errorMessage").textContent =
      "Error al cargar las categorías. Verifica que el servidor esté corriendo."
    console.error("Error:", error)
  }
}

function renderCategories(categories) {
  const tbody = document.querySelector("tbody")
  tbody.innerHTML = ""

  if (categories.length === 0) {
    tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-5">
                    <i class="bi bi-inbox fs-1 text-muted"></i>
                    <p class="text-muted mt-3">No hay categorías registradas</p>
                </td>
            </tr>
        `
    return
  }

  categories.forEach((category) => {
    const { CategoriaID, CategoriaNombre, Descripcion, Imagen, TipoCategoria } = category
    const row = document.createElement("tr")

    const imageUrl = Imagen || "/assorted-car-parts.png"

    row.innerHTML = `
            <td class="fw-bold">${CategoriaID}</td>
            <td>${CategoriaNombre}</td>
            <td>${Descripcion.substring(0, 50)}${Descripcion.length > 50 ? "..." : ""}</td>
            <td>
                <img src="${imageUrl}" 
                     alt="${CategoriaNombre}" 
                     class="cuenta"
                     onerror="this.src='/assorted-car-parts.png'">
            </td>
            <td>
                <span class="badge ${TipoCategoria === "Fisica" ? "color1" : "color7"} px-3 py-2">
                    <i class="bi bi-${TipoCategoria === "Fisica" ? "box-seam" : "cloud"} me-2"></i>
                    ${TipoCategoria || "N/A"}
                </span>
            </td>
            <td class="text-center">
                <div class="btn-group" role="group">
                    <button class="btn color1 btn-sm" onclick="window.viewDetails(${CategoriaID})" title="Ver detalles">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn color5 btn-sm" onclick="window.editCategory(${CategoriaID})" title="Editar">
                        <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn color2 btn-sm" onclick="window.deleteCategoryHandler(${CategoriaID})" title="Eliminar">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </td>
        `

    tbody.appendChild(row)
  })
}

function setupFormSubmit() {
  const btnSubmit = document.getElementById("btnSubmit")
  const form = document.getElementById("formulario")

  btnSubmit.addEventListener("click", async (e) => {
    e.preventDefault()

    const nombre = document.getElementById("nombre").value.trim()
    const descripcion = document.getElementById("descripcion").value.trim()
    const imagen = document.getElementById("imagen").value.trim()
    const tipoCategoria = document.getElementById("tipoCategoria").value

    // Validation
    if (!nombre || !descripcion || !tipoCategoria) {
      alert("Por favor completa todos los campos obligatorios")
      return
    }

    const categoryData = {
      CategoriaNombre: nombre,
      Descripcion: descripcion,
      Imagen: imagen || "/assorted-car-parts.png",
      TipoCategoria: tipoCategoria,
    }

    try {
      btnSubmit.disabled = true
      btnSubmit.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Guardando...'

      await createCategory(categoryData)

      // Reset form
      form.reset()

      // Close modal
      const modal = bootstrap.Modal.getInstance(document.getElementById("registerCategory"))
      modal.hide()

      // Show success message
      showSuccessMessage("Categoría creada exitosamente")

      // Reload categories
      await getCategories()
    } catch (error) {
      alert("Error al crear la categoría: " + error.message)
    } finally {
      btnSubmit.disabled = false
      btnSubmit.innerHTML = '<i class="bi bi-check-circle me-2"></i>Guardar Categoría'
    }
  })
}

// Global functions for button handlers
window.viewDetails = (id) => {
  const category = categoriesData.find((c) => c.CategoriaID === id)
  if (category) {
    alert(
      `Detalles de la categoría:\n\nID: ${category.CategoriaID}\nNombre: ${category.CategoriaNombre}\nDescripción: ${category.Descripcion}\nTipo: ${category.TipoCategoria}`,
    )
  }
}

window.editCategory = (id) => {
  const category = categoriesData.find((c) => c.CategoriaID === id)
  if (category) {
    alert(`Función de edición en desarrollo.\nEditarás: ${category.CategoriaNombre}`)
    // Here you would populate a modal with the category data for editing
  }
}

window.deleteCategoryHandler = async (id) => {
  const category = categoriesData.find((c) => c.CategoriaID === id)

  if (confirm(`¿Estás seguro de eliminar la categoría "${category.CategoriaNombre}"?`)) {
    try {
      await deleteCategory(id)
      showSuccessMessage("Categoría eliminada exitosamente")
      await getCategories()
    } catch (error) {
      alert("Error al eliminar la categoría: " + error.message)
    }
  }
}

function showSuccessMessage(message) {
  const div = document.createElement("div")
  div.className = "alert color1 position-fixed top-0 start-50 translate-middle-x mt-3"
  div.style.zIndex = "9999"
  div.innerHTML = `<i class="bi bi-check-circle me-2"></i>${message}`

  document.body.appendChild(div)

  setTimeout(() => {
    div.remove()
  }, 3000)
}
