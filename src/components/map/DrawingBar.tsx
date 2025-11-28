import DrawingMessage from "@/components/map/DrawingMessage.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, CircleX, Redo2, Undo2} from "lucide-react";
import type {Course} from "@/types/geometry";
import {useEffect, useRef} from "react";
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
} : DrawingMessageProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            L.DomEvent.disableClickPropagation(containerRef.current);
            L.DomEvent.disableScrollPropagation(containerRef.current);
        }
    }, []);

    return (
        <div ref={containerRef} className='w-3/4 flex gap-2 justify-between items-center absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] bg-white/90 px-4 py-2 rounded-lg shadow-md'>
            <div className='flex items-center'>
                <Button
                    disabled={undoStack.length == 0}
                    onClick={handleUndo}
                    variant="ghost"
                    size="icon"
                    className='h-8 w-8 hover:bg-gray-100 cursor-pointer'
                >
                    <Undo2 size={32} />
                </Button>
                <Button
                    disabled={redoStack.length == 0}
                    onClick={handleRedo}
                    variant="ghost"
                    size="icon"
                    className='h-8 w-8 hover:bg-gray-100 cursor-pointer'
                >
                    <Redo2 size={32}/>
                </Button>
            </div>
            <DrawingMessage warning={warning} selectedMode={selectedMode}/>
            <div className='flex gap-2 items-center'>
                <Button onClick={handleCancel} variant="ghost" className='bg-red-500 hover:bg-red-400 text-white hover:text-white cursor-pointer'>
                    <CircleX/> Annuler
                </Button>
                <Button onClick={handleValidate} variant="ghost" className='bg-green-500 hover:bg-green-400 text-white hover:text-white cursor-pointer'>
                    <Check/> Valider
                </Button>
            </div>
        </div>
    )
}