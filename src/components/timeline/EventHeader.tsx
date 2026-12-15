import { MapPin } from "lucide-react";
import { format, parseISO } from "date-fns";

interface EventHeaderProps {
    date: string;
    title: string;
    location?: string;
}

export function EventHeader({ date, title, location }: EventHeaderProps) {
    return (
        <header>
            <time dateTime={date} className="text-xs font-medium uppercase tracking-[0.25em] text-rose-deep">
                {format(parseISO(date), "d MMMM yyyy")}
            </time>
            <h3 className="mt-2 text-3xl leading-tight text-charcoal sm:text-4xl">{title}</h3>
            {location && (
                <p className="mt-3 flex items-center gap-1.5 font-serif text-base italic text-brown-deep">
                    <MapPin className="size-4 shrink-0" aria-hidden="true" />
                    {location}
                </p>
            )}
        </header>
    );
}
