// import { Span } from "next/dist/trace";

export default function Explore() {
  return (
    <section className="bg-white text-black w-full h-auto px-28 ">
      <div className="flex flex-col items-center ">
        <div className="w-full flex justify-center">
          <div className="flex flex-col items-start">
            <h1 className="text-xl">
              Explore <span className="font-bold text-2xl">Affordability</span>
            </h1>
            <div className="grid grid-cols-2 gap-4 w-full">
              <img src="home.webp" className="mt-4  lg:w-[50vw] h-auto"></img>
              <img src="klump.webp" className="mt-4 lg:w-[50vw] h-auto"></img>
            </div>
            <p className="text-lg pt-12">
              shop the latest{" "}
              <span className="font-bold text-xl">iphone 16</span>
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 items-center gap-4 w-full pt-10">
              <img src="iphone blue.webp" className="mt-4 w-100 h-auto"></img>
              <img src="iphone pink.webp" className="mt-4 w-100 h-auto"></img>
              <img src="promax.webp" className="mt-4 w-100 h-auto"></img>
              <img src="black.webp" className="mt-4 w-100 h-auto"></img>
            </div>
            <p className="text-xl p-10">
              shop{" "}
              <span className="font-bold text-2xl">our Apple watch range</span>
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pt-3 w-full justify-center justify-items-center">
              <img src="watch.webp" className="mt-4 w-100 h-auto"></img>
              <img src="ultrawatcch.webp" className="mt-4 w-100 h-auto"></img>
              <img src="img.webp" className="mt-4 w-100 h-auto md:col-span-2 col-span-1 justify-self-center lg:justify-self-auto lg:col-auto"></img>
            </div>
            <p className="text-xl p-10">so much more <span className="font-bold text-2xl">at iStore</span></p>
            <div className="grid lg:grid-cols-3 gap-4 pt-3 w-full">
              <img src="istore.webp" className="mt-4 w-150 h-auto"></img>
              <img src="technical.webp" className="mt-4 w-150 h-auto"></img>
              <img src="store.webp" className="mt-4 w-150 h-auto"></img>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}