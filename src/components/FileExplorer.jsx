import React, { useState } from "react";
import { Plus, Trash2, Folder, FolderOpen, FileCode } from "lucide-react";

export default function FileExplorer({ files, onSelectFile, onAddFile, onDeleteFile }) {
  // Convert flat file paths into a nested folder tree
  const buildTree = (paths) => {
    const tree = {};
    for (const path of Object.keys(paths)) {
      const parts = path.split("/").filter(Boolean);
      let current = tree;
      parts.forEach((part, idx) => {
        if (idx === parts.length - 1) {
          current[part] = null; // file
        } else {
          current[part] = current[part] || {}; // folder
          current = current[part];
        }
      });
    }
    return tree;
  };

  const tree = buildTree(files);

  return (
    <div
      style={{
        width: "260px",
        background: "#1e1e1e",
        color: "#fff",
        padding: "10px",
        borderRight: "1px solid #333",
        overflowY: "auto",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <h3 style={{ fontSize: "1rem" }}>Explorer</h3>
        <Plus
          size={18}
          style={{ cursor: "pointer" }}
          onClick={() => {
            const name = prompt("Enter new file path (e.g. src/NewFile.js):");
            if (name) onAddFile(name);
          }}
        />
      </div>

      <FolderView
        tree={tree}
        path=""
        onSelectFile={onSelectFile}
        onDeleteFile={onDeleteFile}
      />
    </div>
  );
}

function FolderView({ tree, path, onSelectFile, onDeleteFile }) {
  const [openFolders, setOpenFolders] = useState({});

  const toggleFolder = (folderName) => {
    setOpenFolders((prev) => ({
      ...prev,
      [folderName]: !prev[folderName],
    }));
  };

  return (
    <div style={{ marginLeft: "8px" }}>
      {Object.entries(tree).map(([name, content]) => {
        const fullPath = `${path}/${name}`;
        const isFolder = content && typeof content === "object";

        return (
          <div key={fullPath} style={{ marginBottom: "4px" }}>
            {isFolder ? (
              <>
                <div
                  onClick={() => toggleFolder(fullPath)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    gap: "6px",
                    padding: "4px 6px",
                    borderRadius: "4px",
                    background: "#2b2b2b",
                  }}
                >
                  {openFolders[fullPath] ? (
                    <FolderOpen size={16} color="#ffcc00" />
                  ) : (
                    <Folder size={16} color="#ffcc00" />
                  )}
                  <span>{name}</span>
                </div>

                {openFolders[fullPath] && (
                  <FolderView
                    tree={content}
                    path={fullPath}
                    onSelectFile={onSelectFile}
                    onDeleteFile={onDeleteFile}
                  />
                )}
              </>
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#2a2a2a",
                  borderRadius: "4px",
                  padding: "4px 6px",
                  cursor: "pointer",
                }}
              >
                <div
                  onClick={() => onSelectFile(fullPath)}
                  style={{ display: "flex", alignItems: "center", gap: "8px" }}
                >
                  <FileCode size={15} color="#61dafb" />
                  <span>{name}</span>
                </div>
                <Trash2
                  size={14}
                  color="#ff5555"
                  onClick={() => onDeleteFile(fullPath)}
                  style={{ cursor: "pointer" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
