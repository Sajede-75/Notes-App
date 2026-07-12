import { useLocation } from "react-router-dom";

export const ToolsSidebar=()=>{
    
    const { pathname } = useLocation();

    if(pathname !== '/'){
        return null
    }
    return(
        <div className="relative w-full p-2 rounded flex flex-col gap-y-4 border border-purple-700 h-[calc(40vh-80px)]">
            <div id='palet' className="w-full grid grid-cols-5 md:grid-cols-8 relative gap-2">
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
                <div className="relative flex w-8 h-8 bg-red-800"></div>
            </div>

        </div>
    )
}