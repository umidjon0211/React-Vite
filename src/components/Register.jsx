import React from 'react';
import DotGrid from '../hot/DotGrid';
import { Link } from 'react-router-dom';

function Register() {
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

      <div className="absolute top-[150px] left-[650px] w-[500px] h-[600px] bg-blue-100/50 rounded-4xl backdrop-blur-xs p-8">
        <h1 className="text-teal-500 font-bold mt-[40px] text-5xl text-center">Register</h1>

        <div className="flex flex-col space-y-4 mt-8">
          <input type="text" placeholder="Username" className="w-full py-3 border-none rounded-md mb-[20px] font-bold text-gray-500" />
          <input type="email" placeholder="Email" className="w-full py-3 border-none rounded-md mb-[20px] font-bold text-gray-500" />
          <input type="password" placeholder="Password" className="w-full py-3 border-none rounded-md mb-[20px] font-bold text-gray-500" />
          <input type="password" placeholder="Confirm Password" className="w-full py-3 border-none rounded-md font-bold text-gray-500" />
        </div>

        <div>
          <button
            onClick={() => alert("Siz muvaffaqiyatli ro'yxatdan o'tdingiz")}
            className="w-full border h-[60px] rounded-2xl mt-[30px] font-bold text-[20px] hover:border-none hover:bg-gray-800 hover:text-white ease-in-out duration-700">
            Register
          </button>
        </div>

        <div className="mt-[35px] ml-[25%]">
          <Link to="/" className="text-blue-600 underline">
            Already have an account? Login
          </Link>
        </div>

        
      </div>
    </div>
  );
}

export default Register;
