import {Card, CardContent, CardTitle} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import type {InterestPoint} from "@/api/openapi-generator";
import {ScrollArea} from "@/components/ui/scroll-area.tsx";

interface PointListProps {
    pointList: InterestPoint[];
    selectedPoint: InterestPoint | null;
    setSelectedPoint: (point: InterestPoint) => void;
}

export default function PointList({ pointList, selectedPoint, setSelectedPoint } : PointListProps) {

    return (
        <Card className='h-full flex flex-col gap-2 py-4 shadow-xl border-0'>
            <CardTitle className='bg-black text-white px-6 py-2 rounded-t-lg font-semibold text-lg text-center'>Liste des points d'intérêts</CardTitle>
            <CardContent className='p-4 flex flex-col gap-1 flex-1 min-h-0'>
                <ScrollArea className='h-full'>
                    <div className='flex flex-col gap-1 pr-4'>
                        {
                            pointList.map((point, index) => (
                                <Button key={index} onClick={() => { setSelectedPoint(point) }}
                                        className={`${
                                            point.latitude === selectedPoint?.latitude && point.longitude === selectedPoint?.longitude
                                                ? 'bg-red-600 hover:bg-red-600 text-white'
                                                : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-300'
                                        } p-3 w-full cursor-pointer transition-all font-medium`}
                                >
                                    {point.title}
                                </Button>
                            ))
                        }
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}