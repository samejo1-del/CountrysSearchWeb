import { useState } from "react";
import ProdTemp from "./Product/ProdTemp";
import SideBar from "./SideBarMain";

function Product({search}){
    const[region,setregion]=useState("");
    const[pop,setpop]=useState({min: 0,max:Infinity});
    return(
        <div className="flex">
        <SideBar setregion={setregion} setpop={setpop}/>
        <ProdTemp search={search} region={region} pop={pop}/>
        </div>
    )
}
export default Product;