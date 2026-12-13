import React from "react";
// hydrate for SSR, create for CSR
// implement SSR specifically for the blog posts
import { hydrateRoot, createRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import './stylesheets/core.css'
import './stylesheets/layout.css'
import './stylesheets/components.css'
import { initializeApp } from 'firebase/app';
import fs from 'node:fs';
import path from 'node:path';

// TODO: Replace the following with your app's Firebase project configuration
const firebaseConfig = {
  //...
};

const app = initializeApp(firebaseConfig);

export function Content() {

    if (import.meta.env.SSR) {


    const size = "w-[450px] h-[275px]";
    const subtitle = "This is a subtitile";
    const title = "This is a title";

    const card_layout = {
        body: "flex flex-col justify-between",
        header: "flex flex-row flex-wrap justify-start",
        footer: "flex flex-col justify-end",
    };

    const stuff = Array.from({length: 3}, (ele, idx) => {
        return (
            <>
                <span className={`${card_layout["body"]} ${size} bg-white rounded-lg shadow-lg"`}>
                        <div className={`${card_layout["header"]}`}>
                            <div className="items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black uppercase text-white shadow-[0_2px_0_rgba(0,0,0,0.3)] bg-gray-400 dark:bg-gray-700">this is a subtitle</div>
                            <div className="shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black uppercase text-white shadow-[0_2px_0_rgba(0,0,0,0.3)] bg-gray-400 dark:bg-gray-700">this is a subtitle</div>
                            <div className="shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black uppercase text-white shadow-[0_2px_0_rgba(0,0,0,0.3)] bg-gray-400 dark:bg-gray-700">this is a subtitle</div>
                            <div className="shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black uppercase text-white shadow-[0_2px_0_rgba(0,0,0,0.3)] bg-gray-400 dark:bg-gray-700">this is a subtitle</div>
                            <div className="shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-black uppercase text-white shadow-[0_2px_0_rgba(0,0,0,0.3)] bg-gray-400 dark:bg-gray-700">this is a subtitle</div>
                        </div>

                        <div className={`${card_layout["footer"]}`}>
                            <h2>{subtitle}</h2>
                            <h1>{title}</h1>
                        </div>
                </span>
            </>
        );
    });


    return (
        <>
            {stuff}
        </>
    );


    }
}

export function Home() {
    return (
        <div>
        </div>
    );
}

function ProductCard(
    {
        name, 
        description, 
        thumbnail, 
        date, 
        last_updated,
        price
    } : 
    {name : string; description: string; thumbnail: URL, date: Date, last_updated: Date, price: number})
{

}

//const domNode = document.getElementById('header');
const domNode = document.getElementById('root/content');
if (!domNode) {
    throw new Error("Root element #root not found");
}

//document.querySelector(".slide:nth-child(2)")?.scrollIntoView();
//hydrateRoot(domNode, <TopBar />);
const root = createRoot(domNode);
root.render(<Content/>);