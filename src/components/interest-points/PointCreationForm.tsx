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
}

export default function PointCreationForm({ latitude, longitude, setNewPointPosition } : PointCreationFormProps) {
    const queryClient = useQueryClient();
    const [blockType, setBlockType] = useState<string>('');
    const formRef = useRef<HTMLFormElement>(null);

    const createPointMutation = useMutation({
        mutationFn: (pointDto: CreateInterestPointDto) => {
            console.log(pointDto);
            return api.interestPoint.interestPointControllerCreateV1('a1pmpw5yqxppvn5xoab6riu4', pointDto);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['projects']});

            formRef.current?.reset();
            setBlockType('');
            setNewPointPosition(null);
        }
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        createPointMutation.mutate({
            title: formData.get('title') as string,
            blockType: blockType,
            comment: formData.get('comment') as string,
            latitude: latitude,
            longitude: longitude
        });
    }

    return (
        <Card className='flex flex-col gap-2 py-4 shadow-xl border-0'>
            <CardTitle className='bg-black text-white px-6 py-2 rounded-t-lg font-semibold text-lg text-center'>Création d'un point d'intérêt</CardTitle>
            <CardContent className='px-4 py-1'>
                <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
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
                        <Label className='text-sm font-semibold text-gray-700'>Commentaire</Label>
                        <Input name='comment' id="comment" type="text" required className='border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all'/>
                    </div>
                    <Button type='submit' className='cursor-pointer'>Créer le point</Button>
                </form>
            </CardContent>
        </Card>
    )
}