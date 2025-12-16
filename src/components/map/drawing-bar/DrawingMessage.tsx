import {CircleAlert, MapPin, SquareDashedMousePointer, Waypoints} from "lucide-react";

interface DrawingMessageProps {
    warning: string | null;
    drawingMode: string | null;
}

export default function DrawingMessage({ warning, drawingMode } : DrawingMessageProps) {
    const getModeLabel = () => {
        switch (drawingMode) {
            case 'course': return 'Parcours';
            case 'area': return 'Zone';
            case 'createPoint': return 'Création point';
            case 'editPoint': return 'Édition point';
            default: return drawingMode;
        }
    };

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
                        { drawingMode == 'course' && <Waypoints size={20} />}
                        { drawingMode == 'area' && <SquareDashedMousePointer />}
                        { (drawingMode == 'createPoint' || drawingMode == 'editPoint') && <MapPin />}
                        <p className="text-sm">Mode {getModeLabel()}</p>
                    </div>
            }
        </div>
    )
}