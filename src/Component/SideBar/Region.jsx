

function Category({ setregion }) {
    return (
        <div>
            <div className="ml-3 flex flex-col gap-1 mt-4 font-serif">
                <h1 className="text-2xl font-bold drop-shadow-2xl font-mono">Region</h1>
                <div>
                    <input type="radio" name="country" id="asia" value="Asia"
                        onChange={(e) => setregion(e.target.value)}
                        className=" cursor-pointer appearance-none w-4 h-4 border-1 border-slate-300 checked:bg-blue-500 rounded-[50%]" />
                    <label htmlFor="asia" className="cursor-pointer">Asia</label>
                </div>
                <div>
                    <input type="radio" id="europe" value="Europe" name="country"
                        onChange={(e) => setregion(e.target.value)}
                        className="cursor-pointer appearance-none w-4 h-4 border-1 border-slate-300 checked:bg-blue-500 rounded-[50%]" />
                    <label htmlFor="europe" className="cursor-pointer">Europe</label>
                </div>
                <div>
                    <input type="radio" id="america" value="America" name="country"
                        onChange={(e) => setregion(e.target.value)}
                        className="cursor-pointer appearance-none w-4 h-4 border-1 border-slate-300 checked:bg-blue-500 rounded-[50%]" />
                    <label htmlFor="america" className="cursor-pointer">America</label>
                </div>
                <div>
                    <input type="radio" id="africa" value="Africa" name="country"
                        onChange={(e) => setregion(e.target.value)}
                        className="cursor-pointer appearance-none w-4 h-4 border-1 border-slate-300 checked:bg-blue-500 rounded-[50%]" />
                    <label htmlFor="africa" className="cursor-pointer">Africa</label>

                </div>
                <div>
                    <input type="radio" id="oceania" value="Oceania" name="country"
                        className="cursor-pointer appearance-none w-4 h-4 border-1 border-slate-300 checked:bg-blue-500 rounded-[50%]"
                        onChange={(e) => setregion(e.target.value)}
                    />
                    <label htmlFor="oceania" className="cursor-pointer">Oceania</label>
                </div>

            </div>
        </div>
    )
}
export default Category;