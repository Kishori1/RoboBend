import React, { useEffect, useState } from "react";
import axios from "axios";
import { ChevronRight, User, Settings, Play } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RecipeSelection = ({ onRecipeLoad }) => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await axios.get("http://localhost:8000/recipes/");
      setRecipes(response.data);
    } catch (error) {
      console.error("Failed to fetch recipes:", error);
    }
  };


  const [operatorName, setOperatorName] = useState("");

useEffect(() => {
  const storedName = localStorage.getItem("operatorName");
  if (storedName) {
    setOperatorName(storedName);
  }
}, []);


  const [selectedRecipe, setSelectedRecipe] = useState(null);

const handleSelect = (recipe) => {
  setSelectedRecipe(recipe);
  localStorage.setItem("activeRecipe", JSON.stringify(recipe));
};


  return (
    <div className="font-['Inter'] bg-[#f1f5f9] px-[70px] py-6 min-h-screen text-[#111827]">
      <ToastContainer position="top-right" autoClose={1500} />

      {/* Navbar */}
      <div className="flex justify-between items-center bg-white p-2 md:p-3 border-b border-[#e5e7eb] mb-6 rounded-[10px]">
        <div className="flex flex-col">
          <strong className="text-[24px] font-bold text-[#111827]">
            Recipe Selection
          </strong>
          {/* <div className="text-[16px] text-[#6b7280] mt-1 flex items-center gap-1">
            <span>Home</span>
            <ChevronRight size={16} />
            <span>Jobs</span>
            <ChevronRight size={16} />
            <span className="text-[#111827] font-medium">Select Recipe</span>
          </div> */}
        </div>
        <div className="flex gap-3 items-center text-[13px] text-[#4b5563]">
          <span>Operator : {operatorName || "Unknown"}</span>
          <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center border text-gray-500">
            <User className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Recipe Card */}
      <div className="bg-white rounded-[8px] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
        <h3 className="text-[18px] font-bold mb-2">Select Recipe to Monitor</h3>
        <p className="text-[14px] text-[#6b7280] mb-5">
          Choose a recipe to load and monitor its active job status
        </p>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {recipes.map((recipe, idx) => (
            <div
  key={idx}
  className={`bg-white border rounded-[8px] p-4 shadow-sm hover:shadow-md transition duration-150 cursor-pointer ${
    selectedRecipe?.recipe_id === recipe.recipe_id ? "border-blue-500" : "border-[#e5e7eb]"
  }`}
  onClick={() => handleSelect(recipe)}
>
              <div className="flex justify-between items-center mb-3">
                <strong className="text-[15px] text-[#111827]">
                  {recipe.recipe_name}
                </strong>
                <span className="cursor-pointer text-[16px]">
                  <Settings size={18} />
                </span>
              </div>
              <p className="text-[14px] text-[#6b7280] mb-1">
                Recipe ID: {recipe.recipe_id}
              </p>
              <p className="text-[14px] text-[#6b7280] mb-1">
                Part Name: {recipe.part_name}
              </p>
              <p className="text-[14px] text-[#6b7280]">
                Date Created: {recipe.date_created}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center">
          <button
  className={`w-[240px] py-3 rounded-[8px] ${
    selectedRecipe ? "bg-blue-600 hover:bg-blue-700 cursor-pointer" : "bg-[#cbd5e1] cursor-not-allowed"
  } text-white font-semibold text-[14px] flex items-center justify-center gap-2`}
  disabled={!selectedRecipe}
 onClick={() => {
  if (selectedRecipe) {
    toast.success(`Recipe "${selectedRecipe.recipe_name}" loaded successfully!`);
    localStorage.setItem("activeRecipe", JSON.stringify(selectedRecipe));

    setTimeout(() => {
      if (onRecipeLoad) {
        onRecipeLoad(); // ✅ triggers nav change in App.jsx
      }
    }, 1000);
  }
}}


>
  <Play size={18} /> Load Selected Recipe
</button>


        </div>
      </div>
    </div>
  );
};

export default RecipeSelection;
