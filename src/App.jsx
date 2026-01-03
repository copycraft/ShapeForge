import TopBar from "./components/TopBar";
import CodeEditor from "./components/CodeEditor";
import ObjectLibrary from "./components/ObjectLibrary";
import Viewport from "./components/Viewport";

import "./styles/App.css";

export default function App() {
    return (
        <div className="app">
            <TopBar />
            <div className="main">
                <CodeEditor />
                <Viewport />
                <ObjectLibrary />
            </div>
        </div>
    );
}
