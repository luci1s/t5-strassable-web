import React from 'react';
import { createRoot } from 'react-dom/client';
import Map from './components/Map'

const root = createRoot(document.body);
root.render(
    <div className="flex w-full">
        <div className="flex w-full">
            <div className='flex flex-col items-center gap-10 w-1/2'>
                <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
                    <h1 className="text-4xl font-bold">Nidhogger  </h1>
                </div>
            </div>
            <div className='w-1/2 min-h-screen p-10'>
                <Map/>
            </div>
        </div>
    </div>
);