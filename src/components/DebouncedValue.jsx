import { useState } from 'react';
import useDebouncedValue from '../hooks/useDebouncedValue';

function DebouncedValue() {
    const [text, setText] = useState('');
    const debounced = useDebouncedValue(text, 500);
    return (
        <>
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Search..."
            />
            <p>Typing: {text}</p>
            <p>Debounced: {debounced}</p>
        </>
    );
}

export default DebouncedValue

