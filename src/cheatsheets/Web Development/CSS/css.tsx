const contentProps = {
    name: "CSS",
    color: "#5775f1",
}

import { lazy, Suspense } from 'react';
import { type Components } from "../../../components/Documentation";

const Topic = (topic: string, docList?: Components[]) => {
    const Content = lazy(() => import('../../../components/Content'));
    const NotFound = lazy(() => import('../../../components/NotFound'));

    return {
        topic: topic,
        get element() { return <Suspense fallback={<div>Loading...</div>}>
            {docList ? <Content title={this.topic} {...contentProps} docLists={docList}/> : <NotFound/>}
        </Suspense> }
    }
}

export const CSSTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", CSSIntro)}, 
            {...Topic("Syntax")}, 
            {...Topic("Inclusion Methods", CSSInclusionMethods)},
            {...Topic("Structure")}, 
            {...Topic("Basic Selectors", CSSSelectors)}, 
            {...Topic("Comments", CSSComments)}, 
            {...Topic("Units")}, 
            {...Topic("Cascade and Specifity")}, 
            {...Topic("Inheritance")}, 
        ]
    }, {
        chapterTitle: "Visual Styling and Typography", topics: [
            {...Topic("Colors", CSSColor)}, 
            {...Topic("Backgrouds", CSSBackground)}, 
            {...Topic("Text", CSSText)}, 
            {...Topic("Fonts", CSSFonts), subtopics: [
                {...Topic("Font Family", CSSFontFamily)}, 
                {...Topic("Font Size", CSSFontSize)}, 
                {...Topic("Font Style", CSSFontStyle)}, 
                {...Topic("Font Weight", CSSFontWeight)}, 
                {...Topic("Font Variant", CSSFontVariant)}, 
                {...Topic("Font Shorthand", CSSFontShorthand)},
            ]}, 
            {...Topic("Borders", CSSBorders), subtopics: [
                {...Topic("Border Width", CSSBorderWidth)}, 
                {...Topic("Border Style", CSSBorderStyle)}, 
                {...Topic("Border Color", CSSBorderColor)}, 
                {...Topic("Border Radius", CSSBorderRadius)}
            ]}, 
            {...Topic("Outline")}, 
            {...Topic("Box Shadow")}, 
            {...Topic("Cursors", CSSCursors)},

            {...Topic("Icons", CSSIconFonts)}, 
            {...Topic("Lists", CSSList)}, 
        ]
    }, {
        chapterTitle: "The Box Model", topics: [
            {...Topic("Box Model", CSSBoxModel)}, 
            {...Topic("Box Sizing")}, 
            {...Topic("Margin", CSSMargin)},
            {...Topic("Padding", CSSPadding)}, 
            {...Topic("Width", CSSWidth)},     // Dimensions
            {...Topic("Height", CSSHeight)}, 
            {...Topic("Overflow")},            // Overflow
            {...Topic("Resize")}, 
            
            // {...Topic("Links", CSSLinks)}, 
            // {...Topic("Tables", CSSTables)}, 
        ]
    }, {
        chapterTitle: "Positioning and Layout", topics: [
            {...Topic("Display", CSSDisplay)}, 
            {...Topic("Visibility", CSSOpacity)},
            {...Topic("Position", CSSPosition)}, 
            {...Topic("Layering", CSSZIndex)}, 
            {...Topic("Float", CSSDisplay)}, 
            {...Topic("Clearfix", CSSDisplay)}, 
            {...Topic("Flexbox", CSSFlex), subtopics: [
                {...Topic("Flexbox Parent Properties", CSSFlexParent)},
                {...Topic("Flexbox Child Properties", CSSFlexChild)},
                {...Topic("Flexbox Patterns")}, 
                {...Topic("Flexbox Debugging")}, 
            ]}, 
            {...Topic("Grid", CSSGrid), subtopics: [
                {...Topic("Grid Parent Properties", CSSGridParent)},
                {...Topic("Grid Child Properties", CSSGridChild)},
                {...Topic("Responsive Grid")}, 
                {...Topic("Advanced Grid")}, 
            ]},
        ]
    }, {
        chapterTitle: "Advanced Selectors", topics: [
            {...Topic("Combinators", CSSCombinators)}, 
            {...Topic("Pseudo Classes", CSSPseudoClasses),subtopics: [
                {...Topic("User Action Pseudo Classes", CSSUserInteractionPsC)}, 
                {...Topic("Structural Pseudo Classes", CSSStructuralPsC)}, 
                {...Topic("Form and Input Pseudo Classes", CSSFormInputPsC)}]}, 
            {...Topic("Pseudo Elements", CSSPseudoElements),subtopics: [
                {...Topic("Content Pseudo Elements", CSSContentPsE)}, 
                {...Topic("Typography Pseudo Elements", CSSTypographyPsE)}, 
                {...Topic("List Pseudo Elements", CSSListPsE)}, 
                {...Topic("Form and Input Pseudo Elements", CSSFormandInputPsE)}, 
                {...Topic("Highlight and Error Pseudo Elements", CSSHighlightandErrorPsE)}, 
                {...Topic("View Transitions and Models Pseudo Elements", CSSViewTaMPsE)}, 
                {...Topic("Shadow DOM Pseudo Elements", CSSShadowDOMPsE)},]
            }, 
            {...Topic("Attribute Selectors", CSSAttributeSelectors)}, 
        ]
    }, {
        chapterTitle: "RWD", topics: [
            {...Topic("Responsive Web Design", CSSResponsive)}, 
            {...Topic("Media Queries", CSSMediaQuery)}, 
            {...Topic("Container Queries")}, 
            {...Topic("Responsive Breakpoints")}, 
            {...Topic("Responsive Images")}, 
            {...Topic("Responsive Videos")}, 
        ]
    }, {
        chapterTitle: "Animations and Interactivity", topics: [
            {...Topic("Transition", CSSTransition)}, 
            {...Topic("Timing Functions")}, 
            {...Topic("Animation", CSSAnimation)},
            {...Topic("Advanced Motion")},  
            {...Topic("2D Transform", CSSTransform)}, 
            {...Topic("3D Transform", CSSTransform)}, 
            {...Topic("Transform Design")}, 
        ]
    }, {
        chapterTitle: `Forms and UI Components`, topics: [
            {...Topic("Form Styling")},
            {...Topic("Form States")},
            {...Topic("Component Styling")},
        ]
    },{
        chapterTitle: `Accessibility`, topics: [
            {...Topic("Accessibility")},
            {...Topic("Accessible Styling")},
            {...Topic("Accessibility Styling")},
        ]
    },{
        chapterTitle: `Architecture and Maintainability`, topics: [
            {...Topic("Architecture")},
            {...Topic("Naming Methodologies")},
            {...Topic("Organization")},
            {...Topic("Specificity Management")},
        ]
    },{
        chapterTitle: `Methodologies and Framework Ecosystem`, topics: [
            {...Topic("Utility First")},
            {...Topic("Component Based Styling")},
            {...Topic("Preprocessors")},
            {...Topic("CSS-in-JS Concepts")},
        ]
    },{
        chapterTitle: `Advanced Techniques`, topics: [
            {...Topic("Gradient", CSSGradient)}, 
            {...Topic("Variables", CSSVariables)}, 

            {...Topic("Multi Column Layout", CSSMediaQuery)}, 
            {...Topic("Shapes", CSSMediaQuery)}, 
            {...Topic("Math Functions", CSSMathFunc)}, 
            {...Topic("Filter Effects", CSSVariables)}, 
            {...Topic("Masking and Clipping", CSSVariables)}, 
            {...Topic("Blending Modes", CSSVariables)},
            {...Topic("Specificity", CSSVariables)}, 
            {...Topic("Frameworks", CSSVariables)},
            {...Topic("PostCSS", CSSVariables)},
            {...Topic("UI Component Libraries", CSSVariables)},
        ]
    }, /*{
        chapterTitle: "At-rules", topics: [
            {...Topic("@media", CSSAtProperty)},
            {...Topic("@container", CSSAtProperty)},
            {...Topic("@supports", CSSAtProperty)},
            {...Topic("@property", CSSAtProperty)},
            {...Topic("@import", CSSVariables)},
            {...Topic("@layer", CSSAtProperty)},
            {...Topic("@scope", CSSAtProperty)},
            {...Topic("@namespace", CSSVariables)},
            {...Topic("@keyframes", CSSVariables)},
            {...Topic("@font-face and font-feature-values", CSSVariables)},
            {...Topic("@page", CSSVariables)},
        ]
    }*/
]

