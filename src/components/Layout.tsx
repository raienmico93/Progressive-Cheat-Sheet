import { Outlet } from 'react-router-dom'
import { type TopicsList } from '../cheatsheets/Profile';
import { lazy, Suspense } from 'react';

const LayoutPage = ({topics, color, name}: {topics: TopicsList[]; color: string; name: string}) => {
    const LeftNavBar = lazy(() => import("./Sidebar").then(module => ({ default: module.default })))

    return (
        <div className='body grid grid-cols-[1fr_5fr] [grid-template-areas:"leftnavbar_main"] max-md:block'>
            <Suspense fallback={<div>Loading...</div>}>
                <LeftNavBar chapters={topics} color={color} title={name}/>
                <div className="main [grid-area:main]">
                    <Outlet />
                </div>
            </Suspense>
        </div>
    );
};

export default LayoutPage;