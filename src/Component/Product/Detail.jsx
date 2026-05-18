import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";
import { motion } from "framer-motion";


const Detail = () => {
    const { cca3 } = useParams();

    const [country, setcountry] = useState(null);
    useEffect(() => {
        const getcountry = async () => {
            try {
                const resp = await fetch(`https://restcountries.com/v3.1/alpha/${cca3}`);
                if (!resp.ok) {
                    throw new Error("Server Down!");
                }
                const data = await resp.json();
                setcountry(data[0]);
            }
            catch (error) {
                console.log(error);
            }
        }
        getcountry();
    }, [cca3])
    return (
        <div className="w-full h-screen flex justify-center items-center text-3xl">
            {country ? (
                <motion.div
                initial={{opacity:0, y:20}}
                animate={{opacity:1, y:0}} 
                transition={{duration:0.5}}
                >
                    <div>
                        <button
                            onClick={() => window.history.back()}
                            className="border-2 w-32 ml-11 mb-6 rounded-lg cursor-pointer mt-0 hover:bg-slate-300 text-2xl ">
                            <IoMdArrowRoundBack className="inline text-4xl" />
                            Back</button>
                    </div>
                    <div className="flex gap-5">
                        <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                         className="flex gap-5 w-[60%] ml-9">
                            <img src={country.flags.svg} alt="" className="h-[20rem] w-[30rem] object-cover rounded-md" />
                        </motion.div>
                        <div className="flex flex-col  gap-3 justify-start ">
                            <div>
                                <h1 className="text-4xl font-mono font-bold ">{country.name.common}</h1>
                            </div>
                            <div className="flex gap-5">
                                <div className="flex flex-col justify-start leading-8">
                                    <div>
                                        <p className="text-[1.2rem]"><span className="text-[1.3rem] font-semibold mr-0.5">Capital:</span> {country.capital?.[0]}</p>
                                        <h2 className="text-[1.2rem]"><span className="mr-0.5 text-[1.3rem] font-semibold">Population:</span>{country.population.toLocaleString()}</h2>
                                        <h2 className="text-[1.2rem]"><span className="mr-2 text-[1.3rem] font-semibold">Region:</span>{country.region}</h2>
                                        <h2 className="text-[1.2rem]"><span className="mr-2 text-[1.3rem] font-semibold">SubRegion:</span>{country.subregion}</h2>
                                        <h2 className="text-[1.2rem] mt-10"><span className="mr-2 text-[1.3rem] font-semibold">Borders:</span>{country.borders ? country.borders.join(", ") : "None"}</h2>
                                    </div>
                                </div>
                                <div className="flex flex-col justify-start leading-8">

                                    <h2 className="text-[1.2rem]"><span className="text-[1.3rem] font-semibold mr-1">Languages:</span>{Object.values(country.languages).join(", ")}</h2>
                                    <h2 className="text-[1.2rem]"><span className="text-[1.3rem] font-semibold mr-1">Currencies:</span>{Object.values(country.currencies).map(curr => curr.name).join(", ")}</h2>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    )
}
export default Detail;