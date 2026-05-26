import { appleImg, bagImg, searchImg } from '../utils';
import { navLists } from '../constants';

const Navbar = () => {
  return (
    <header className="w-full pt-5 pb-5 px-5 sm:px-10 flex justify-center items-center">
    <nav className="flex w-full max-w-[1120px] mx-auto items-center justify-between">

        <img src={appleImg} alt="Apple" width={14} height={18} />

        <div className="flex flex-1 items-center justify-center gap-8 max-sm:hidden">
        {navLists.map((nav) => (
            <div
            key={nav}
            className="text-sm cursor-pointer text-gray hover:text-white transition-all"
            >
            {nav}
            </div>
        ))}
        </div>

        <div className="flex items-center gap-7 max-sm:justify-end max-sm:flex-1">
        <img src={searchImg} alt="search" width={18} height={18} />
        <img src={bagImg} alt="bag" width={18} height={18} />
        </div>

    </nav>
    </header>
  );
};

export default Navbar;