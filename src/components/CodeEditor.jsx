import { useState } from "react";
import "../styles/App.css";

export default function CodeEditor() {
    const [code, setCode] = useState(`// Type your ShapeForge code here...
// Example:
cube([1,1,1]);`);

    return (
        <div className="code-editor">
            <div className="editor-header">Code Editor</div>
            <textarea
                className="editor-textarea"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck="false"
            />
        </div>
    );
}
