import {Card, CardContent, CardTitle} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import type {InterestPoint} from "@/api";
import {ScrollArea} from "@/components/ui/scroll-area.tsx";
import { useState } from "react";
import {Collapsible} from "@/components/ui/collapsible.tsx";
import {CollapsibleContent, CollapsibleTrigger} from "@radix-ui/react-collapsible";
import {ChevronDown, ChevronUp, Pencil, Trash2} from "lucide-react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {api} from "@/lib/api.ts";

interface PointListProps {
    pointList: InterestPoint[];
    selectedPoint: InterestPoint | null;
    setSelectedPoint: (point: InterestPoint | null) => void;
    setEditedPoint: (point: InterestPoint | null) => void;
    setDrawingMode: (mode: string) => void;
    projectId: string
}

export default function PointList({ pointList, selectedPoint, setSelectedPoint, setEditedPoint, setDrawingMode, projectId } : PointListProps) {
    const queryClient = useQueryClient();
    const [openId, setOpenId] = useState<string | null>(null);

    const deleteSelectedPointMutation = useMutation({
        mutationFn: () => {
            return api.interestPoint.interestPointControllerRemoveV1(projectId, selectedPoint!.id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects']});
            setSelectedPoint(null);
        }
    })

    const handleSelectButton = (point: InterestPoint) => {
        setSelectedPoint(point);
        setOpenId(null);
    }

    const handleEdit = (point: InterestPoint) => {
        setEditedPoint(point);
        setDrawingMode('editPoint');
    }

    const handleDelete = () => {
        deleteSelectedPointMutation.mutate();
    }

    return (
        <Card className='h-full flex flex-col gap-2 py-4 shadow-xl border-0'>
            <CardTitle className='bg-black text-white px-6 py-2 rounded-t-lg font-semibold text-lg text-center'>Liste des points d'intérêts</CardTitle>
            <CardContent className='p-4 flex flex-col gap-1 flex-1 min-h-0'>
                <ScrollArea className='h-full'>
                    <div className='flex flex-col gap-1 pr-4'>
                        {
                            pointList.map((point) => {
                                const isSelected = point.latitude === selectedPoint?.latitude && point.longitude === selectedPoint?.longitude;
                                const isOpen = openId === point.id;
                                return (
                                    <Collapsible key={point.id} open={isOpen} onOpenChange={(open) => setOpenId(open ? point.id : null)} className={`${isSelected ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-white text-gray-700 hover:bg-blue-50'} border border-gray-300 rounded-lg overflow-hidden`}>
                                        <div className='flex items-center'>
                                            <Button onClick={() => handleSelectButton(point) } className={`${isSelected ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-white text-gray-700 hover:bg-blue-50'} flex-1 p-3 rounded-none border-0 transition-all font-medium text-left justify-start cursor-pointer`}>
                                                {point.title}
                                            </Button>
                                            {isSelected && (
                                                <CollapsibleTrigger className='bg-blue-600' asChild>
                                                    <Button variant="ghost" className="h-full px-4 rounded-none cursor-pointer  hover:bg-blue-700">
                                                        {isOpen ? <ChevronUp size={20} color='white' /> : <ChevronDown size={20} color='white' />}
                                                    </Button>
                                                </CollapsibleTrigger>
                                            )}
                                        </div>
                                        {isSelected && (
                                            <CollapsibleContent className="data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                                                <div className='p-4 bg-gray-50 border-t border-gray-200 flex flex-col gap-3'>
                                                    <div>
                                                        <p className='text-xs text-gray-500 font-semibold uppercase'>Titre</p>
                                                        <p className='text-sm text-gray-800'>{point.title}</p>
                                                    </div>
                                                    <div>
                                                        <p className='text-xs text-gray-500 font-semibold uppercase'>Type</p>
                                                        <p className='text-sm text-gray-800'>{point.blockType}</p>
                                                    </div>
                                                    {point.comment && (
                                                        <div>
                                                            <p className='text-xs text-gray-500 font-semibold uppercase'>Commentaire</p>
                                                            <p className='text-sm text-gray-800'>{point.comment}</p>
                                                        </div>
                                                    )}
                                                    <div>
                                                        <p className='text-xs text-gray-500 font-semibold uppercase'>Créé le</p>
                                                        <p className='text-sm text-gray-800'>{new Date(point.createdAt).toLocaleDateString('fr-FR')}</p>
                                                    </div>
                                                    <div className='flex justify-center items-center gap-2'>
                                                        <Button className='cursor-pointer w-1/2' onClick={() => { handleDelete(); }}> <Trash2/> Remove </Button>
                                                        <Button className='cursor-pointer w-1/2' onClick={() => { handleEdit(point); }}> <Pencil/> Edit </Button>
                                                    </div>
                                                </div>
                                            </CollapsibleContent>
                                        )}
                                    </Collapsible>
                                )
                            })
                        }
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}