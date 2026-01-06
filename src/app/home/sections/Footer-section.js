export default function Footer (){
  return (
    <section className="text-white bg-black w-full flex flex-col">
      <hr className="w-[90vw] mt-20 self-center "></hr>
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-5 mt-16">
        <div >
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#">Trade-In</a>
            </li>
            <li>
              <a href="#">Repairs</a>
            </li>
            <li>
              <a href="#">iCare</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Device Financing</a>
            </li>
            <li>
              <a href="#">Technical Support</a>
            </li>
            <li>
              <a href="#">Store Locator</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Products</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#">Shop Mac</a>
            </li>
            <li>
              <a href="#">Shop iPhone</a>
            </li>
            <li>
              <a href="#">Shop iPad</a>
            </li>
            <li>
              <a href="#">Shop Watch</a>
            </li>
            <li>
              <a href="#">Shop Accessories</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Policies</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <a href="#">Terms of Service</a>
            </li>
            <li>
              <a href="#">Refund Policy</a>
            </li>
            <li>
              <a href="#">Shipping Policy</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>

        <div className="">
          <h3 className="font-semibold mb-4">Subscribe</h3>
          <p className="text-gray-300 mb-3 text-sm">
            Sign up to get the latest on sales, new releases and more...
          </p>
          <div className="flex gap-2 flex-wrap lg:w-max">
            <input
              className=" p-2 rounded-lg bg-gray-400 placeholder:text-black"
              placeholder="Email"
              type="text"
            ></input>
            <button className="bg-gray-400 text-black  py-2 px-10 rounded-lg text-xl ">
              Sign up
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-5 text-center text-gray-400 text-sm">
        <p>
          We use cookies on our website to give you the best shopping
          experience. By using this site, you agree to its use of cookies.
        </p>
      </div>
    </section>
  );
}