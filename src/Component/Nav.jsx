
import { useEffect, useState } from 'react';
import img from '../Images/image.png';
import { FaSearch } from "react-icons/fa";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md"; // Added Light icon

const Nav = ({ setsearch }) => {
    const [color, setcolor] = useState("light");
    useEffect(() => {
        //useefect tell that show first component than execute code inside it
        const page = window.document.documentElement;
        //page is the root element of the document, which is typically the <html> element. By accessing page.classList, we can manipulate the classes applied to the entire document, allowing us to toggle between light and dark themes effectively.
        if (color === "light") {
            page.classList.remove("dark");
            page.style.backgroundColor = "#ffffff";
            page.style.color = "#000000";

        }
        else {
            page.classList.add("dark");
            page.style.backgroundColor = "#0f172a";
            page.style.color = "#ffffff";
        }
    }, [color]);
    function toggle() {
        setcolor((prev) => (prev === "light" ? "dark" : "light"));
    }
    return (
        <div
            className='sticky top-0 z-50 w-full transition-all duration-300
    /* The Glass Effect */
    bg-white/70 dark:bg-slate-900/70 
    backdrop-blur-md 
    /* The subtle bottom "shine" */
    border-b border-white/20 dark:border-slate-700/50 
    shadow-sm'
            style={{
                backgroundColor: color === "light" ? "#ffffff" : "#0f172a",
                color: color === "light" ? "#000000" : "#ffffff"
            }}
        >
            <header
                className='h-[5rem] flex justify-evenly items-center max-w-7xl mx-auto gap-1'
                style={{
                    backgroundColor: color === "light" ? "#ffffff" : "#0f172a",
                    color: color === "light" ? "#000000" : "#ffffff"
                }}
            >
                <div className='h-[3rem] w-[10rem] '>
                    <img src={img} alt=""
                        className='h-[100%] rounded-[50%]'
                    />
                </div>
                <div className='flex border-black w-[50%] h-[3.5rem] justify-center item-center' style={{ borderColor: color === "light" ? "#000000" : "#ffffff" }}>
                    <FaSearch className='border-2 rounded-l-md h-full w-[10%] p-4 border-r-0' style={{ borderColor: color === "light" ? "#000000" : "#374151", color: color === "light" ? "#000000" : "#ffffff" }} />
                    <input type="text" placeholder='Search country..' className='h-full outline-none border-2 w-[90%] border-l-0 rounded-r-md'
                        onChange={(e) => setsearch(e.target.value)}
                        style={{
                            backgroundColor: color === "light" ? "#ffffff" : "#0f172a",
                            color: color === "light" ? "#000000" : "#ffffff",
                            borderColor: color === "light" ? "#000000" : "#374151"
                        }}
                    />
                </div>
                <div className=' flex border-none w-[8rem] ml-40 justify-center items-center pb-3 m-4 rounded-sm shadow-md'>
                    <button onClick={toggle}
                        className='cursor-pointer w-fit flex gap-2 items-center border-2 border-gray-400 rounded-md p-2 hover:bg-gray-200
                          transition-colors duration-300'>
                        {color == "light" ? (
                            <>
                                <MdOutlineDarkMode className='text-2xl mt-1 ' />
                                <h3 className='text-2xl'>Dark</h3>
                            </>
                        ) : (
                            <>
                                <MdOutlineLightMode className='text-2xl text-amber-400' />
                                <span className='text-xl font-medium'>Light</span>
                            </>
                        )
                        }
                    </button>
                </div>
            </header>
        </div>
    )
}
export default Nav;