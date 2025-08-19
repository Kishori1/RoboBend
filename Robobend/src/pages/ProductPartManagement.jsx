import React, { useState, useEffect } from "react";
import axios from "axios";
import { Puzzle, SquarePen, ScrollText, Trash, Package } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Memoized Modal Component (defined outside main component)
const Modal = ({ title, children, onClose, onSave }) => {
    return (
      <div className="fixed inset-0 bg-gray-200 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-6 w-96 shadow-xl flex flex-col gap-4">
          <h2 className="text-xl font-bold text-blue-500">{title}</h2>
          {children}
          <div className="flex justify-end gap-2">
            <button className="px-4 py-2 rounded-md bg-gray-300 text-gray-800 text-sm hover:bg-gray-400" onClick={onClose}>Cancel</button>
            <button className="px-4 py-2 rounded-md bg-blue-500 text-white text-sm hover:bg-blue-600" onClick={onSave}>Save</button>
          </div>
        </div>
      </div>
    );
  };

const ProductPartManagement = () => {
  const [products, setProducts] = useState([]);
  const [parts, setParts] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    product_id: "",
    description: "",
    date_created: ""
  });

  const [isPartModalOpen, setIsPartModalOpen] = useState(false);
  const [newPart, setNewPart] = useState({ productId: "", name: "", id: "", date: "" });

  const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
  const [newRecipe, setNewRecipe] = useState({ partName: "", name: "", id: "", thickness: "", date: "" });
  
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const [viewPartsProduct, setViewPartsProduct] = useState(null);
  const [isViewPartsModalOpen, setIsViewPartsModalOpen] = useState(false);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
const [editProduct, setEditProduct] = useState(null);

const [isEditPartModalOpen, setIsEditPartModalOpen] = useState(false);
const [editPart, setEditPart] = useState(null);

const [isEditRecipeModalOpen, setIsEditRecipeModalOpen] = useState(false);
const [editRecipe, setEditRecipe] = useState(null);

const [confirmDeletePartId, setConfirmDeletePartId] = useState(null);
const [showConfirmPartModal, setShowConfirmPartModal] = useState(false);

