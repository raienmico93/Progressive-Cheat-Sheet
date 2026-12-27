import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './index.css'
import profiles from './cheatsheets/Profile.tsx'
import { lazy, Suspense, useMemo, useState, type CSSProperties } from 'react';

const ChainCase = (obj: string) => obj.toLowerCase().replaceAll(" ", "-")

interface NavProfile {
    name: string;
    image: string;
    path?: string;
    mainColor?: string;
}

const Card = ({ name, image, path, mainColor}: NavProfile) => {
    return(<>
        <article className={`outer-card`}>
            <NavLink className={`relative inner-card bg-[var(--color-200)] grid place-items-center text-[1.5em] rounded-2xl
                                 h-[150px] w-full transition duration-200 ease-out hover:scale-105 active:scale-95 shadow-lg hover:shadow-2xl 
                                 hover:shadow-[var(--color)]/20 border border-white/5 hover:border-white/20`} 
                    style={{ '--hover-color': mainColor } as CSSProperties}
                    to={{pathname: path}} 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>

                
                <div className="relative flex flex-col items-center gap-2">
                    <img src={image} alt={name} className="transition duration-200 ease w-[90px]"/>
                    <p className='text-sm font-semibold tracking-wide text-[var(--text-color)] 
                                  group-hover:text-[var(--hover-color)] transition-colors duration-300'>
                        {name}
                    </p>
                </div>
            </NavLink>
        </article>
    </>)
}

const HomePage = () => {
    const [category, setCategory] = useState<string>('All');

    return (<div className='p-[20px] min-h-screen bg-[var(--bg-color)]'>
        <div className='mb-2'>
            <h2 className='font-bold text-[var(--text-color)] flex items-center gap-3'>
                Browse All Tutorials
                <span className="font-normal opacity-60 text-xl">
                    ({profiles.flatMap(p => p.list).length} tutorials)
                </span>
            </h2>
        </div>

        <div className={``}>
            <aside id='tutorials-library' className={`p-2 transition-all duration-300`}>
                <div className='flex items-center gap-3 overflow-x-auto h-[50px]
                                [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-thumb]:rounded-full 
                                [&::-webkit-scrollbar-thumb]:bg-[var(--color)]/30 
                                [&::-webkit-scrollbar-track]:bg-transparent'>
                    <span className='text-sm font-semibold text-[var(--text-secondary)] whitespace-nowrap'>
                        Categories:
                    </span>
                    {[{category: 'All'}, ...profiles].map((profile, index) => 
                        <button className={`px-4 py-2 rounded-full whitespace-nowrap transition-all duration-200 ease-out 
                                            text-sm font-medium hover:scale-105 active:scale-95 border-none
                                           ${category === profile.category 
                                               ? 'bg-[var(--full-color-200)] text-[var(--text-color)] shadow-lg shadow-[var(--color)]/20' 
                                               : 'bg-[var(--color-200)] text-[var(--text-secondary)] hover:bg-[var(--color-300)]'}`}
                            onClick={() => setCategory(profile.category)} key={index}>
                            <span className="flex items-center">
                                {profile.category}
                                {category === profile.category && <span className="w-1.5 h-1.5 rounded-full bg-[var(--color)] animate-pulse" />}
                            </span>
                        </button>
                    )}
                </div>
            </aside>
            <section id="language-lists">
                {[
                    {category: 'All', list: profiles.flatMap(({list}) => list).sort((a, b) => a.name.localeCompare(b.name))}, ...profiles].map(ctgry => <>
                    {ctgry.category === category && (
                            <div>
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className='text-2xl font-bold text-[var(--text-color)]'>
                                        {ctgry.category}
                                        <span className="ml-3 font-normal opacity-60 text-xl">({ctgry.list.length} Tutorials)</span>
                                    </h2>
                                    <div className="h-px flex-1 ml-4 bg-gradient-to-r from-[var(--color)]/20 to-transparent" />
                                </div>
                                
                                <section className={`grid gap-6 grid-cols-[repeat(auto-fill,minmax(150px,1fr))] mb-8`}>
                                    {ctgry.list.sort((a, b) => a.name.localeCompare(b.name)).map((list, listIndex) => (
                                        <Card key={listIndex} name={list.name} image={list.image} path={`${list.path}/introduction`} mainColor={list.mainColor}/>
                                    ))}
                                </section>
                            </div>
                        )}
                </>)}
            </section>
        </div>
    </div>)
}

const App = () => {
    const TopNavBar = lazy(() => import("./components/TopNavBar.tsx").then(module => ({ default: module.default })))
    const NotFound = lazy(() => import("./components/NotFound.tsx").then(module => ({ default: module.default })))

    return <>
        <BrowserRouter basename="/Progressive-Cheat-Sheet">
        <Suspense fallback={<div>Loading...</div>}>
            <TopNavBar/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="*" element={<NotFound />} />
                {useMemo(() => profiles.map(category =><> {category.list.map(lang => 
                    <Route path={lang.path} element={lang.element}> 
                    {lang.topicsList?.map(chapter => <>
                        <Route index element={chapter.topics[0].element}/> 
                        {chapter.topics.map(topic => <>
                            <Route path={ChainCase(topic.topic)} element={topic.element}/> {topic.subtopics?.map(subtopic =>
                            <Route path={`${ChainCase(topic.topic)}/${ChainCase(subtopic.topic)}`} element={subtopic.element}/>)}
                        </>)}
                    </>)}
                    </Route>)}
                </>), [profiles])}
            </Routes>
        </Suspense>
        </BrowserRouter>
    </>
}

export default App;