import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import DotGrid from './hot/DotGrid';
import Register from './components/Register';

function Login() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <DotGrid
          dotSize={10}
          gap={15}
          baseColor="#5227FF"
          activeColor="#5227FF"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />
      </div>

      <div className="absolute top-[150px] left-[650px] w-[500px] h-[550px] bg-blue-100/50 rounded-4xl backdrop-blur-xs p-8">
        <h1 className="text-teal-500 font-bold  mt-[40px] text-5xl text-center">Login</h1>

        <div className="flex flex-col space-y-4 mt-8">
          <input type="text" placeholder="Username" className="w-full py-3 border-none rounded-md mb-[40px] font-bold text-gray-500" />
          <input type="password" placeholder="Password" className="w-full py-3 border-none rounded-md font-bold text-gray-500" />
        </div>

        <div className='flex mt-[30px]'>
          <div className='flex gap-[10px]'>
            <input type="checkbox" className='mt-[3px] w-[17px] h-[17px]' />
            <p className='text-gray-900'>Remember me</p>
          </div>
          <div className='ml-[183px]'>
            <a href="#" className='text-gray-900'>Forget password</a>
          </div>
        </div>

        <div>
          <button
            onClick={() => alert("Siz muvaffaqiyatli login qildiz")}
            className="w-full border h-[60px] rounded-2xl mt-[30px] font-bold text-[20px] hover:border-none hover:bg-gray-800 hover:text-white ease-in-out duration-700">
            Login
          </button>
        </div>

        <div className="mt-[35px] ml-[25%]">
          <Link to="/register" className="text-blue-600 underline">
            Don't have an account? Register
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