const [confirmDeleteRecipeId, setConfirmDeleteRecipeId] = useState(null);
const [showConfirmRecipeModal, setShowConfirmRecipeModal] = useState(false);


  useEffect(() => { fetchAllData(); }, []);

  const fetchAllData = async () => {
    try {
      const [productRes, partRes, recipeRes] = await Promise.all([
        axios.get("http://localhost:8000/products/"),
        axios.get("http://localhost:8000/parts/"),
        axios.get("http://localhost:8000/recipes/")
      ]);
      setProducts(productRes.data);
      setParts(partRes.data);
      setRecipes(recipeRes.data);
    } catch {
      toast.error("Failed to fetch data. Check your server.");
    }
  };

  const sortBySearch = (items, key) => {
    if (!searchQuery) return items;
    const lowerQuery = searchQuery.toLowerCase();
    const matched = items.filter(item => item[key]?.toLowerCase().includes(lowerQuery));
    const unmatched = items.filter(item => !item[key]?.toLowerCase().includes(lowerQuery));
    return [...matched, ...unmatched];
  };

  const sortedProducts = sortBySearch(products, "name");
  const sortedParts = sortBySearch(parts, "part_name");
  const sortedRecipes = sortBySearch(recipes, "recipe_name");

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.product_id) {
      toast.warn("Product name and ID are required.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:8000/products/", newProduct);
      setProducts([...products, res.data]);
      setIsModalOpen(false);
      setNewProduct({ name: "", product_id: "", description: "", date_created: "" });
      toast.success("Product created successfully!");
    } catch {
      toast.error("Failed to create product.");
    }
  };

  const handleAddPart = async () => {
    if (!newPart.productId || !newPart.name || !newPart.id) {
      toast.warn("Product, Part name, and ID are required.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:8000/parts/", {
        product_name: newPart.productId,
        part_name: newPart.name,
        part_id: newPart.id,
        date_created: newPart.date
      });
      setParts([...parts, res.data]);
      setIsPartModalOpen(false);
      setNewPart({ productId: "", name: "", id: "", date: "" });
      toast.success("Part created successfully!");
    } catch {
      toast.error("Failed to create part.");
    }
  };

  const handleAddRecipe = async () => {
    if (!newRecipe.partName || !newRecipe.name || !newRecipe.id) {
      toast.warn("Part, Recipe name, and ID are required.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:8000/recipes/", {
        part_name: newRecipe.partName,
        recipe_name: newRecipe.name,
        recipe_id: newRecipe.id,
        thickness: newRecipe.thickness,
        date_created: newRecipe.date
      });
      setRecipes([...recipes, res.data]);
      setIsRecipeModalOpen(false);
      setNewRecipe({ partName: "", name: "", id: "", thickness: "", date: "" });
      toast.success("Recipe created successfully!");
    } catch {
      toast.error("Failed to create recipe.");
    }
  };

  // const handleDeleteProduct = async (id) => {
  //   const confirmDelete = window.confirm(
  //   "Are you sure you want to delete this product?\n\nAll associated parts and recipes will also be deleted."
  // );
  // if (!confirmDelete) return;
  //   try {
  //     await axios.delete(`http://localhost:8000/products/${id}/`);
  //     setProducts(products.filter((p) => p.product_id !== id));
  //     toast.success("Product deleted successfully!");
  //   } catch {
  //     toast.error("Failed to delete product.");
  //   }
  // };

  const handleDeleteProduct = async (id) => {

  try {
    const deletedProduct = products.find((p) => p.id === id);
    const productName = deletedProduct?.name;

    // 1. Delete linked recipes first
    const linkedParts = parts.filter((part) => part.product_name === productName);
    const linkedPartNames = linkedParts.map((p) => p.part_name);

    for (const recipe of recipes) {
      if (linkedPartNames.includes(recipe.part_name)) {
        await axios.delete(`http://localhost:8000/recipes/${recipe.id}/`);
      }
    }

    // 2. Delete linked parts
    for (const part of linkedParts) {
      await axios.delete(`http://localhost:8000/parts/${part.id}/`);
    }

    // 3. Delete product itself
    await axios.delete(`http://localhost:8000/products/${id}/`);

    // 4. Update frontend state
    setProducts(products.filter((p) => p.id !== id));
    setParts(parts.filter((part) => part.product_name !== productName));
    setRecipes(recipes.filter((recipe) => !linkedPartNames.includes(recipe.part_name)));

    toast.success("Product and all related data deleted!", { toastId: "delete-product" });
  } catch (error) {
    console.error("Delete failed:", error);
    toast.error("Failed to delete product or related data.");
  }
};


 const handleDeletePart = async (partId) => {
  try {
    // Step 1: Find the part object
    const partToDelete = parts.find((p) => p.id === partId);
    if (!partToDelete) {
      toast.error("Part not found.");
      return;
    }

    // Step 2: Find and delete linked recipes
    const linkedRecipes = recipes.filter((r) => r.part_name === partToDelete.part_name);

    for (const recipe of linkedRecipes) {
      await axios.delete(`http://localhost:8000/recipes/${recipe.id}/`);
    }

    // Step 3: Delete the part itself
    await axios.delete(`http://localhost:8000/parts/${partId}/`);

    // Step 4: Update UI
    setRecipes((prev) => prev.filter((r) => r.part_name !== partToDelete.part_name));
    setParts((prev) => prev.filter((p) => p.id !== partId));

    toast.success(
      `Deleted ${linkedRecipes.length} recipe(s) and part "${partToDelete.part_name}" successfully.`,
      { toastId: `delete-part-${partId}` }
    );
  } catch (error) {
    console.error("Failed to delete part and its recipes:", error);
    toast.error("Failed to delete part or its linked recipes.");
  }
};


  const handleDeleteRecipe = async (id) => {
  try {
    await axios.delete(`http://localhost:8000/recipes/${id}/`);
    setRecipes((prev) => prev.filter((r) => r.id !== id));
    toast.success("Recipe deleted successfully!", { toastId: `delete-recipe-${id}` });
  } catch (error) {
    console.error("Failed to delete recipe:", error);
    toast.error("Failed to delete recipe.");
  }
};



  return (
    <div className="min-h-screen overflow-y-auto p-6 md:px-[70px] bg-gray-50 text-gray-900">
      <ToastContainer position="top-right" autoClose={1500} />
      <div className="flex justify-between items-center bg-white p-4 border-b rounded-xl mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900">Product & Part Management</h1>
        <div className="flex gap-3">
          <button onClick={() => setIsModalOpen(true)} className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-4 py-3 text-sm font-medium">
            Create New Product
          </button>
          <button className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-4 py-3 text-sm font-medium">
            Export CSV
          </button>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search products, parts, or recipes..."
          className="flex-1 p-4 border border-gray-300 rounded-xl bg-white text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Products */}
        <div className="bg-white shadow-xl rounded-2xl p-4 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
              <Package className="w-5 h-5 text-blue-500" /> Products
            </div>
            <span className="text-sm text-gray-500">{products.length} items</span>
          </div>
          <div className="overflow-y-auto flex-1 space-y-4">
            {sortedProducts.map((product, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500 hover:border-yellow-500 transition">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{product.name}</h3>
                    <p className="text-xs text-gray-500">{product.product_id}</p>
                    <p className="text-xs text-gray-400 mt-1">{product.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      <span className="bg-gray-200 px-2 py-1 rounded-full">{product.date_created}</span>
                    </div>
                  </div>
                 <div className="flex gap-1 items-center">
  <button
    className="bg-transparent p-0 m-0 border-none outline-none focus:ring-0 focus:outline-none"
    onClick={() => {
      setEditProduct(product);
      setIsEditModalOpen(true);
    }}
  >
    <SquarePen className="text-yellow-500 w-5 h-5" />
  </button>

  <button
    className="bg-transparent p-0 m-0 border-none outline-none focus:ring-0 focus:outline-none"
    onClick={() => {
      setConfirmDeleteId(product.id);
      setShowConfirmModal(true);
    }}
  >
    <Trash className="text-red-500 w-5 h-5" />
  </button>
</div>

                </div>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xs text-gray-500">{product.parts} parts</span>
                  <div className="flex gap-2">
                    <button className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-2 py-1 text-xs" onClick={() => setIsPartModalOpen(true)}>Add Part</button>
                    <button
  className="btn bg-gray-700 text-gray-200 hover:bg-gray-600 rounded-xl px-2 py-1 text-xs"
  onClick={() => {
    setViewPartsProduct(product);
    setIsViewPartsModalOpen(true);
  }}
>
  View Parts
</button>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Parts */}
        <div className="bg-white shadow-xl rounded-2xl p-4 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
              <Puzzle className="w-5 h-5 text-blue-500" /> Parts
            </div>
            <span className="text-sm text-gray-500">{parts.length} items</span>
          </div>
          <div className="overflow-y-auto flex-1 space-y-4">
            {sortedParts.map((part, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500 hover:border-yellow-500 transition">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Part: {part.part_name}</h3>
                    <p className="text-xs text-gray-500">Part ID: {part.part_id}</p>
                    <p className="text-xs text-gray-500">Product: {part.product_name}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      <span className="bg-gray-200 px-2 py-1 rounded-full">Date: {part.date_created}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 items-center">
  <button
    className="bg-transparent p-0 m-0 border-none outline-none focus:ring-0 focus:outline-none"
    onClick={() => {
      setEditPart(part);
      setIsEditPartModalOpen(true);
    }}
  >
    <SquarePen className="w-5 h-5 text-yellow-500" />
  </button>

  <button
    className="bg-transparent p-0 m-0 border-none outline-none focus:ring-0 focus:outline-none"
    onClick={() => {
      setConfirmDeletePartId(part.id);
      setShowConfirmPartModal(true);
    }}
  >
    <Trash className="w-5 h-5 text-red-500" />
  </button>
</div>

                </div>
                <div className="flex justify-end items-center mt-3 gap-2">
                  <button className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-2 py-1 text-xs" onClick={() => setIsRecipeModalOpen(true)}>Add Recipe</button>
                  {/* <button className="btn bg-gray-700 text-gray-200 hover:bg-gray-600 rounded-xl px-2 py-1 text-xs">Link Recipe</button> */}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recipes */}
        <div className="bg-white shadow-xl rounded-2xl p-4 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
              <ScrollText className="w-5 h-5 text-blue-500" /> Recipes
            </div>
            <span className="text-sm text-gray-500">{recipes.length} items</span>
          </div>
          <div className="overflow-y-auto flex-1 space-y-4">
            {sortedRecipes.map((recipe, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500 hover:border-yellow-500 transition">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{recipe.recipe_name}</h3>
                    <p className="text-xs text-gray-500">Recipe ID: {recipe.recipe_id}</p>
                    <p className="text-xs text-gray-500">Part: {recipe.part_name}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      <span className="bg-gray-200 px-2 py-1 rounded-full">Thickness: {recipe.thickness}</span>
                      <span className="bg-gray-200 px-2 py-1 rounded-full">Date: {recipe.date_created}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 items-center">
  <button
    className="bg-transparent p-0 m-0 border-none outline-none focus:ring-0 focus:outline-none"
    onClick={() => {
      setEditRecipe(recipe);
      setIsEditRecipeModalOpen(true);
    }}
  >
    <SquarePen className="w-5 h-5 text-yellow-500" />
  </button>

  <button
    className="bg-transparent p-0 m-0 border-none outline-none focus:ring-0 focus:outline-none"
    onClick={() => {
      setConfirmDeleteRecipeId(recipe.id);
      setShowConfirmRecipeModal(true);
    }}
  >
    <Trash className="w-5 h-5 text-red-500" />
  </button>
</div>

                </div>
                <div className="flex justify-end items-center mt-3">
                  <button
  className="btn bg-gray-700 text-gray-200 hover:bg-gray-600 rounded-xl px-2 py-1 text-xs"
  onClick={() => {
    localStorage.setItem("selectedRecipe", JSON.stringify(recipe));
    window.location.href = "/create-recipe"; // Replace with router navigation if using react-router
  }}
>
  View Details
</button>

                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      {isModalOpen && (
        <Modal title="Add New Product" onClose={() => setIsModalOpen(false)} onSave={handleAddProduct}>
          <input type="text" placeholder="Product Name" className="p-2 border rounded-md w-full text-sm"
            value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} />
          <input type="text" placeholder="Product ID" className="p-2 border rounded-md w-full text-sm"
            value={newProduct.product_id} onChange={(e) => setNewProduct({ ...newProduct, product_id: e.target.value })} />
          <input type="text" placeholder="Description" className="p-2 border rounded-md w-full text-sm"
            value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} />
          <input type="date" className="p-2 border rounded-md w-full text-sm"
            value={newProduct.date_created} onChange={(e) => setNewProduct({ ...newProduct, date_created: e.target.value })} />
        </Modal>
      )}

      {isPartModalOpen && (
        <Modal title="Add New Part" onClose={() => setIsPartModalOpen(false)} onSave={handleAddPart}>
          <select className="p-2 border rounded-md w-full text-sm"
            value={newPart.productId} onChange={(e) => setNewPart({ ...newPart, productId: e.target.value })}>
            <option value="">Select Product</option>
            {products.map((prod) => (
              <option key={prod.product_id} value={prod.name}>{prod.name}</option>
            ))}
          </select>
          <input type="text" placeholder="Part Name" className="p-2 border rounded-md w-full text-sm"
            value={newPart.name} onChange={(e) => setNewPart({ ...newPart, name: e.target.value })} />
          <input type="text" placeholder="Part ID" className="p-2 border rounded-md w-full text-sm"
            value={newPart.id} onChange={(e) => setNewPart({ ...newPart, id: e.target.value })} />
          <input type="date" className="p-2 border rounded-md w-full text-sm"
            value={newPart.date} onChange={(e) => setNewPart({ ...newPart, date: e.target.value })} />
        </Modal>
      )}

      {isRecipeModalOpen && (
        <Modal title="Add New Recipe" onClose={() => setIsRecipeModalOpen(false)} onSave={handleAddRecipe}>
          <select className="p-2 border rounded-md w-full text-sm"
            value={newRecipe.partName} onChange={(e) => setNewRecipe({ ...newRecipe, partName: e.target.value })}>
            <option value="">Select Part</option>
            {parts.map((part) => (
              <option key={part.part_id} value={part.part_name}>{part.part_name}</option>
            ))}
          </select>
          <input type="text" placeholder="Recipe Name" className="p-2 border rounded-md w-full text-sm"
            value={newRecipe.name} onChange={(e) => setNewRecipe({ ...newRecipe, name: e.target.value })} />
          <input type="text" placeholder="Recipe ID" className="p-2 border rounded-md w-full text-sm"
            value={newRecipe.id} onChange={(e) => setNewRecipe({ ...newRecipe, id: e.target.value })} />
          <input type="text" placeholder="Thickness" className="p-2 border rounded-md w-full text-sm"
            value={newRecipe.thickness} onChange={(e) => setNewRecipe({ ...newRecipe, thickness: e.target.value })} />
          <input type="date" className="p-2 border rounded-md w-full text-sm"
            value={newRecipe.date} onChange={(e) => setNewRecipe({ ...newRecipe, date: e.target.value })} />
        </Modal>
      )}

      {showConfirmModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Confirm Deletion</h2>
      <p className="text-sm text-gray-600 mb-6">
        Are you sure you want to delete this product? All associated parts and recipes will also be deleted.
      </p>
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowConfirmModal(false)}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 text-sm"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            handleDeleteProduct(confirmDeleteId);
            setShowConfirmModal(false);
          }}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
        >
          Yes, Delete
        </button>
      </div>
    </div>
  </div>
)}

{isViewPartsModalOpen && viewPartsProduct && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
         {viewPartsProduct.name}
      </h2>

      <ul className="space-y-2 max-h-60 overflow-y-auto">
        {parts.filter((part) => part.product_name === viewPartsProduct.name).length > 0 ? (
          parts
            .filter((part) => part.product_name === viewPartsProduct.name)
            .map((part, idx) => (
              <li key={idx} className="text-sm text-gray-700 border-b pb-1">
                🔧 {part.part_name} ({part.part_id})
              </li>
            ))
        ) : (
          <li className="text-sm text-gray-500 italic">No parts found for this product.</li>
        )}
      </ul>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => setIsViewPartsModalOpen(false)}
           className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 text-sm"
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}


{isEditModalOpen && editProduct && (
  <Modal
    title="Edit Product"
    onClose={() => setIsEditModalOpen(false)}
    onSave={async () => {
      if (!editProduct.name || !editProduct.product_id) {
        toast.warn("Product name and ID are required.");
        return;
      }
      try {
        const res = await axios.put(`http://localhost:8000/products/${editProduct.id}/`, {
          name: editProduct.name,
          product_id: editProduct.product_id,
          description: editProduct.description,
          date_created: editProduct.date_created,
        });

        // Replace in frontend
        setProducts((prev) =>
          prev.map((p) => (p.id === editProduct.id ? res.data : p))
        );

        toast.success("Product updated successfully!");
        setIsEditModalOpen(false);
      } catch (err) {
        console.error("Update failed:", err);
        toast.error("Failed to update product.");
      }
    }}
  >
    <input
      type="text"
      placeholder="Product Name"
      className="p-2 border rounded-md w-full text-sm"
      value={editProduct.name}
      onChange={(e) =>
        setEditProduct({ ...editProduct, name: e.target.value })
      }
    />
    <input
      type="text"
      placeholder="Product ID"
      className="p-2 border rounded-md w-full text-sm"
      value={editProduct.product_id}
      onChange={(e) =>
        setEditProduct({ ...editProduct, product_id: e.target.value })
      }
    />
    <input
      type="text"
      placeholder="Description"
      className="p-2 border rounded-md w-full text-sm"
      value={editProduct.description}
      onChange={(e) =>
        setEditProduct({ ...editProduct, description: e.target.value })
      }
    />
    <input
      type="date"
      className="p-2 border rounded-md w-full text-sm"
      value={editProduct.date_created}
      onChange={(e) =>
        setEditProduct({ ...editProduct, date_created: e.target.value })
      }
    />
  </Modal>
)}
  {isEditPartModalOpen && editPart && (
  <Modal
    title="Edit Part"
    onClose={() => setIsEditPartModalOpen(false)}
    onSave={async () => {
      if (!editPart.part_name || !editPart.part_id || !editPart.product_name) {
        toast.warn("Part name, ID, and product are required.");
        return;
      }

      try {
        const res = await axios.put(`http://localhost:8000/parts/${editPart.id}/`, {
          part_name: editPart.part_name,
          part_id: editPart.part_id,
          product_name: editPart.product_name,
          date_created: editPart.date_created,
        });

        // Update frontend state
        setParts((prev) =>
          prev.map((p) => (p.id === editPart.id ? res.data : p))
        );

        toast.success("Part updated successfully!");
        setIsEditPartModalOpen(false);
      } catch (err) {
        console.error("Update failed:", err);
        toast.error("Failed to update part.");
      }
    }}
  >
    <select
      className="p-2 border rounded-md w-full text-sm"
      value={editPart.product_name}
      onChange={(e) =>
        setEditPart({ ...editPart, product_name: e.target.value })
      }
    >
      <option value="">Select Product</option>
      {products.map((prod) => (
        <option key={prod.id} value={prod.name}>
          {prod.name}
        </option>
      ))}
    </select>

    <input
      type="text"
      placeholder="Part Name"
      className="p-2 border rounded-md w-full text-sm"
      value={editPart.part_name}
      onChange={(e) =>
        setEditPart({ ...editPart, part_name: e.target.value })
      }
    />
    <input
      type="text"
      placeholder="Part ID"
      className="p-2 border rounded-md w-full text-sm"
      value={editPart.part_id}
      onChange={(e) =>
        setEditPart({ ...editPart, part_id: e.target.value })
      }
    />
    <input
      type="date"
      className="p-2 border rounded-md w-full text-sm"
      value={editPart.date_created}
      onChange={(e) =>
        setEditPart({ ...editPart, date_created: e.target.value })
      }
    />
  </Modal>
)}
{isEditRecipeModalOpen && editRecipe && (
  <Modal
    title="Edit Recipe"
    onClose={() => setIsEditRecipeModalOpen(false)}
    onSave={async () => {
      if (!editRecipe.recipe_name || !editRecipe.recipe_id || !editRecipe.part_name) {
        toast.warn("Recipe name, ID, and part are required.");
        return;
      }

      try {
        const res = await axios.put(`http://localhost:8000/recipes/${editRecipe.id}/`, {
          recipe_name: editRecipe.recipe_name,
          recipe_id: editRecipe.recipe_id,
          part_name: editRecipe.part_name,
          thickness: editRecipe.thickness,
          date_created: editRecipe.date_created,
        });

        // Update frontend
        setRecipes((prev) =>
          prev.map((r) => (r.id === editRecipe.id ? res.data : r))
        );

        toast.success("Recipe updated successfully!");
        setIsEditRecipeModalOpen(false);
      } catch (err) {
        console.error("Update failed:", err);
        toast.error("Failed to update recipe.");
      }
    }}
  >
    <select
      className="p-2 border rounded-md w-full text-sm"
      value={editRecipe.part_name}
      onChange={(e) =>
        setEditRecipe({ ...editRecipe, part_name: e.target.value })
      }
    >
      <option value="">Select Part</option>
      {parts.map((part) => (
        <option key={part.id} value={part.part_name}>
          {part.part_name}
        </option>
      ))}
    </select>

    <input
      type="text"
      placeholder="Recipe Name"
      className="p-2 border rounded-md w-full text-sm"
      value={editRecipe.recipe_name}
      onChange={(e) =>
        setEditRecipe({ ...editRecipe, recipe_name: e.target.value })
      }
    />
    <input
      type="text"
      placeholder="Recipe ID"
      className="p-2 border rounded-md w-full text-sm"
      value={editRecipe.recipe_id}
      onChange={(e) =>
        setEditRecipe({ ...editRecipe, recipe_id: e.target.value })
      }
    />
    <input
      type="text"
      placeholder="Thickness"
      className="p-2 border rounded-md w-full text-sm"
      value={editRecipe.thickness}
      onChange={(e) =>
        setEditRecipe({ ...editRecipe, thickness: e.target.value })
      }
    />
    <input
      type="date"
      className="p-2 border rounded-md w-full text-sm"
      value={editRecipe.date_created}
      onChange={(e) =>
        setEditRecipe({ ...editRecipe, date_created: e.target.value })
      }
    />
  </Modal>
)}
{/* Confirm Part Deletion */}
{showConfirmPartModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Confirm Deletion</h2>
      <p className="text-sm text-gray-600 mb-6">
        Are you sure you want to delete this part? All associated recipes will also be deleted.
      </p>
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowConfirmPartModal(false)}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 text-sm"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            handleDeletePart(confirmDeletePartId);
            setShowConfirmPartModal(false);
          }}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
        >
          Yes, Delete
        </button>
      </div>
    </div>
  </div>
)}

{/* Confirm Recipe Deletion */}
{showConfirmRecipeModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Confirm Deletion</h2>
      <p className="text-sm text-gray-600 mb-6">
        Are you sure you want to delete this recipe?
      </p>
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowConfirmRecipeModal(false)}
          className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 text-sm"
        >
          Cancel
        </button>
        <button
          onClick={() => {
            handleDeleteRecipe(confirmDeleteRecipeId);
            setShowConfirmRecipeModal(false);
          }}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
        >
          Yes, Delete
        </button>
      </div>
    </div>
  </div>
)}


    </div>
  );
};

export default ProductPartManagement;
