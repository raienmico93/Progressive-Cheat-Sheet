import { lazy, Suspense } from 'react'

import { HTMLTopics } from './Web Development/HTML/html.tsx'
import { CSSTopics } from './Web Development/CSS/css.tsx'
import { JSTopics } from './Web Development/JavaScript/javascript.tsx'
import { TSTopics } from './Web Development/TypeScript/typescript.tsx'
import { ReactTopics } from './Web Development/React/react.tsx'
import { PythonTopics } from './Programming Languages/Python/python.tsx'
import { JavaTopics } from './Programming Languages/Java/java.tsx'
import { CTopics } from './Programming Languages/C/clang.tsx'
import { CPPTopics } from './Programming Languages/C++/cplusplus.tsx'
import { CSTopics } from './Programming Languages/CSharp/csharp.tsx'
import { SQLTopics } from './Databases/SQL/sql.tsx'
import { MySQLTopics } from './Databases/MySQL/mysql.tsx'
import { PHPTopics } from './Web Development/PHP/php.tsx'
import { LaravelTopics } from './Web Development/Laravel/laravel.tsx'
import { MongoDBTopics } from './Databases/MongoDB/mongodb.tsx'
import { BootstrapTopics } from './Web Development/Bootstrap/bootstrap.tsx'
import { TailwindCSSTopics } from './Web Development/Tailwind CSS/tailwind.tsx'
import { NodeJSTopics } from './Web Development/Node JS/nodejs.tsx'
//import { DartTopics } from './Programming Languages/Dart/dart.tsx'
//import { FlutterTopics } from './Mobile Development/Flutter/Flutter.tsx'
//import { AssemblyTopics } from './Programming Languages/Assembly/assembly.tsx'
import { ExpressJSTopics } from './Web Development/Express JS/expressjs.tsx'
//import { ReactNativeTopics } from './Mobile Development/React Native/react-native.tsx'
//import { PandasTopics } from './Python Technologies/Pandas/pandas.tsx'
//import { NumpyTopics } from './Python Technologies/NumPy/numpy.tsx'
//import { MatplotlibTopics } from './Python Technologies/Matplotlib/matplotlib.tsx'
// import { AspDotNetTopics } from './Web Development/ASP.NET/aspDotNet.tsx'
//import { PyGameTopics }  from './Python Technologies/PyGame/pygame.tsx'
//import { TkinterTopics }  from './Python Technologies/Tkinter/tkinter.tsx'
import { JavaSwingTopics } from './Java Technologies/Java Swing/java-swing.tsx'
import { JDBCTopics } from './Java Technologies/JDBC/jdbc.tsx'
import { DSATopics } from './Computer Science/DSA/dsa.tsx'
//import { flaskTopics } from './Web Development/Flask/flask.tsx'
//import { SciPyTopics } from './Python Technologies/SciPy/scipy.tsx'
import { JQueryTopics } from './Web Development/jQuery/jquery.tsx'
//import { XMLTopics } from './XML Technologies/xml/xml.tsx'
// import { AspDotNetCoreTopics } from './Web Development/ASP.NET Core/aspDotNetCore.tsx'
// import { GitTopics } from './DevOps/Git/git.tsx'
// import { GitHubTopics } from './DevOps/GitHub/github.tsx'
// import { ExcelTopics } from './Microsoft Technologies/Excel/excel.tsx'
//import { AspDotNetMVCTopics } from './Web Development/ASP.NET MVC/aspDotNetMVC.tsx'

interface Path { path?: string }

interface Topic extends Path {
    topic: string;
    readonly element?: React.ReactNode;
}

interface Topics extends Topic { subtopics?: Topic[] }

export interface TopicsList {
    chapterTitle: string;
    topics: Topics[];
}

export interface List extends Path {
    name: string;
    image: string;
    mainColor: string;
    element?: React.ReactNode;
    topicsList?: TopicsList[];
}

export interface ListsOfDevelopments extends Path {
    category: string,
    list: List[]
}

