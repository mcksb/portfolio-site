
export default function Scroller() {
    const projects = [
        'Easons',
        'Dubray',
        'Weather Dashboard',
        'Art of War'
    ];
    const half = [...projects, ...projects];
    const items = [...half, ...half];
    
    return (
        <>
            <div className="group overflow-hidden motion-reduce:overflow-x-auto">
                <div className="flex w-max animate-slide motion-reduce:animate-none group-hover:[animation-play-state:paused]">
                    {items.map((name, i) => (
                        <div key={i} className="pr-4" aria-hidden={i >= projects.length}>
                            <div className="border rounded-xl border-slate-900 dark:border-slate-600 p-2 w-[200px] h-[150px]">
                                <h2 className="text-slate-900 dark:text-slate-100">
                                    {name}
                                </h2>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}