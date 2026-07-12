const Navbar=()=>{
    return(
        <div className="fixed top-0 flex row items-center justify-between w-full px-12 border-b border-purple-700 bg-purple-100 h-16 z-50">
            <div>
                <img alt='logo' src='./icons/logo.svg' className="realtive aspect-square"/>
            </div>
            <div className="text-xl text-purple-950 font-bold">
                Notes App
            </div>
            <div className="flex flex-row overflow-hidden max-with-[80px] text-ellipsis gap-2 items-center justify-end">
                <span> username</span>
                <img alt='user' src='./icons/user.svg' className="relative w-8 h-8 aspect-square"/>
            </div>
        </div>
    )
}
export default Navbar