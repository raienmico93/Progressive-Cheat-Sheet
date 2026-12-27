import { Suspense, useEffect, type CSSProperties } from "react";
import { NavLink } from "react-router-dom";
import { useMediaQuery } from 'react-responsive';
import { Documentation, type Components } from "../components/Documentation";
import profiles from "../cheatsheets/Profile";

const ChainCase = (obj: string) => obj.toLowerCase().replaceAll(" ", "-")

interface ContentProps {
    title: string, color: string, docLists: Components[], name: string
}

const Content = ({title, color, docLists, name}: ContentProps) => {
    let topic: string = `${name} ${title}`;

    useEffect(() => {document.title = topic}, [topic]);

    const portrait = useMediaQuery({query: '(max-width: 900px)'});

    const pathnames: string[] = [];

    profiles.flatMap(p => p.list).forEach(list => {
        (list.topicsList ?? []).flatMap(t => t.topics).forEach(topic => {
            pathnames.push(`${list.path}/${ChainCase(topic.topic)}`);
            (topic.subtopics ?? []).forEach(subtopic => 
                pathnames.push(`${list.path}/${ChainCase(topic.topic)}/${ChainCase(subtopic.topic)}`)
            );
        });
    });
    
    const SVG = ({d}: {d: string}) => {
        return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
        </svg>
    }

    const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

    const currentPath = document.location.pathname.replace(basename, "") || "/";

    const currentIndex = pathnames.indexOf(currentPath);

    const prevLink =
        currentIndex > 0 && pathnames[currentIndex].includes("/introduction")
            ? "/"
            : currentIndex > 0
                ? pathnames[currentIndex - 1]
                : "/";

    const nextLink =
        currentIndex >= 0 && currentIndex < pathnames.length - 1
            ? pathnames[currentIndex + 1]
            : "/";

    const PaginationButtons = ({className, style, btn}: {className?: string, style?: CSSProperties, btn?:string}) => {
        const btnStyle = `px-6 py-2.5 rounded-xl font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg active:scale-95 
                          bg-[var(--full-color)] text-[var(--text-color)] ${btn || ''}`;

        return <div className={`buttons flex justify-between ${className}`}>
            <NavLink className={btnStyle} style={style} to={prevLink}>
                <span className="flex items-center gap-1 text-[var(--text-color)]">
                    <SVG d="M15 19l-7-7 7-7"/> {prevLink === "/" ? "Home" : "Prev"}
                </span>
            </NavLink>
            <button className={`${btnStyle} bg-opacity-90`} style={style} onClick={window.print}>
                <span className="flex items-center gap-1 text-[var(--text-color)]">
                    <SVG d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
                    Print
                </span>
            </button>
            <NavLink className={btnStyle} style={style} to={nextLink}>
                <span className="flex items-center gap-1 text-[var(--text-color)]">
                    Next <SVG d="M9 5l7 7-7 7"/>
                </span>
            </NavLink>
        </div>
    }

    const bg = {backgroundColor: 'light-dark(oklch(from var(--color) calc(l + 0.15) c h), oklch(from var(--color) calc(l - 0.2) c h))'}

    //const Documentation = lazy(() => import("./Documentation").then(module => ({default: module.Documentation})))

    return <div id={(`${name} ${title}`).toLowerCase().replaceAll(" ", "-")} style={{'--color': color} as React.CSSProperties} 
         className={`grid md:grid-cols-[4fr_1fr] md:[grid-template-areas:"header_toc""content_toc"] [grid-template-areas:"header""toc""content"]`}>
        
        <header className={`[grid-area:header] grid p-[15px] gap-[25px] h-[150px] ${portrait && 'h-[200px] content-end'}`} style={bg}>
            <h1 className="text-[2em] font-bold">{topic}</h1>
            <PaginationButtons/>
        </header>

        <Suspense fallback={<div>Loading...</div>}>
            <main className="[grid-area:content] bg-[oklch(from_var(--color)_l_c_h_/0.05)]">
                <Documentation docLists={docLists}/>
                <hr className="my-5" />
                <PaginationButtons className='p-2' style={bg}/>
            </main>
        </Suspense>
        
        <div className="sticky md:top-[calc(40px+50px)] onThisPage [grid-area:toc] p-2 bg-[var(--color-200)] border-l border-white/10 shadow-2xl
                        md:max-h-[calc(100vh-40px-50px)] md:overflow-auto md:sticky md:top-[calc(42px+50px)]">
            <div className="mb-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <SVG d="M4 6h16M4 12h16M4 18h7"/> On this page
                </h3>
            </div>
            <nav>
                {docLists.map((docLists, index) => 
                    (docLists.title && <div key={index}>
                        <a href={`#${(`${docLists.title}`).toLowerCase().replaceAll(" ", "-")}`} 
                           className="text-sm font-medium hover:text-primary transition-colors block py-1 px-3 rounded-lg hover:bg-white/10">
                            {docLists.title}
                        </a>
                        <ul className="ml-4 space-y-0.5 border-l-2 border-white/10 pl-3">
                            {docLists.lists?.map((list, subIndex) => 
                                (list.title && <li key={subIndex} className="py-0.5">
                                    <a href={`#${(`${list.title}`).toLowerCase().replaceAll(" ", "-")}`} 
                                       className="text-xs hover:text-primary transition-colors block py-1 px-3 rounded-lg hover:bg-white/10">
                                        {list.title}
                                    </a>
                                </li>))}
                        </ul>
                    </div>)
                )}
            </nav>
        </div>
    </div>
}

export default Content;