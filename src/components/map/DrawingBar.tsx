import DrawingMessage from "@/components/map/DrawingMessage.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, CircleX, Redo2, Trash2, Undo2} from "lucide-react";
import type {Course} from "@/types/geometry";
import {useEffect, useRef, useState} from "react";
import L from "leaflet";

interface DrawingMessageProps {
    warning: string | null;
    selectedMode: string | null;
    undoStack: Course[];
    redoStack: Course[];
    handleUndo: () => void;
    handleRedo: () => void;
    handleCancel: () => void;
    handleValidate: () => void;
    deleteGeometry: () => void;
}

export default function DrawingBar({
    warning,
    selectedMode,
    undoStack,
    redoStack,
    handleUndo,
    handleRedo,
    handleValidate,
    handleCancel,
    deleteGeometry
} : DrawingMessageProps) {
    const [isDeleting, setIsDeleting] = useState<boolean>(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            L.DomEvent.disableClickPropagation(containerRef.current);
            L.DomEvent.disableScrollPropagation(containerRef.current);
        }
    }, []);

    const handleDelete = () => {
        setIsDeleting(false);
        deleteGeometry();
    }

    return (
        <div ref={containerRef} className='w-3/4 flex gap-2 justify-between items-center absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-white/90 px-4 py-2 rounded-lg shadow-md'>
            <div className='flex items-center'>
                <Button disabled={undoStack.length == 0} onClick={handleUndo} variant="ghost" size="icon" className='h-8 w-8 hover:bg-gray-100 cursor-pointer'>
                    <Undo2 size={32} />
                </Button>
                <Button disabled={redoStack.length == 0} onClick={handleRedo} variant="ghost" size="icon" className='h-8 w-8 hover:bg-gray-100 cursor-pointer'>
                    <Redo2 size={32}/>
                </Button>
                <div className='flex items-center w-20'>

                    { !(selectedMode == 'point') ? isDeleting ?
                        <>
                            <Button onClick={() => setIsDeleting(false)} variant="ghost" size="icon" className='h-8 w-8 hover:bg-gray-100 cursor-pointer'>
                                <CircleX size={32}/>
                            </Button>
                            <Button onClick={handleDelete} variant="ghost" size="icon" className='h-8 w-8 hover:bg-gray-100 cursor-pointer'>
                                <Check size={32}/>
                            </Button>
                        </> :
                        <>
                            <Button onClick={() => setIsDeleting(true)} variant="ghost" size="icon" className='h-8 w-8 hover:bg-gray-100 cursor-pointer'>
                                <Trash2 size={32}/>
                            </Button>
                        </> : null
                    }
                </div>
            </div>
            <DrawingMessage warning={warning} selectedMode={selectedMode}/>
            <div className='flex gap-2 items-center'>
                <Button onClick={handleCancel} className="bg-white border-red-300 text-red-500 hover:bg-red-50 hover:text-red-600 hover:border-red-400 font-medium cursor-pointer h-9 px-3 shadow-sm" >
                    <CircleX strokeWidth={2.5} /> Annuler
                </Button>
                <Button onClick={handleValidate} className=' bg-green-500 hover:bg-green-600 text-white border-2 border-green-500 hover:border-green-600 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md'>
                    <Check strokeWidth={2.5} /> Valider
                </Button>
            </div>
        </div>
    )
}