import Dropdown from "./dropdown";

export default function NavDrawer() {
  return (
    <div className="h-screen w-full overflow-auto bg-black z-50 fixed lg:hidden pt-24">
      <ul className="flex flex-col  text-white py-5 px-8 gap-6">
        <li>
          <a href="#" className="text-md">
            Online deals
          </a>
        </li>
        <Dropdown title={"Mac"} openIcon={"/icons8-dropdown-50.png"} closeIcon={"/icons8-dropdown-50.png"}>
            <ul className="grid grid-cols-2">
                    <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                </ul> 
        </Dropdown>
        <Dropdown title={"iPhone"} openIcon={"/icons8-dropdown-50.png"} closeIcon={"/icons8-dropdown-50.png"}>
            <ul className="grid grid-cols-2">
                    <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>iPhone</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                </ul> 
        </Dropdown>
        <Dropdown title={"ipad"} openIcon={"/icons8-dropdown-50.png"} closeIcon={"/icons8-dropdown-50.png"}>
            <ul className="grid grid-cols-2">
                    <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                </ul> 
        </Dropdown>
        <Dropdown title={"Apple Watch"} openIcon={"/icons8-dropdown-50.png"} closeIcon={"/icons8-dropdown-50.png"}>
            <ul className="grid grid-cols-2">
                    <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                </ul> 
        </Dropdown>
        <Dropdown title={"Airpods"} openIcon={"/icons8-dropdown-50.png"} closeIcon={"/icons8-dropdown-50.png"}>
            <ul className="grid grid-cols-2">
                    <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                </ul> 
        </Dropdown>
        <Dropdown title={"Accessories"} openIcon={"/icons8-dropdown-50.png"} closeIcon={"/icons8-dropdown-50.png"}>
            <ul className="grid grid-cols-2">
                    <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                </ul> 
        </Dropdown>
        <Dropdown title={"Services"} openIcon={"/icons8-dropdown-50.png"} closeIcon={"/icons8-dropdown-50.png"}>
            <ul className="grid grid-cols-2">
                    <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                      <li className="flex flex-col items-center">
                        <img src="/macbook2.webp"></img>
                        <a>Macbook</a>
                    </li>
                </ul> 
        </Dropdown>
      </ul>
    </div>
  );
}
