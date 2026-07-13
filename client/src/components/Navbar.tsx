
interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar=({ onMenuClick }: NavbarProps)=>{
    return(
        <div className="fixed top-0 flex row items-center justify-between w-full px-4 lg:px-12 border-b border-purple-700 bg-purple-100 h-16 z-50">
            <div className="hidden lg:flex">
                <img alt='logo' src='./icons/logo.svg' className="realtive aspect-square"/>
            </div>
            <div className="flex lg:hidden" onClick={onMenuClick}>
                <img alt='logo' src='./icons/menu.svg' className="realtive aspect-square"/>
            </div>
            <div className="text-xs lg:text-xl text-purple-950 font-bold flex flex-col justify-center items-center">
                <img alt='logo' src='./icons/logo.svg' className="flex lg:hidden realtive aspect-square w-8 h-8"/>
                Notes App
            </div>
            <div className="flex flex-row overflow-hidden max-with-[80px] text-ellipsis gap-2 items-center justify-end">
                <span className="hidden lg:flex text-sm"> username</span>
                <img alt='user' src='./icons/user.svg' className="relative w-8 h-8 aspect-square"/>
            </div>
        </div>
    )
}
export default Navbar