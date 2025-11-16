import React from 'react';
import { createRoot } from 'react-dom/client';
import Map from './components/Map'

const root = createRoot(document.body);
root.render(
    <div className="flex bg-zinc-50 font-sans dark:bg-black min-h-screen">
        <div className="flex p-10 w-full">
            <div className='flex flex-col items-center gap-10 w-1/2'>
                <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
                    <h1>Nidhogger  </h1>
                </div>
            </div>
            <div className='w-1/2'>
                <Map/>
            </div>
        </div>
    </div>
);