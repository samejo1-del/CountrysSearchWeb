import { useState } from 'react';
import './App.css';
import Nav from './Component/Nav';
import Product from './Component/ProductPg';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Detail from './Component/Product/Detail';


function App() {
const[search,setsearch]=useState("");
  return (
    <BrowserRouter>
    <div className='grid grid-cols-1'>
  <Nav setsearch={setsearch}/>
    <Routes>
   <Route path='/' element={<Product search={search}/>}/>
    <Route path='/country/:cca3' element={<Detail/>}/>
    </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App;
