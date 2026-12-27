import { type Components } from "../../../../components/Documentation"

export const CSCollections: Components[] = [
    {
        title: 'What is Collections?', definitions: [
            'In C#, collections are specialized classes designed for data storage and manipulation.',
            'Unlike standard arrays, most collections can grow and shrink dynamically at runtime.',
            'The standard, type-safe collections reside in the System.Collections.Generic namespace.'
        ]
    }
]

export const SystemCollectionsGeneric: Components[] = [
    {
        title: 'What is System.Collections.Generic?', definitions: [
            'The System.Collections.Generic namespace provides type-safe, high-performance data structures.',
            'By using generics, you avoid the performance overhead of boxing/unboxing and catch type mismatches at compile time rather than runtime.'
        ]
    }, {
        title: 'List<T> (Dynamic Array)', definitions: [
            'A strongly typed, dynamically resizing array.',
            'It allows random access using an index and automatically expands its capacity as elements are added.'
        ]
    }
]