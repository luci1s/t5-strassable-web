import React from 'react';
import { createRoot } from 'react-dom/client';
import Map from './components/Map'
import MainPage from "./components/MainPage";

const root = createRoot(document.body);
root.render(
    <MainPage/>
);