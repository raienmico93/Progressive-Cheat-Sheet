import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react';
import { useMediaQuery } from 'react-responsive';
//import { useNavigate } from 'react-router-dom';

const ChainCase = (obj: string) => obj.toLowerCase().replaceAll(" ", "-")

interface Path { path?: string }

interface Topic extends Path {
    topic: string;
    readonly element?: React.ReactNode;
}

interface Topics extends Topic { 
    subtopics?: Topic[] 
}

interface TopicsList {
    chapterTitle: string;
    topics: Topics[];
}

interface NavBarProps {
    chapters: TopicsList[];
    color: string;
    title?: string;
}

interface FloatingButton {
    icon: string;
    func: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const FloatBtnStyle = 'shadow-lg flex items-center justify-center m-2.5 bg-[var(--full-color)] w-11 h-11 fixed rounded-xl border-none cursor-pointer shadow-2xl z-[11] hover:scale-110 transition-transform duration-200 hover:shadow-2xl active:scale-95';

const FloatingButton = ({icon, func}: FloatingButton) => {
    return <button id="floatLeftNavBar" onClick={func} className={FloatBtnStyle}>{icon}</button>
}

const LeftNavBar: React.FC<NavBarProps> = ({ chapters, color, title }) => {
    const [showNavBar, setShowNavBar] = useState<Boolean>(true);
    const [showActiveDropDown, setshowActiveDropDown] = useState<string | null>(null);
  
    const portrait = useMediaQuery({query: '(max-width: 768px)'})
  
    const leftNavBar: React.CSSProperties = {
        transform: (!showNavBar && portrait) ? "translateX(-100%)" : "translateX(0%)",
        transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
    }

    useEffect(() => {
        if (portrait) {setShowNavBar(false);} 
        else {setShowNavBar(true);}
    }, [portrait]);
  
    const toggleDropdown = (label: string) => setshowActiveDropDown(showActiveDropDown === label ? label : label);
  
    const active = ({ isActive }: { isActive: boolean }) => ({
        color: isActive ? "var(--text-color)" : "",
        backgroundColor: isActive ? `oklch(from var(--color) calc(l + 0.1) c h / 0.7)` : ``,
        fontWeight: isActive ? "600" : "400",
        '--color': color,
        borderLeft: isActive ? `3px solid var(--color)` : "3px solid transparent",
    } as React.CSSProperties)
    
    const link = `px-3 py-1`;
    const navLinkStyle: string = `topics ${link} hover:bg-[oklch(from_var(--color)_calc(l+0)_c_h/0.2)] text-[0.9rem] rounded-lg my-0.5 transition-all duration-200 
                                  hover:shadow-sm text-[var(--text-secondary)] hover:text-[var(--text-color)]`;
    /* 
                                <div className='sublink mt-[0px] hidden [&>*:last-child]:rounded-bl-[10px] [&>*:last-child]:rounded-br-[10px]'>
                                    {topic.subtopics?.map((subtopic, subtopicID) =>
                                        <NavLink className={`topics ${link} text-[0.9rem] hover:bg-[oklch(from_var(--color)_calc(l+0)_c_h/0.6)] bg-[oklch(from_var(--color)_calc(l+0.1)_c_h/0.4)]`}
                                                 key={subtopicID} style={active} onClick={() => window.scrollTo({ top: 0 })}
                                                 to={`${ChainCase(topic.topic)}/${ChainCase(subtopic.topic)}`}>
                                          {/* title /} {subtopic.topic}
                                        </NavLink>
                                    )}
                                </div>
 */
    return (
        <div className='sidebar [grid-area:leftnavbar] relative'>
            <nav className={`sticky md:top-[calc(40px+50px)] topicsList grid p-3 h-[calc(100vh-40px-50px)] overflow-y-auto border-r border-white/5 
                             overflow-x-hidden overscroll-none z-10 bg-[var(--full-color)] shadow-2xl scrollbar-thin scrollbar-thumb-[var(--color)] scrollbar-track-transparent`} 
                             style={leftNavBar}>
                {chapters.map((chapter, chapterId) => (
                    <>
                        <h2 className={`groupTopics text-xl font-bold ${chapterId > 0 && "mt-3"} ${portrait && "grid first:h-[70px] first:items-end"}`} key={chapterId}>
                            {title} {chapter.chapterTitle}
                        </h2>
            
                        {chapter.topics.map((topic, topicID) => (<>
                            <div className="topic-wrapper">
                                {!topic.subtopics ? 
                                
                                <NavLink className={`${navLinkStyle} block`} style={active} to={ChainCase(topic.topic)} 
                                    onClick={() => {window.scrollTo({ top: 0 }); if (portrait) setShowNavBar(false);}}>
                                    <span className="flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-[var(--color)] opacity-40" />
                                        <span className='text-[0.9rem]'>{topic.topic}</span>
                                    </span>
                                </NavLink>
                                :
                                <>
                                    <NavLink key={topicID} style={(isActive) => active(isActive)} className={({ isActive }) => `
                                               ${navLinkStyle} flex justify-between items-center w-full transition-all duration-200
                                               ${isActive ? 'activeDropdown rounded-br-none rounded-bl-none mb-0 bg-[oklch(from_var(--color)_calc(l+0.1)_c_h/0.2)]' : ''}`}
                                               to={ChainCase(topic.topic)} onClick={() => {
                                                    window.scrollTo({ top: 0 });
                                                    toggleDropdown(topic.topic);
                                                    if (portrait) setShowNavBar(false);
                                                }}>
                                        <span className="flex items-center gap-2">
                                            <span className="w-1 h-1 rounded-full bg-[var(--color)] opacity-60" />
                                            <span className='text-[0.9rem]'>{topic.topic}</span>
                                        </span>
                                        <span className={`transition-transform duration-200 ${showActiveDropDown === topic.topic ? 'rotate-180' : ''}`}>
                                            {topic.subtopics && "▼"}
                                        </span>
                                    </NavLink>
                      
                                    <div className={`sublink mt-0 hidden transition-all duration-300 [&>*:last-child]:rounded-b-xl`}>
                                        {topic.subtopics?.map((subtopic, subtopicID) =>
                                            <NavLink className={`topics ${link} text-[0.9rem] block transition-all duration-200 
                                                                 hover:bg-[oklch(from_var(--color)_calc(l+0)_c_h/0.6)] 
                                                                 bg-[oklch(from_var(--color)_calc(l+0.1)_c_h/0.4)]`}
                                                     key={subtopicID} style={active} onClick={() => window.scrollTo({ top: 0 })}
                                                     to={`${ChainCase(topic.topic)}/${ChainCase(subtopic.topic)}`}>
                                              {/* title */} {subtopic.topic}
                                            </NavLink>
                                        )}
                                    </div>
                                </>
                                }
                            </div>
                        </>))}
                    </>
                ))}
            </nav>

            {/* <div className='sublink mt-[0px] hidden [&>*:last-child]:rounded-bl-[10px] [&>*:last-child]:rounded-br-[10px]'> Backdrop for mobile */}
            {portrait && showNavBar && (<div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-0" onClick={() => setShowNavBar(false)}/>)}
            
            {portrait && <FloatingButton icon="☰" func={() => setShowNavBar(!showNavBar)}/>}
        </div>
    );
};

export default LeftNavBar;

/*

*/