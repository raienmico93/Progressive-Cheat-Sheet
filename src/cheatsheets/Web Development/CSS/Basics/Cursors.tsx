import { type Components } from "../../../../components/Documentation"

export const CSSCursors: Components[] = [
    {
        title: 'What is Cursors?', definitions: [
            'CSS cursors change the mouse pointer\'s appearance when a user hovers over an element.',
            'It is one of the easiest ways to give users instant visual feedback about what an action will do before they even click.'
        ], example: {
            syntax: {codeSyntax: `cursor: value;`}
        }
    }, {
        title: 'Cursor Values', lists: [
            {
                title: 'General & Selection', table: {
                    th: ['Value', 'Description', 'Example (Hover)'], equalWidth: true, td: [
                        ['auto', 'Default. The browser sets the cursor based on the context.', <p className="cursor-auto opacity-50">Hover</p>],
                        ['default', 'The default cursor (usually an arrow).', <p className="cursor-default opacity-50">Hover</p>],
                        ['none', 'No cursor is rendered for the element.', <p className="cursor-none opacity-50">Hover</p>],
                        ['text', 'Indicates text that may be selected (usually an I-beam).', <p className="cursor-pointer opacity-50">Hover</p>],
                        ['vertical-text', 'Indicates vertical text that may be selected.', <p className="cursor-vertical-text opacity-50">Hover</p>],
                        ['cell', 'Indicates that a cell (or set of cells) may be selected.', <p className="cursor-cell opacity-50">Hover</p>],
                    ]
                }
            }, {
                title: 'Links & Context', table: {
                    th: ['Value', 'Description', 'Example'], equalWidth: true, td: [
                        ['pointer',       'The cursor is a pointer and indicates a link. ',             <p className="cursor-pointer opacity-50">Hover</p>],
                        ['context-menu',  'Indicates that a context menu is available.',                <p className="cursor-context-nemu opacity-50">Hover</p>],
                        ['help',          'Indicates that help is available (often a question mark).',  <p className="cursor-help opacity-50">Hover</p>],
                    ]
                }
            }, {
                title: 'Status & Feedback', table: {
                    th: ['Value', 'Description', 'Example'], equalWidth: true, td: [
                        ['wait', 'Indicates that the program is busy.',                                                                           <p className="cursor-wait opacity-50">Hover</p>],
                        ['progress', 'Indicates that the program is busy in the background, but the user can still interact with the interface.', <p className="cursor-progress opacity-50">Hover</p>],
                        ['not-allowed', 'Indicates that the requested action will not be executed (often a circle with a line through it).',      <p className="cursor-not-allowed opacity-50">Hover</p>],
                        ['no-drop', 'Indicates that the dragged item cannot be dropped here.',                                                    <p className="cursor-no-drop opacity-50">Hover</p>],
                    ]
                }
            }, {
                title: 'Drag & Drop', table: {
                    th: ['Value', 'Description', 'Example'], equalWidth: true,
                    td: [
                        ['grab', 'Indicates that something can be grabbed.', <p className="cursor-grab opacity-50">Hover</p>],
                        ['grabbing', 'Indicates that something is actively being grabbed.', <p className="cursor-grabbing opacity-50">Hover</p>],
                        ['copy', 'Indicates something is to be copied.', <p className="cursor-copy opacity-50">Hover</p>],
                        ['alias', 'Indicates an alias (shortcut) of something is to be created.', <p className="cursor-alias opacity-50">Hover</p>],
                    ]
                }
            }, {
                title: 'Movement & Resizing', table: {
                    th: ['Value', 'Description', 'Example'], equalWidth: true,
                    td: [
                        ['move', 'Indicates something is to be moved.', <p className="cursor-move opacity-50">Hover</p>],
                        ['all-scroll', 'Indicates that something can be scrolled in any direction.', <p className="cursor-all-scroll opacity-50">Hover</p>],
                        ['col-resize', 'Indicates that a column can be resized horizontally.', <p className="cursor-col-resize opacity-50">Hover</p>],
                        ['row-resize', 'Indicates that a row can be resized vertically.', <p className="cursor-row-resize opacity-50">Hover</p>],
                        ['e-resize', 'Box edge to be moved right (East).', <p className="cursor-e-resize opacity-50">Hover</p>],
                        ['w-resize', 'Box edge to be moved left (West).', <p className="cursor-w-resize opacity-50">Hover</p>],
                        ['n-resize', 'Box edge to be moved up (North).', <p className="cursor-n-resize opacity-50">Hover</p>],
                        ['s-resize', 'Box edge to be moved down (South).', <p className="cursor-s-resize opacity-50">Hover</p>],
                        ['ne-resize', 'Box edge to be moved up and right (North/East).', <p className="cursor-ne-resize opacity-50">Hover</p>],
                        ['nw-resize', 'Box edge to be moved up and left (North/West).', <p className="cursor-nw-resize opacity-50">Hover</p>],
                        ['se-resize', 'Box edge to be moved down and right (South/East).', <p className="cursor-se-resize opacity-50">Hover</p>],
                        ['sw-resize', 'Box edge to be moved down and left (South/West).', <p className="cursor-sw-resize opacity-50">Hover</p>],
                        ['ew-resize', 'Bidirectional resize (East/West).', <p className="cursor-ew-resize opacity-50">Hover</p>],
                        ['ns-resize', 'Bidirectional resize (North/South).', <p className="cursor-ns-resize opacity-50">Hover</p>],
                        ['nesw-resize', 'Bidirectional resize (NorthEast/SouthWest).', <p className="cursor-nesw-resize opacity-50">Hover</p>],
                        ['nwse-resize', 'Bidirectional resize (NorthWest/SouthEast).', <p className="cursor-nwse-resize opacity-50">Hover</p>],
                    ]
                }
            }, {
                title: 'Zooming & Precision', table: {
                    th: ['Value', 'Description', 'Example'], equalWidth: true,
                    td: [
                        ['zoom-in', 'Indicates that something can be zoomed in.', <p className="cursor-zoom-in opacity-50">Hover</p>],
                        ['zoom-out', 'Indicates that something can be zoomed out.', <p className="cursor-zoom-out opacity-50">Hover</p>],
                        ['crosshair', 'Rendered as a crosshair, often used for precision selection.', <p className="cursor-crosshair opacity-50">Hover</p>],
                    ]
                }
            }, {
                title: 'Custom & Global Values', table: {
                    th: ['Value', 'Description'], equalWidth: true,
                    td: [
                        ['url()', `A comma-separated list of URLs to custom cursors.\n\n
Note: Always specify a generic cursor at the end of the list (e.g., \`cursor: url(custom.png), auto;\`) in case the image-defined cursor cannot be used.`],
                        ['initial', 'Sets this property to its default value.'],
                        ['inherit', 'Inherits this property from its parent element.']
                    ]
                }
            }, 
        ]
    }, 
]