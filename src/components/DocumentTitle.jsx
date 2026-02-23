import React, { useState } from 'react'
import useDocumentTitle from '../hooks/useDocumentTitle';

function DocumentTitle() {
    const [title, setTitle] = useState("custom-hooks");
    const [newTitle, setNewTitle] = useState("")
    useDocumentTitle(title);
    return (
        <div>
            <input type="text" value={newTitle} placeholder='New Title...' onChange={(e)=>setNewTitle(e.target.value)}/>
            <button onClick={() => setTitle(newTitle)}>
                Change Title
            </button>
        </div>
    );
}
export default DocumentTitle
