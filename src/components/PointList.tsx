import {Card, CardContent, CardTitle} from "@/components/ui/card.tsx";
import type {Point} from "@/types/geometry.ts";
import {Button} from "@/components/ui/button.tsx";

interface PointListProps {
    pointList: Point[];
    selectedPoint: Point | null;
    setSelectedPoint: (point: Point) => void;
}

export default function PointList({ pointList, selectedPoint, setSelectedPoint } : PointListProps) {

    return (
        <Card className='p-5 items-center'>
            <CardTitle>Liste des points d'intérêts</CardTitle>
            <CardContent className='w-full flex flex-col '>
                {
                    pointList.map((point, index) => (
                        <Button key={index} onClick={() => { setSelectedPoint(point) }} className={`${point.latitude === selectedPoint?.latitude && point.longitude === selectedPoint?.longitude ? 'bg-green-900 hover:bg-green-800' : 'bg-white text-black hover:bg-gray-200'} p-2 w-full cursor-pointer`}> {point.title} </Button>
                    ))
                }
            </CardContent>
        </Card>
    )
}