import {CircleAlert, MapPin, SquareDashedMousePointer, Waypoints} from "lucide-react";

interface DrawingMessageProps {
    warning: string | null;
    selectedMode: string | null;
}

export default function DrawingMessage({ warning, selectedMode } : DrawingMessageProps) {
    return (
        <div className="flex flex-col items-center">
            {
                warning ?
                    <div className='flex gap-2 items-center text-yellow-500'>
                        <CircleAlert/>
                        <p className="text-sm ">{warning}</p>
                    </div>
                    :
                    <div className='flex gap-2 items-center'>
                        { selectedMode == 'parcours' && <Waypoints size={20} />}
                        { selectedMode == 'zone' && <SquareDashedMousePointer />}
                        { selectedMode == 'point' && <MapPin />}
                        <p className="text-sm">Mode {selectedMode}</p>
                    </div>
            }
        </div>
    )
}