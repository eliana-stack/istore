"use client";
export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex  py-5">
      <div className="w-2/3 p-10 space-y-6 lg:pl-80 flex flex-col">
        <h1 className="flex text-center  text-5xl font-semibold gap-2 ">
          istore
        </h1>
        <div className="border-t-1 border-white/30 w"></div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Contact</h2>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 bg-gray-800 border border-gray-700 rounded mb-2"
          />
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="accent-blue-600" />
            <span>Email me with news and offers</span>
          </label>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Delivery</h2>
          <div className="grid grid-cols-2 gap-4 mb-2">
            <div className="w-180 space-y-2">
              <input
                type="text"
                placeholder="Country/Region"
                className="p-3 w-full bg-gray-800 border border-gray-700 rounded"
              />
              <div className="grid grid-cols-2 gap-4">
                {" "}
                <input
                  type="text"
                  placeholder="First name"
                  className="p-3 bg-gray-800 border border-gray-700 rounded"
                />
                <input
                  type="text"
                  placeholder="Last name"
                  className="p-3 bg-gray-800 border border-gray-700 rounded"
                />
              </div>
            </div>
          </div>
          <input
            type="text"
            placeholder="Company (optional)"
            className="w-full p-3 bg-gray-800 border border-gray-700 rounded mb-2"
          />
          <input
            type="text"
            placeholder="Address"
            className="w-full p-3 bg-gray-800 border border-gray-700 rounded mb-2"
          />
          <input
            type="text"
            placeholder="Apartment, suites, etc. (optional)"
            className=" w-full p-3  bg-gray-800 border border-gray-700 rounded mb-2"
          />
          <div className="grid grid-cols-3 gap-4 mb-2">
            <input
              type="text"
              placeholder="City"
              className="p-3  bg-gray-800 border border-gray-700 rounded"
            />
            <input
              type="text"
              placeholder="State"
              className="p-3 bg-gray-800 border border-gray-700 rounded"
            />
            <input
              type="text"
              placeholder="Postal code (optional)"
              className=" w-full p-3 bg-gray-800 border border-gray-700 rounded"
            />
          </div>
          <input
            type="text"
            placeholder="Phone"
            className="w-full p-3 bg-gray-800 border border-gray-700 rounded mb-2"
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Shipping method</h2>
          <div className="p-3 bg-gray-800 border border-gray-700 rounded flex justify-between">
            <span>Free Shipping</span>
            <span>FREE</span>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Payment</h2>
          <p className="text-sm mb-3">
            All transactions are secure and encrypted.
          </p>
          <div className="p-3 bg-gray-800 border border-gray-700 rounded mb-3">
            <p className="mb-2">Paystack</p>
            <img src="" className="h-20" />
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-2">Billing address</h2>
          <label className="block mb-2">
            <input type="radio" name="billing" defaultChecked /> Same as
            shipping address
          </label>
          <label>
            <input type="radio" name="billing" /> Use a different billing
            address
          </label>
        </div>

        <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded mt-6 cursor-pointer">
          Pay Now
        </button>
      </div>

      <div className="w-1/2 bg-gray-800 p-10 lg:pr-60">
        <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
        <div className="flex items-center mb-4">
          <img src="/black.webp" className="h-16 w-16 rounded mr-4" />
          <div>
            <p>iPhone 16e 128GB - Black</p>
            <p className="text-sm text-gray-400">₦1,069,000.00</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-4">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>₦1,069,000.00</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Shipping</span>
            <span>FREE</span>
          </div>
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>₦1,069,000.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}
