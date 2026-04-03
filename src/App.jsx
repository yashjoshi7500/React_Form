import { useState } from "react";



function App()
{

  const [name,setName]=useState("");
  const [age,setAge]  =useState("");
  const [password,setPassword]=useState("");

  console.log("Render");

  function handleSubmit(e)
  {

    e.preventDefault();
    console.log(name);
    console.log(age);
    console.log(password);
  }

  return(
    <>

    <form onSubmit={handleSubmit}>

      <div>
        <label>Name:</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}></input>
      </div>

      <br></br>
      <div>
        <label>Age:</label>
        <input type="number" value={age} onChange={(e)=>setAge(e.target.value)}></input>
      </div>


       <br></br>
      <div>
        <label>Password:</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
      </div>

      <br></br>


      <button type="submit">Submit</button>


    </form>
    </>
  )

}

export default App;
