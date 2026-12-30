import { BrowserRouter, Routes, Route } from "react-router"
import ProductForm from "./components/ProductForm"
import Products from "./components/Products"

function App() {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/products" element={<Products />} />
      <Route path="/products/create" element={<ProductForm />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
