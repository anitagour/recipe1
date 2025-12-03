import { useEffect, useState } from "react";

export default function Recipe() {
  const [recipename, setRecipeName] = useState("");
  const [Ingredients, setIngredients] = useState("");
  const [Instructions, setInstructions] = useState("");
  const [recipes, setRecipes] = useState([]);
   const[editingId, setEditingId] = useState(null);





  

  //  save recipes to LocalStorage
  const saveRecipes = (updateRecipes) => {
    localStorage.setItem("recipes", JSON.stringify(updateRecipes));
    setRecipes(updateRecipes);
  };

  // lOAD recipes


  useEffect(()=>{
 const storedRecipes=JSON.parse(localStorage.getItem("recipes"))||[];
 setRecipes(storedRecipes);
  },[])

  // add recipes

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!recipename || !Ingredients || !Instructions) {
      alert("Please fill all fields");
      return;
    } 
    if (editingId) {
        const updatedRecipes=recipes.map((r)=>
            r.id===editingId?{...r,name:recipename,Ingredients,Instructions}:r
        )
        saveRecipes(updatedRecipes);
        setEditingId(null)
    }
    else {
      const newRecipe = {
        id: Date.now(),
        name: recipename,
        Ingredients,
        Instructions
      };
      saveRecipes([...recipes, newRecipe]);
    }
    setRecipeName("");
    setIngredients("");
    setInstructions("");
  };
// delete recipe 
const handaleDelete=(id)=>{
    const updatedRecipes= recipes.filter((r)=>r.id!==id)
    saveRecipes(updatedRecipes);
}


//edit recipe n
const handleEdit=(r)=>{
    setRecipeName(r.name);
    setIngredients(r.Ingredients);
    setInstructions(r.Instructions);
    setEditingId(r.id)

}
  return (
    <>
      <div
        style={{
          maxWidth: "600px",
          margin: "20px auto",
          border: "1px solid #ccc",
          padding: "40px",
          boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
        }}
      >
        <h1
          style={{
            marginBottom: "20px",
            border: "1px solid #ccc",
            padding: "20px",
          }}
        >
          Recipe Book
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "10px" }}>
            <label>Name:</label>
            <br />
            <input
              type="text"
              style={{ width: "98%", padding: "5px" }}
              value={recipename}
              onChange={(e) => setRecipeName(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Ingredients:</label>
            <br />
            <input
              type="text"
              style={{ width: "98%", padding: "5px" }}
              value={Ingredients}
              onChange={(e) => setIngredients(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Instructions:</label>
            <br />
            <input
              type="text"
              style={{ width: "98%", padding: "5px" }}
              value={Instructions}
              onChange={(e) => setInstructions(e.target.value)}
            />
          </div>
          <button style={{ padding: "5px 10px" }} type="submit">
            {editingId ?"Update Recipe":" Add Recipe" }
           
          </button>
        </form>
      </div>

      <div
        style={{
          maxWidth: "600px",
          margin: "20px auto",
          border: "1px solid #ccc",
          padding: "40px",
          boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
        }}
      >
        <h3>All Recipes</h3>

        {recipes.length === 0 && <p>No Recipes added yet</p>}

        {recipes.map((r) => (
          <div
            key={r.id}
            style={{
              border: "1px solid #ccc",
              padding: "40px",
              marginBottom: "10px",
            }}
          >
            <h4>Recipe Name: {r.name}</h4>
            <p>
              <strong>Ingredentts:</strong>
            </p>
            <ul>{r.Ingredients}</ul>
            <p>
              <strong>Instructions:{r.Instructions}</strong>
            </p>
           
            <button style={{ padding: "3px 8px", marginRight: "5px" }} onClick={()=>handleEdit(r)} >
              edit
            </button>
            <button  onClick={()=>handaleDelete(r.id)}  style={{ padding: "3px 8px" }}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}
