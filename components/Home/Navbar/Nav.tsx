import Logo from "@/components/Helper/Logo";
import { NAVLINKS } from "@/constant/conatant";
import Link from "next/link";
import { HiBars3BottomRight } from "react-icons/hi2";
type Props = {
  openNavHandler: () => void; // Function to handle menu

};
const Nav = ({openNavHandler}:Props) => {
  return (
    <div className="h-[12vh] relative z-10 lg:mt-8">
      <div className="flex items-center justify-between h-full w-[90%] xl:w-[80%] mx-auto">
        {/* Logo Section */}
        <Logo />
        {/* Navigation Links */}
        <div className="hidden lg:flex items-center space-x-10 bg-white/60 h-[10vh] md:pl-4">
          {NAVLINKS.map((link) => (
            <Link href={link.url} key={link.id} className="text-black font-bold hover:text-[#b69974] transition-all duration-200">
              {link.lable}
            </Link>
          ))}
          {/* Create Account Button */}
            <button className="h-full bg-[#b69974] text-white p-3 font-semibold hover:bg-[#a8855f] transition-all duration-200">
                Create Account
            </button>
        </div>
        {/* Mobile Menu Icon */}
        <div onClick={openNavHandler} className="lg:hidden">
            <HiBars3BottomRight className="w-8 h-8 text-[#dfc39f]"/>
            </div>
      </div>
    </div>
  );
};

export default Nav;
