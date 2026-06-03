import { useEffect, useState } from "react";

function App() {
  const [data,newdata]=useState("")

  const getuser=()=>{
    axios.get("http://localhost:5000/data")
    .then(res=>newdata(res.data))

  }
  return (
    <div style={{backgroundColor:"pink"}}>
      <div >

    <div style={{display:"flex" ,alignItems:"center", gap:400}}>
    <h1 className="text-4xl font-bold text-black-700 p-7">
      FAQ
    </h1>


    <input style={{border :"solid" ,borderRadius:15 ,padding:8 }}
    type="text"
    value={data}
    placeholder="Search...."
    onChange={(e)=>newdata(e.target.value)}
    />
    </div>
    
    <div onClick={()=>newdata(getuser)} style={{border :"solid" ,borderRadius:15 ,padding:8, width:690, height:70,  fontSize:20, color:"black", margin:30, backgroundColor:"white"}}>
      <h1>"What services does NovaTech Solutions provide?</h1>
    </div>

    
    <div style={{border :"solid" ,borderRadius:15 ,padding:8, width:690, height:70,  fontSize:20, color:"black", margin:30, backgroundColor:"white"}}>
      <h1> "Where is your company located?</h1>
    </div>
    
    <div style={{border :"solid" ,borderRadius:15 ,padding:8, width:690, height:70,  fontSize:20, color:"black", margin:30, backgroundColor:"white"}}>
      <h1>"Do you create custom websites?</h1>
    </div>
    
    <div style={{border :"solid" ,borderRadius:15 ,padding:8, width:690, height:70,  fontSize:20, color:"black", margin:30, backgroundColor:"white"}}>
      <h1>Can you redesign an existing website?</h1>
    </div>


    <div style={{border :"solid" ,borderRadius:15 ,padding:8, width:690, height:70,  fontSize:20, color:"black", margin:30, backgroundColor:"white"}}>
      <h1>"How much does a website project cost?</h1>
    </div>

    
    <div style={{border :"solid" ,borderRadius:15 ,padding:8, width:690, height:70,  fontSize:20, color:"black", margin:30, backgroundColor:"white"}}>
      <h1>Do you require an advance payment?</h1>
     
    </div>



   
   </div>
    </div>
  );
}

export default App;
