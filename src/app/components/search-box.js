export default function SearchBox({close}) {
  return (
    <div className="bg-black/30 fixed h-screen w-full top-0 left-0 flex items-center justify-center">
      <div className="bg-white px-6 py-4 gap-6  text-black h-[45vh] w-[50vw] shadow-2xl flex flex-col">
        <button onClick={close} className="w-min self-end text-2xl">x</button>
        <div className="space-y-6 px-15">
          <h1 className="text-center text-2xl">Search</h1>
          <div className="border border-black/20 rounded-xl p-2 flex gap-2 items-center">
            <img src="/icons8-search (1).svg" className="w-4 h-4"/>
            <input className="outline-none placeholder:text-black/30" placeholder="What are you looking for?"/>
          </div>
        </div>
      </div>
    </div>
  );
}
