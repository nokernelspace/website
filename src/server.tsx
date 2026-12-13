import fs from 'node:fs';
import products_data from '../schema/projects.json' with { type: 'json' };
import tags_data from '../schema/tags.json' with { type: 'json' };

export interface Product {
    name: string;
    description: string;
    tags: Tag[];
};

export enum Tag {
    Free = "Free",
    PriceLow = "$",
    PriceMedium = "$$",
    PriceHigh = "$$$",
    WebService = "Web Service",
    Desktop = "Desktop Application",
    Mobile = "Mobile Application",
    Game = "Game",
    OSS = "Open Source Software",
    Minecraft = "Minecraft",
    Audio = "Audio",
    Cybersecurity = "Cybersecurity",
    Blog = "Blog",
    Life = "Life",
    Subscription = "Subscription",
    Perpetual = "Perpetual",
    Services = "Services"
};

const VALID_TAGS = new Set<string>(Object.values(Tag));

function parseTag(value : string) : Tag{
    if (!VALID_TAGS.has(value)) {
        throw new Error(`Invalid tag in ./schema/projects.json: ${value}`)
    }

    return value as Tag;
}

const products: Product[] = products_data.map((product) => ({
    ...product,
    tags: product.tags.map(parseTag),
}));