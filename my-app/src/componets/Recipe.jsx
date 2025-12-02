import { useState } from "react"

export default function Recipe() {
     const[recipename, setRecipeName]=useState("");
     const[Ingredients, setIngredients]=useState("");
     const[Instructions, setInstructions]=useState("");
     const[recipes, setRecipes]=useState([]);



    //  save recipes to LocalStorage
    const saveRecipes=(updateRecipes)=>{
        localStorage.setItem("recipes",JSON.stringify(updateRecipes))
        setRecipes(updateRecipes);
    }

// lOAD recipes

// add recipes

const handleSubmit=(e)=>{
   e.preventDefault();
   if (!recipename || !Ingredients || !Instructions) {
     alert("Please fill all fields");
    return;
   }
   else{
    const newRecipe={
        id:Date.now(),
        name:recipename,
        Ingredients,

    }
   saveRecipes([...recipes, newRecipe]);
   }
 setRecipeName("");
    setIngredients("");
    setInstructions("")
}


    return(
        <>
 <div style={{maxWidth:"600px", margin:"20px auto",border:"1px solid #ccc", padding:"40px", boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px" }}>
    <h1 style={{marginBottom:"20px", border:"1px solid #ccc", padding:"20px"}}>Recipe Book</h1>
   
   
   <form onSubmit={handleSubmit} >
     <div style={{marginBottom:"10px"}}>
        <label>Name:</label><br />
        <input type="text" style={{width:"98%", padding:"5px"}} value={recipename}   onChange={(e)=>setRecipeName(e.target.value)}/>

    </div>


    <div style={{marginBottom:"10px"}}>
        <label>Ingredients:</label><br />
        <input type="text" style={{width:"98%", padding:"5px"}} value={Ingredients}   onChange={(e)=>setIngredients(e.target.value)}  />

    </div>

    <div style={{marginBottom:"10px"}}>
        <label>Instructions:</label><br />
        <input type="text" style={{width:"98%", padding:"5px"}} value={Instructions}   onChange={(e)=>setInstructions(e.target.value)} />

    </div>
  <button style={{padding:"5px 10px"}} type="submit"> Add Recipe</button>

   </form>

 </div>

        </>
    )
    
}