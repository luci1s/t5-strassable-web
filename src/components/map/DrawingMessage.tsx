import {CircleAlert, Pencil} from "lucide-react";

interface DrawingMessageProps {
    warning: string | null;
    selectedMode: string;
}

export default function DrawingMessage({ warning, selectedMode } : DrawingMessageProps) {
    return (
        <div className="flex flex-col items-center absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-white/90 px-4 py-2 rounded-lg shadow-md">
            {
                warning ?
                    <div className='flex gap-2 items-center text-yellow-500'>
                        <CircleAlert/>
                        <p className="text-sm ">{warning}</p>
                    </div>
                    :
                    <div className='flex gap-2 items-center '>
                        <Pencil/>
                        <p className="text-sm">Mode {selectedMode}</p>
                    </div>
            }
        </div>
    )
}