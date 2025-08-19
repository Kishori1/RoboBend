import React, { useState } from "react";
import { MdDelete } from "react-icons/md";
import { FaHandPaper, FaTable, FaWrench, FaRedo, FaInbox } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { useEffect } from "react";

const logicBlockOptions = ["Picking", "Tilt Table", "Bend", "Rotate/Flip", "Drop"];

const blockIconMap = {
  "Picking": <FaHandPaper className="text-blue-600 text-base" />,
  "Tilt Table": <FaTable className="text-green-600 text-base" />,
  "Bend": <FaWrench className="text-purple-600 text-base" />,
  "Rotate/Flip": <FaRedo className="text-yellow-500 text-base" />,
  "Drop": <FaInbox className="text-red-500 text-base" />
};

export default function CreateRecipe() {
  const [recipe, setRecipe] = useState({
    name: "",
    number: "RCP-001",
    thickness: "2.0",
  });

  const [logicBlocks, setLogicBlocks] = useState(["Picking", "Tilt Table", "Bend"]);
  const [positions, setPositions] = useState([
    { action: "Picking", x: 120.5, y: 45.0, z: 10.0, rx: 0.0, ry: 0.0, rz: 90.0 },
    { action: "Tilt Table", x: 200.0, y: 100.0, z: 25.0, rx: 0.0, ry: 0.0, rz: 0.0 },
  ]);

  const handleDeletePosition = (index) => {
    const updated = positions.filter((_, i) => i !== index);
    setPositions(updated);
  };


  useEffect(() => {
  const storedRecipe = localStorage.getItem("selectedRecipe");
  if (storedRecipe) {
    const parsed = JSON.parse(storedRecipe);
    setRecipe({
      name: parsed.recipe_name || "",
      number: parsed.recipe_id || "RCP-001",
      thickness: parsed.thickness || "2.0",
    });

    // Clear after setting to prevent unwanted overwrite later
    localStorage.removeItem("selectedRecipe");
  }
}, []);

  return (
    <div className="p-6 md:px-16 bg-slate-100 min-h-screen overflow-y-auto">
      <div className="flex justify-between items-center bg-white p-4 border-b rounded-xl mb-6">
        <div>
          <strong className="text-2xl font-bold text-gray-900">Create Recipe</strong>
        </div>
        <div className="space-x-3">
          <button className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-4 py-3 text-sm font-medium">
            Help
          </button>
          <button className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-4 py-3 text-sm font-medium">
            Cancel
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Recipe Info */}
        <div className="bg-white shadow-md rounded-lg p-6 col-span-1">
          <h2 className="font-semibold text-lg mb-4">Recipe Information</h2>
          <div className="space-y-4">
  <div className="flex flex-col">
    <label className="text-sm text-gray-700 mb-1">Recipe Name</label>
   <input
  type="text"
  placeholder="Enter recipe name"
  value={recipe.name}
  onChange={(e) => setRecipe({ ...recipe, name: e.target.value })}
  className="w-full border rounded-md px-3 py-2"
/>

  </div>
  <div className="flex flex-col">
    <label className="text-sm text-gray-700 mb-1">Recipe Number</label>
    <input type="text" value={recipe.number} disabled className="w-full border rounded-md px-3 py-2 bg-gray-100" />
  </div>
  <div className="flex flex-col">
    <label className="text-sm text-gray-700 mb-1">Sheet Thickness (mm)</label>
    <input type="number" value={recipe.thickness} className="w-full border rounded-md px-3 py-2" />
  </div>
  <button className="bg-blue-600 hover:bg-blue-700 text-white rounded-md w-full py-2 font-medium">
     Save Recipes Data
  </button>
</div>

        </div>

        {/* Logic Block Builder */}
        <div className="col-span-2 bg-white shadow-md rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">Logic Block Builder</h2>
            <select className="border px-3 py-2 rounded-md">
            <option disabled selected>Add Logic Block</option>
            <option>A/1 Picking</option>
            <option>B/2 Tilt Table Logic</option>
            <option>C/3 First Bend Logic</option>
            <option>D/4 Rotate Left Logic</option>
            <option>E/5 Rotate Right Logic</option>
            <option>F/6 Reposition Logic</option>
            <option>G/7 Flip Logic</option>
            <option>H/8 Continue Bend</option>
            <option>I/9 Drop Logic</option>
            <option>Z/0 No Logic</option>
          </select>

          </div>

          {/* ✅ Updated Logic Block Tags Section */}
          <div className="flex flex-wrap gap-2 mb-4">
            {logicBlocks.map((block, idx) => (
              <span
                key={idx}
                className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full border border-gray-300 shadow-sm"
              >
                {blockIconMap[block]}
                <span className="text-sm text-gray-800">{block}</span>
                <button
                  className="bg-transparent p-0 m-0 border-none outline-none focus:outline-none focus:ring-0 text-gray-500 hover:text-gray-800"
                >
                  <IoMdClose size={14} />
                </button>
              </span>
            ))}

            <button className="w-8 h-8 border border-dashed border-gray-400 rounded-md text-lg text-gray-500 hover:bg-gray-100 flex items-center justify-center">
              +
            </button>
          </div>

          {/* Position Config */}
          {/* Position Config with Labels */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-6">
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">X Position</label>
              <input type="number" className="border rounded-md px-3 py-2" />
            </div>
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">Y Position</label>
              <input type="number" className="border rounded-md px-3 py-2" />
            </div>
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">Z Position</label>
              <input type="number" className="border rounded-md px-3 py-2" />
            </div>
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">RX Rotation</label>
              <input type="number" className="border rounded-md px-3 py-2" />
            </div>
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">RY Rotation</label>
              <input type="number" className="border rounded-md px-3 py-2" />
            </div>
            <div className="flex flex-col">
              <label className="text-sm text-gray-700 mb-1">RZ Rotation</label>
              <input type="number" className="border rounded-md px-3 py-2" />
            </div>
          </div>


          {/* Data Table */}
          <div className="overflow-auto border rounded-lg">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-4 py-2">Step</th>
                  <th className="px-4 py-2">Action</th>
                  <th className="px-4 py-2">X</th>
                  <th className="px-4 py-2">Y</th>
                  <th className="px-4 py-2">Z</th>
                  <th className="px-4 py-2">RX</th>
                  <th className="px-4 py-2">RY</th>
                  <th className="px-4 py-2">RZ</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((pos, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="px-4 py-2">{idx + 1}</td>
                    <td className="px-4 py-2">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">{pos.action}</span>
                    </td>
                    <td className="px-4 py-2">{pos.x}</td>
                    <td className="px-4 py-2">{pos.y}</td>
                    <td className="px-4 py-2">{pos.z}</td>
                    <td className="px-4 py-2">{pos.rx}</td>
                    <td className="px-4 py-2">{pos.ry}</td>
                    <td className="px-4 py-2">{pos.rz}</td>
                    <td className="px-4 py-2">
                      <button
                        className="bg-transparent p-0 m-0 border-none outline-none focus:outline-none focus:ring-0"
                        onClick={() => handleDeletePosition(idx)}
                      >
                        <MdDelete className="text-red-600 text-lg" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end mt-2 gap-3 text-sm">
            <button className="text-blue-600 ">Fill from Robot</button>
            <button className="text-red-600 ">Clear</button>
            
          </div>
        </div>

        {/* Logic Block Guide */}
        <div className="bg-white shadow-md rounded-lg p-6 col-span-1">
          <h2 className="font-semibold text-lg mb-4">Logic Block Guide</h2>
          <ul className="space-y-2 text-sm">
            <li><span className="text-blue-500 font-medium">● Picking:</span> Robot picks up the sheet material</li>
            <li><span className="text-blue-500 font-medium">● Tilt Table:</span> Positions sheet on the bending table</li>
            <li><span className="text-blue-500 font-medium">● Bend:</span> Performs the bending operation</li>
            <li><span className="text-blue-500 font-medium">● Rotate/Flip:</span> Repositions the sheet</li>
            <li><span className="text-blue-500 font-medium">● Drop:</span> Places finished part in output area</li>
          </ul>
        </div>
      </div>

      <div className="flex justify-between items-center mt-10 px-2">
        <div className="space-x-4 text-sm">
          <span className="text-green-500 font-medium">● Recipe Info Complete</span>
          <span className="text-yellow-500 font-medium">● Required Steps Added</span>
          <span className="text-red-500 font-medium">● Position Data Incomplete</span>
        </div>
        <div className="space-x-4">

          <button className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-4 py-3 text-sm font-medium">
            Save as Draft
          </button>
          <button className="btn bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white rounded-xl px-4 py-3 text-sm font-medium">
            Save Recipe
          </button>
        </div>
      </div>
    </div>
  );
}
