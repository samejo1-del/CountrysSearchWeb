import { useEffect, useState } from "react";
import ProdCart from "./ProdCard";
import { GrDocumentMissing } from "react-icons/gr";
import Detail from "./Detail";
import { useNavigate } from "react-router-dom";


function ProdTemp({ search, region, pop, onClick }) {
    const navigate = useNavigate();
    const [countries, setcountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const getCountries = async () => {
            try {
                setLoading(true);
                const response = await fetch('https://restcountries.com/v3.1/all?fields=cca3,name,flags,population,region,capital');
                if (!response.ok) {
                    throw new Error('Server Down!');
                }
                const data = await response.json();
                setcountries(data);
            }
            catch (error) {
                console.log(error);
                setError(error.message);
            }
            finally {
                setLoading(false);
            }
        }
        getCountries();
    }, []);
    const FilteredProd = countries.filter((country) => {
        const SrchBar = country.name.common.toLowerCase().includes(search.toLowerCase());
        const RegionMatch = country.region.toLowerCase().includes(region.toLowerCase());
        const popmatch = pop
            ? (country.population >= Number(pop.min) && country.population <= Number(pop.max))
            : true;
        return SrchBar && RegionMatch && popmatch;
    }
)
    return (
        <div>
            {loading ? (
                <div className="flex justify-center items-center w-screen h-96">
                    <p className="text-2xl text-gray-500">Loading countries...</p>
                </div>
            ) : error ? (
                <div className="flex justify-center items-center h-96">
                    <p className="text-2xl text-red-500">Error: {error}</p>
                </div>
            ) : (
                <div className="grid grid-cols-3 gap-3 dark:bg-amber-500">
                    {countries && FilteredProd.map((item) => (
                        <div key={item.cca3}>
                            <ProdCart
                                img={item.flags.svg}
                                name={item.name.common}
                                population={item.population.toLocaleString()}
                                capital={item.capital?.[0] || 'N/A'}
                                Region={item.region}
                                onClick={()=>navigate(`/country/${item.cca3}`)}
                            />
                        </div>
                    ))}
                </div>
            )}
            {FilteredProd.length === 0 && countries.length > 0 && (
                <div className="flex text-3xl w-[60rem] h-[30rem] justify-center items-center gap-2 text-center text-gray-600 mx-auto">
                    <p className=" ">Not Found</p>
                    <GrDocumentMissing className="mt-1" />
                </div>
            )}
        </div>
    )
}

export default ProdTemp;