import LayoutPage from "../../../components/Layout";
import { CSSAnimation } from "./Advanced/Animation";
import { CSSBackground } from "./Basics/Background";
import { CSSBorderColor, CSSBorderRadius, CSSBorders, CSSBorderStyle, CSSBorderWidth } from "./Basics/Borders";
import { CSSBoxModel } from "./Basics/BoxModel";
import { CSSColor } from "./Basics/Colors";
import { CSSCombinators } from "./Basics/Combinators";
import { CSSComments } from "./Basics/Comments";
import { CSSDisplay } from "./Basics/Display";
import { CSSFlex, CSSFlexChild, CSSFlexParent } from "./Basics/Flex";
import { CSSFontFamily, CSSFonts, CSSFontShorthand, CSSFontSize, CSSFontStyle, CSSFontVariant, CSSFontWeight } from "./Basics/Fonts";
import { CSSIntro } from "./Basics/Intro"
// import { CSSLinks } from "./Basics/Links";
import { CSSList } from "./Basics/Lists";
import { CSSMargin } from "./Basics/Margin";
import { CSSMediaQuery } from "./Advanced/MediaQuery";
import { CSSOpacity } from "./Basics/Opacity";
import { CSSPadding } from "./Basics/Padding";
import { CSSPosition } from "./Basics/Position";
import { CSSFormInputPsC, CSSPseudoClasses, CSSStructuralPsC, CSSUserInteractionPsC } from "./Basics/PseudoClasses";
import { CSSContentPsE, CSSFormandInputPsE, CSSHighlightandErrorPsE, CSSListPsE, CSSPseudoElements, CSSShadowDOMPsE, CSSTypographyPsE, CSSViewTaMPsE } from "./Basics/PseudoElements";
import { CSSSelectors } from "./Basics/Selectors";
// import { CSSTables } from "./Basics/Tables";
import { CSSText } from "./Basics/Text";
import { CSSTransform } from "./Advanced/Transform";
import { CSSTransition } from "./Advanced/Transition";
import { CSSZIndex } from "./Basics/ZIndex";
import { CSSVariables } from "./Advanced/Variables";
import { CSSGradient } from "./Advanced/Gradient";
import { CSSHeight, CSSWidth } from "./Basics/Dimensions";
import { CSSIconFonts } from "./Basics/Icons";
import { CSSAttributeSelectors } from "./Basics/AttributeSelectors";
import { CSSGrid, CSSGridChild, CSSGridParent } from "./Basics/Grid";
import { CSSCursors } from "./Basics/Cursors";
// import { CSSAtProperty } from "./Advanced/Property";
import { CSSInclusionMethods } from './Basics/InclusionMethods';
import { CSSMathFunc } from './Advanced/MathFunctions';
import { CSSResponsive } from './Responsive/RWD';

function Page (){return <LayoutPage topics={CSSTopics} {...contentProps}/>}
export default Page