const modules = import.meta.glob(
    [
        './Web Development/**/*.tsx',
        './Programming Languages/**/*.tsx',
        './Java Technologies/**/*.tsx',
        './Databases/**/*.tsx',
        './Computer Science/**/*.tsx'
    ]
);

const CoreTech = (
    name: string,
    path: string,
    image: string,
    mainColor: string,
    element: string,
    topicsList: TopicsList[]
) => {

    const modulePath = `./${element}/${name}/${path}.tsx`;

    const Element = lazy(async () => {
        const importer = modules[modulePath];

        if (!importer) {
            throw new Error(`Module not found: ${modulePath}`);
        }

        return await importer() as {
            default: React.ComponentType;
        };
    });

    return {
        name: name,
        path: `/${path}`,
        image: `${import.meta.env.BASE_URL}images/${image}`,
        mainColor: mainColor,
        element: (
            <Suspense fallback={<div>Loading...</div>}>
                <Element />
            </Suspense>
        ),
        topicsList: topicsList
    };
};

const newNavLinks: ListsOfDevelopments[] = [
    {
        category: "Web Development", list: [
            {...CoreTech("HTML",         "html",          "HTML.png",         "#F06529", "Web Development", HTMLTopics)}, 
            {...CoreTech("CSS",          "css",           "CSS.png",          "#5775f1", "Web Development", CSSTopics)}, 
            {...CoreTech("JavaScript",   "javascript",    "JavaScript.png",   "#F0DB4F", 'Web Development', JSTopics)}, 
            {...CoreTech("TypeScript",   "typescript",    "TypeScript.png",   "#3178C6", 'Web Development', TSTopics)}, 
            {...CoreTech("React",        "react",         "React.png",        "#61DBFB", 'Web Development', ReactTopics)}, 
            {...CoreTech("PHP",          "php",           "PHP.png",          "#777BB3", 'Web Development', PHPTopics)}, 
            {...CoreTech("Laravel",      "laravel",       "Laravel.png",      "#ff473e", 'Web Development', LaravelTopics)},
            {...CoreTech("Bootstrap",    "bootstrap",     "Bootstrap.png",    "#6f42c1", 'Web Development', BootstrapTopics)}, 
            {...CoreTech("Tailwind CSS", "tailwind",      "Tailwind CSS.png", "#5af",    'Web Development', TailwindCSSTopics)}, 
            {...CoreTech("Node JS",      "nodejs",        "Node.js.png",      "#3d0",    'Web Development', NodeJSTopics)}, 
            {...CoreTech("Express JS",   "expressjs",     "ExpressJS.png",    "#888",    'Web Development', ExpressJSTopics)}, 
            //{...CoreTech("Flask",        "flask",         "Flask.svg",        "#4392d2", 'Web Development', flaskTopics)}, 
            {...CoreTech("jQuery",       "jquery",        "JQuery.png",       "#0868AC", 'Web Development', JQueryTopics)},
            // {...CoreTech("ASP.NET",      "aspDotNet",     "AspDotNet.png",    "#6f42c1", 'Web Development', AspDotNetTopics)},
            // {...CoreTech("ASP.NET Core", "aspDotNetCore", "AspDotNet.png",    "#6f42c1", 'Web Development', AspDotNetCoreTopics)},
            // {...CoreTech("ASP.NET MVC",  "aspDotNetMVC",  "AspDotNet.png",    "#6f42c1", 'Web Development', AspDotNetMVCTopics)},  
        ]
    }, {
        category: "Programming Languages", list: [
            {...CoreTech("Python",       "python",        "Python.png",       "#4392d2", 'Programming Languages', PythonTopics)}, 
            {...CoreTech("Java",         "java",          "Java.png",         "#c66",    'Programming Languages', JavaTopics)}, 
            {...CoreTech("C",            "clang",         "C.png",            "#00599C", 'Programming Languages', CTopics)}, 
            {...CoreTech("C++",          "cplusplus",     "CPlusPlus.png",    "#00599C", 'Programming Languages', CPPTopics)}, 
            {...CoreTech("CSharp",       "csharp",        "CSharp.png",       "#ae2db0", 'Programming Languages', CSTopics)}, 
            //{...CoreTech("Dart",         "dart",          "Dart.png",         "#0aa",    'Programming Languages', DartTopics)}, 
            // {...CoreTech("Assembly",     "assembly",      "Assembly.png",     "#00599C", <Assembly/>,    AssemblyTopics)}
        ]
    }, /*{
        category: "Python Technologies", list: [
            {...CoreTech("NumPy",        "numpy",         "NumPy.png",        "#4DABCF", 'Python Technologies', NumpyTopics)}, 
            {...CoreTech("Pandas",       "pandas",        "Pandas.png",       "#3b22c6", 'Python Technologies', PandasTopics)}, 
            {...CoreTech("Matplotlib",   "matplotlib",    "Matplotlib.png",   "#1f77b4", 'Python Technologies', MatplotlibTopics)}, 
            {...CoreTech("PyGame",       "pygame",        "pygame.svg",       "#4392d2", 'Python Technologies', PyGameTopics)}, 
            {...CoreTech("Tkinter",      "tkinter",       "Python.png",       "#4392d2", 'Python Technologies', TkinterTopics)}, 
            {...CoreTech("SciPy",        "scipy",         "Scipy.svg",        "#4392d2", 'Python Technologies', SciPyTopics)},  
        ]
    }, */{
        category: "Java Technologies", list: [
            {...CoreTech("Java Swing",   "java-swing",    "Java.png",         "#c66",    'Java Technologies', JavaSwingTopics)}, 
            {...CoreTech("JDBC",         "jdbc",          "JDBC.png",         "#c66",    'Java Technologies', JDBCTopics)}, 
        ]
    },{
        category: "Databases", list: [
            {...CoreTech("SQL",          "sql",           "SQL.png",          "#aaa",    'Databases', SQLTopics)}, 
            {...CoreTech("MySQL",        "mysql",         "MySQL.png",        "#66c",    'Databases', MySQLTopics)}, 
          //{...CoreTech("PostgreSQL",   "postgresql",    "postgre.png",      "#336791", 'Databases'     SQLTopics)}, 
          //{...CoreTech("SQL Server",   "sqlserver",     "SQL.png",          "#00A4EF", 'Databases'     SQLTopics)}, 
          //{...CoreTech("SQLite",       "sqlite",        "sqlite.png",       "#0F80CC", 'Databases'     SQLTopics)}, 
            {...CoreTech("MongoDB",      "mongodb",       "MongoDB.png",      "#090",    'Databases', MongoDBTopics)}, 
        ]
    }, /*{
        category: 'Mobile Development', list: [
            {...CoreTech("Flutter",      "flutter",       "Flutter.png",      "#5af",    'Mobile Development', FlutterTopics)}, 
            {...CoreTech("React Native", "react-native",  "React.png",        "#61DBFB", 'Mobile Development', ReactNativeTopics)}, 
        ]
    }, {
        category: "Microsoft Technologies", list: [ 
            {...CoreTech("Excel",        "excel",         "excel.png",        "#1D6F42", 'Microsoft Technologies', ExcelTopics)}, 
        ]
    }, */{
        category: "Computer Science", list: [ 
            {...CoreTech("DSA",          "dsa",           "DSA.png",          "#5af",    'Computer Science', DSATopics)}, 
        ]
    }, /*{
        category: "XML Technologies", list: [ 
            {...CoreTech("XML",          "xml",           "xml.png",          "#F06529", <Xml/>,         XMLTopics)}, 
        ]
    }, {
        category: "DevOps", list: [ 
            {...CoreTech("Git",          "git",           "git.svg",          "#F05032", './DevOps', GitTopics)}, 
            {...CoreTech("GitHub",       "github",        "github.png",       "#24292E", './DevOps', GitHubTopics)}, 
        ]
    }*/
]

export default newNavLinks;