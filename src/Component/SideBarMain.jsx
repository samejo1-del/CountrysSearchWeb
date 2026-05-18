import { useState } from "react";
import Population from "./SideBar/Population";
import Category from "./SideBar/Region";
import { MdFilterAltOff } from "react-icons/md";
import { motion } from "framer-motion";

import { FaFilter } from "react-icons/fa";

function SideBar({ setregion, setpop }) {
    const [sidebar, setsidebar] = useState(false);

    return (
        <div className="flex flex-col gap-3">
            {
                sidebar == false ? (
                    <motion.button
                    whileHover={{scale:1.05}}
                    whileTap={{scale:0.95}}
                        className="sticky font-mono top-24 z-50 shadow-2xl   border-2 border-gray-400 text-2xl p-1 ml-1 hover:bg-blue-500 w-50 h-[3.5rem] rounded-2xl cursor-pointer mt-5"
                        onClick={(e) => setsidebar(true)}
                    >View Filter <FaFilter className="inline" /></motion.button>
                ) : (
                    <div className="sticky top-24 z-50 border-gray-400 text-2xl p-1 ml-1 w-50 h-[3.5rem] rounded-2xl cursor-pointer mt-5">
                        <Category setregion={setregion} />
                        <Population setpopulation={setpop} />
                        <button
                            onClick={(e) => setsidebar(false)}
                            className="border-2 text-2xl font-mono hover:bg-blue-500 mt-4 rounded-2xl w-50 h-[3.4rem] border-gray-400 shadow-2xs mx-auto cursor-pointer p-1"
                        >Hide Filter <MdFilterAltOff className="inline " />
                        </button>
                        </div>
        
                )
            }
        </div>
    )
}
export default SideBar;