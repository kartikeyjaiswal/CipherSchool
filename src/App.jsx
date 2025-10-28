import React, { useState } from "react";
import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
} from "@codesandbox/sandpack-react";
import { githubLight } from "@codesandbox/sandpack-themes";
import FileExplorer from "./components/FileExplorer";

export default function App() {
  const [files, setFiles] = useState({
    "/src/App.js": { code: `export default function App() { return <h1>Hello IDE 🎨</h1>; }` },
    "/src/components/Hello.js": { code: `export default function Hello() { return <div>Hello Component 👋</div>; }` },
    "/src/styles/main.css": { code: `body { background: #f4f4f4; font-family: sans-serif; }` },
  });

  const [activeFile, setActiveFile] = useState("/src/App.js");

  const handleAddFile = (fileName) => {
    if (!files[fileName]) {
      setFiles({ ...files, [fileName]: { code: `// ${fileName}\n` } });
      setActiveFile(fileName);
    } else {
      alert("File already exists!");
    }
  };

  const handleDeleteFile = (fileName) => {
    if (window.confirm(`Delete ${fileName}?`)) {
      const newFiles = { ...files };
      delete newFiles[fileName];
      setFiles(newFiles);
      if (activeFile === fileName) {
        setActiveFile(Object.keys(newFiles)[0] || "");
      }
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <FileExplorer
        files={files}
        onSelectFile={setActiveFile}
        onAddFile={handleAddFile}
        onDeleteFile={handleDeleteFile}
      />

      <SandpackProvider template="react" theme={githubLight} files={files} options={{ activeFile }}>
        <SandpackLayout>
          <SandpackCodeEditor showTabs showLineNumbers />
          <SandpackPreview />
        </SandpackLayout>
      </SandpackProvider>
    </div>
  );
}
