import { type Components } from "../../../../components/Documentation"

export const Setup: Components[] = [
    {
        title: 'Installation', 
        definition: 'The standard method to install NumPy is using Python\'s package manager (pip) or an Anaconda distribution.',
        example: {syntax: {description: 'Command', codeSyntax: 'pip install numpy', isDark: true}}
    }, {
        title: 'Verification', definition: 'After installing, open your terminal or IDE and run the following to confirm it works',
        example: {
            codeExample: {code: 'import numpy as np\nprint(np.__version__)'}, outputExample: {outputCode: '2.4.1'}, 
            explanations: [
                'The import command loads the library, and np is the standard alias used by the data science community to save typing.', 
                'We then print the active library version.'
            ]
        }
    }
]
