//import { useMediaQuery } from 'react-responsive';
import { useState, useEffect, useRef, useMemo } from 'react';
import { NavLink } from "react-router-dom";
import profiles, { type List } from "../assets/Profile"

const ChainCase = (obj: string) => obj.toLowerCase().replaceAll(" ", "-")

const activeStyle = ({ isActive, color }: { isActive: boolean, color: string }) => ({
    backgroundColor: isActive ? 'light-dark(oklch(from var(--hover-color) calc(l + 0.2) c h), oklch(from var(--hover-color) calc(l - 0.2) c h))' : "", 
    '--hover-color': color,
})

const TopSearchBar = () => {
    const [isDark, setIsDark] = useState(false);
    const [inputText, setInputText] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    //const portrait = useMediaQuery({query: '(max-width: 600px)'})

    useEffect(() => document.documentElement.style.setProperty('--theme-color', isDark ? 'dark' : 'light'), [isDark])

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);


    const Categories = ({path, name, list}: {path: string; name: string; list: List}) => {
        return (<NavLink 
            className='flex items-center gap-2 bg-[var(--full-color)] px-4 py-2 transition-all duration-200 hover:shadow-md
                     hover:bg-[light-dark(oklch(from_var(--color)_calc(l+0.2)_c_h),oklch(from_var(--color)_calc(l-0.2)_c_h))]
                     border border-white/5 hover:border-white/20 max-h-[45px] group' 
            to={path} style={{ '--color': list.mainColor } as React.CSSProperties}
            onClick={() => {setInputText(""); setIsFocused(false);}}
        >
            <img src={list.image} alt={list.name} className="h-5 w-5 rounded-full object-cover" />
            <span className='truncate text-sm group-hover:text-[var(--text-color)]'>
                {name}
            </span>
        </NavLink>);
    };
                      
    return (<div className="topnavbar h-[50px] px-4 bg-[var(--full-color-100)] flex items-center justify-between gap-4 border-b border-white/5">
        <div className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-tight text-[var(--text-color)]">
                📚 Tutorials
            </span>
        </div>

        <div className='grid w-[50%] h-[30px]'>
            <div className='flex h-[30px] bg-white rounded-[10px]'>
                <input type='text' className="bg-[var(--full-color)] p-[10px] w-full border-none" placeholder="Search"  
                       onChange={(e) => {setInputText(e.target.value.toLowerCase()); setIsFocused(true);}} onFocus={() => setIsFocused(true)}/>
                <button className="w-[30px] border-none bg-[var(--full-color-100)]">🔍︎</button>
            </div>
            
            {(inputText && isFocused) && (<div className={`${inputText ? `block`: 'hidden'} mt-[10px] z-20 h-[400px] overflow-auto`}>
                {profiles.map(profile => profile.list.map(l => 
                    l.topicsList?.map(topic => 
                        topic.topics.map(topic =>
                            <>
                                {(`${l.name} ${topic.topic}`).toLowerCase().includes(inputText) && 
                                <Categories path={`${l.path}/${ChainCase(topic.topic)}`} name={`${l.name} ${topic.topic}`} list={l}/>}
                                {topic.subtopics?.map(subtopic =>
                                    <>
                                        {(`${l.name} ${subtopic.topic}`).toLowerCase().includes(inputText) && 
                                        <Categories path={`${l.path}/${ChainCase(topic.topic)}/${ChainCase(subtopic.topic)}`} name={`${l.name} ${subtopic.topic}`} list={l}/>}
                                    </>
                                )}
                            </>
                        )
                    )
                ))}
            </div>)}
        </div>
        
        <button 
            className="bg-[var(--full-color-200)] h-[30px] w-[30px] rounded-[50%]" 
            onClick={() => setIsDark(!isDark)} title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
            {isDark ? '☀️' : '🌙'}
        </button>
    </div>)
}

const TopHorizontalNavBar = () => {
    return (
        <nav className="topnavbar flex w-full overflow-x-scroll h-[40px] bg-white [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            {useMemo(() => profiles.map((category, catIdx) => (
                <>
                    {category.list.map((listItem, listIdx) => (
                        <NavLink
                            key={`${catIdx}-${listIdx}`}
                            to={`${listItem.path}/introduction`}
                            className="inner-card min-w-[100px] text-center transition duration-100 grid place-items-center bg-[var(--full-color-100)]"
                            style={({ isActive }) => activeStyle({ isActive, color: listItem.mainColor })}
                            onClick={() => window.scrollTo({ top: 0 })}
                        >
                            {listItem.name}
                        </NavLink>
                    ))}
                </>
            )), [profiles])}
        </nav>
    );
};

const TopNavBar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (<div className={`sticky top-0 z-10 transition-all duration-300 bg-[var(--full-color)]/95 backdrop-blur-sm
                   ${scrolled ? 'shadow-2xl shadow-black/20' : 'shadow-lg shadow-black/10'}`}>
        <TopSearchBar />
        <TopHorizontalNavBar />
    </div>);
};

export default TopNavBar;
