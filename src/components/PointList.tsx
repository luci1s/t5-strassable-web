import {Card, CardContent, CardTitle} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import type {InterestPoint} from "@/api/openapi-generator";

interface PointListProps {
    pointList: InterestPoint[];
    selectedPoint: InterestPoint | null;
    setSelectedPoint: (point: InterestPoint) => void;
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