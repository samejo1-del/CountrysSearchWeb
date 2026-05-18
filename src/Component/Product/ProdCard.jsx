
import { motion } from "framer-motion";
const ProdCart=({img,name,population,capital, Region,onClick})=>{
    return(
     <motion.div 
     initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 1 }}
  transition={{ duration: 0.5 }}
     onClick={onClick}
     className=" h-[23rem] my-8 ml-5 border-none flex rounded-2xl  flex-col cursor-pointer scale-105 hover:shadow-2xl">
<div className="">
    <img src={img} alt="" className="h-[12rem] w-full object-cover rounded-t-2xl"/>
</div>
<div className="m-8 grid grid-cols-1 gap-1">
    <h1 className="font-bold text-2xl font-brand decoration-2 decoration-amber-500">{name}</h1>
    <h2><span className="font-bold ">Population:</span>{population}</h2>
    <h2><span className="font-bold">Capital:</span>{capital}</h2>
    <h2><span className="font-bold">Region:</span>{Region}</h2>
</div>


        </motion.div>
    )
}
export default ProdCart;