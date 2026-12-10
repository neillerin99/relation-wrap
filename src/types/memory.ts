export interface Photo {
    id: string;
    url: string;
    caption?: string;
}

export interface Memory {
    id: string;
    date: string; // ISO date, e.g. "2025-02-14"
    title: string;
    description: string;
    location?: string;
    photos: Photo[];
}
