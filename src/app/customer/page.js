import Navbar from "../components/navbar";
import Footer from "../home/sections/Footer-section";

export default function Login() {
  return (
    <div>
      <Navbar />
      <div className=" flex flex-col justify-center py-28 px-4 bg-gray-50 gap-6">
        <h1 className="text-3xl font-semibold">Customer Login</h1>
        <form className="flex flex-col gap-4 w-full lg:w-[50vw]">
          <label className="block font-medium text-left mb-1">
            Email address*
          </label>
          <input
            className="w-full border p-2 rounded-lg border-gray-400 placeholder:text-gray-400 focus:outline-none focus:ring-[1.5px] focus:ring-blue-600"
            placeholder="Email address"
            type="Email"
          ></input>
          <label className="block font-medium text-left mb-1">Password*</label>
          <input
            className=" w-full border p-2 rounded-lg border-gray-400 placeholder:text-gray-400 focus:outline-none focus:ring-[1.5px] focus:ring-blue-600"
            placeholder="Password"
            type="password"
          ></input>
          <div className="flex justify-between items-center">
            <button className="w-max border text-black hover:text-white hover:bg-black py-2 px-2 rounded-md text-xl font-bold hover:cursor-pointer">
              Login
            </button>
            <a>Forgot password</a>
          </div>
          <p1 className="text-lg">New Customer?<a className="text-blue-400 hover:cursor-pointer hover:underline">Sign up</a></p1>
        </form>
      </div>
      <Footer />
    </div>
  );
}
