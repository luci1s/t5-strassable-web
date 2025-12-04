import {Card, CardContent, CardTitle} from "@/components/ui/card.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {CreateInterestPointDto} from "@/api";
import {api} from "@/lib/api.ts";

import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {equipmentTypeLabels} from "@/data/equipment.ts";
import {useRef, useState} from "react";
import {Button} from "@/components/ui/button.tsx";
import type { LatLngTuple } from "leaflet";

interface PointCreationFormProps {
    latitude: number,
    longitude: number,
    setNewPointPosition: (position: LatLngTuple | null) => void;
    setDrawingMode: (mode: string | null) => void;
    projectId: string
}

export default function PointCreationForm({ latitude, longitude, setNewPointPosition, setDrawingMode, projectId } : PointCreationFormProps) {
    const queryClient = useQueryClient();
    const [blockType, setBlockType] = useState<string>('');
    const formRef = useRef<HTMLFormElement>(null);

    const createPointMutation = useMutation({
        mutationFn: (pointDto: CreateInterestPointDto) => {
            return api.interestPoint.interestPointControllerCreateV1(projectId, pointDto);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects']});
            formRef.current?.reset();
            setBlockType('');
            setNewPointPosition(null);
            setDrawingMode(null);
        }
    });

    const handleCancel = () => {
        setNewPointPosition(null);
        setDrawingMode(null);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        createPointMutation.mutate({
            title: formData.get('title') as string,
            blockType: blockType,
            comment: formData.get('comment') as string,
            latitude: latitude,
            longitude: longitude,
        });
    }

    return (
        <Card className='flex flex-col gap-2 py-4 shadow-xl border-0'>
            <CardTitle className='bg-black text-white px-6 py-2 rounded-t-lg font-semibold text-lg text-center'>Création d'un point d'intérêt</CardTitle>
            <CardContent className='px-4 py-1'>
                <form ref={formRef} onSubmit={handleSubmit} className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-2'>
                        <Label className='text-sm font-semibold text-gray-700'>Titre</Label>
                        <Input name='title' id="title" type="text" required className='border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'/>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <Label className='text-sm font-semibold text-gray-700'>Type d'équipement</Label>
                        <Select value={blockType} onValueChange={setBlockType}>
                            <SelectTrigger className="w-full border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all">
                                <SelectValue placeholder="Sélectionner un type"/>
                            </SelectTrigger>
                            <SelectContent className='max-h-[300px] z-[1000]'>
                                {Object.entries(equipmentTypeLabels).map(([key, label]) => (
                                    <SelectItem key={key} value={key} className='cursor-pointer hover:bg-blue-50'>{label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <Label className='text-sm font-semibold text-gray-700'>Date et heure prévues de pose</Label>
                        <div className='flex items-center justify-center gap-2'>
                            <Input name='installDate' id="installDate" type="date" className='border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all w-1/2'/>
                            <Input name='installTime' id="installTime" type="time" className='border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all w-1/2'/>
                        </div>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <Label className='text-sm font-semibold text-gray-700'>Date et heure prévues de dépose</Label>
                        <div className='flex items-center justify-center gap-2'>
                            <Input name='removalDate' id="removalDate" type="date" className='border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all w-1/2'/>
                            <Input name='removalTime' id="removalTime" type="time" className='border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all w-1/2'/>
                        </div>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <Label className='text-sm font-semibold text-gray-700'>Commentaire</Label>
                        <Input name='comment' id="comment" type="text" required className='border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'/>
                    </div>
                    <div className='flex justify-center gap-2'>
                        <Button type='button' onClick={handleCancel} className='w-1/2 cursor-pointer'>Annuler</Button>
                        <Button type='submit' className='w-1/2 cursor-pointer'>Créer le point</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}