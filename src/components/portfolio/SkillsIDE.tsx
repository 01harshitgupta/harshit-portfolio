import { useState } from "react";
import { ideDependencies, ideFiles } from "../../data/portfolioData";
import "./SkillsIDE.css";

interface TermEntry {
  kind: "cmd" | "out" | "info";
  text: string;
}

export default function SkillsIDE() {
  const [activeFileId, setActiveFileId] = useState("package");
  const [selectedDep, setSelectedDep] = useState<string | null>(null);
  const [termOpen, setTermOpen] = useState(true);
  const [logs, setLogs] = useState<TermEntry[]>([
    { kind: "cmd", text: "harshit-gupta$ cat package.json" },
    { kind: "info", text: "→ Click any file tab or dependency line to inspect." },
  ]);

  const activeFile = ideFiles.find((f) => f.id === activeFileId) ?? ideFiles[0];

  const selectFile = (id: string) => {
    const file = ideFiles.find((f) => f.id === id);
    if (!file) return;
    setActiveFileId(id);
    setSelectedDep(null);
    setLogs((prev) => [
      ...prev.slice(-6),
      { kind: "cmd", text: `harshit-gupta$ code ${file.name}` },
      { kind: "out", text: `Opened ${file.name} (${file.language})` },
    ]);
  };

  const inspectDep = (depKey: string) => {
    const dep = ideDependencies[depKey];
    if (!dep) return;
    setSelectedDep(depKey);
    if (!termOpen) setTermOpen(true);
    setLogs((prev) => [
      ...prev.slice(-5),
      { kind: "cmd", text: `harshit-gupta$ npm info ${dep.name}` },
      { kind: "info", text: `${dep.name}@${dep.version} — ${dep.note}` },
    ]);
  };

  return (
    <section id="stack" className="pf-skills">
      <div className="pf-container">
        <div className="pf-skills-header">
          <span className="pf-eyebrow pf-eyebrow-accent">03 / SKILLS</span>
          <h2 className="pf-section-heading">package.json for a person.</h2>
          <p className="pf-section-sub">
            Click through the workspace explorer or tap any dependency inside{" "}
            <strong style={{ color: "#fff" }}>package.json</strong> to inspect it in the terminal.
          </p>
        </div>

        <div className="pf-ide">
          <div className="pf-ide-titlebar">
            <div className="pf-ide-dots" aria-hidden="true">
              <span className="pf-ide-dot r" />
              <span className="pf-ide-dot y" />
              <span className="pf-ide-dot g" />
            </div>
            <span className="pf-ide-title">harshit-gupta ~ workspaceManifest</span>
            <span className="pf-ide-badge">NODE V20+</span>
          </div>

          <div className="pf-ide-main">
            <aside className="pf-ide-sidebar" aria-label="Workspace files">
              <div className="pf-ide-side-label">WORKSPACE</div>
              <div className="pf-ide-folder">▾ harshit-gupta</div>
              {ideFiles.map((file) => (
                <button
                  key={file.id}
                  type="button"
                  className={`pf-ide-file-btn ${activeFile.id === file.id ? "is-active" : ""}`}
                  onClick={() => selectFile(file.id)}
                >
                  <span style={{ opacity: 0.6 }}>·</span>
                  <span>{file.name}</span>
                </button>
              ))}
            </aside>

            <div className="pf-ide-editor-col">
              <div className="pf-ide-tabs" role="tablist">
                {ideFiles.map((file) => (
                  <button
                    key={file.id}
                    type="button"
                    role="tab"
                    aria-selected={activeFile.id === file.id}
                    className={`pf-ide-tab ${activeFile.id === file.id ? "is-active" : ""}`}
                    onClick={() => selectFile(file.id)}
                  >
                    {file.name}
                  </button>
                ))}
              </div>

              <div className="pf-ide-code" role="tabpanel">
                {activeFile.lines.map((line, idx) => (
                  <div key={idx} className="pf-code-line">
                    <span className="pf-line-num">{idx + 1}</span>
                    {line.kind === "dep" && line.depName ? (
                      <button
                        type="button"
                        className={`pf-dep-btn ${selectedDep === line.depName ? "is-selected" : ""}`}
                        onClick={() => inspectDep(line.depName!)}
                      >
                        {line.text}
                      </button>
                    ) : (
                      <span
                        className={`pf-line-text ${line.kind === "comment" ? "pf-line-comment" : ""}`}
                      >
                        {line.text || " "}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {termOpen && (
                <div className="pf-ide-terminal" aria-live="polite">
                  <div className="pf-term-head">
                    <span>TERMINAL</span>
                    <span>harshit-gupta$</span>
                  </div>
                  {logs.map((entry, idx) => (
                    <div
                      key={idx}
                      className={`pf-term-line ${
                        entry.kind === "cmd"
                          ? "is-cmd"
                          : entry.kind === "info"
                          ? "is-info"
                          : ""
                      }`}
                    >
                      {entry.text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="pf-ide-statusbar">
            <div className="pf-status-left">
              <span>harshit-gupta-OS</span>
              <span className="pf-status-hide-sm">UTF-8</span>
            </div>
            <div className="pf-status-right">
              <span className="pf-status-hide-sm">{activeFile.language}</span>
              <button
                type="button"
                className="pf-term-toggle"
                onClick={() => setTermOpen((prev) => !prev)}
              >
                {termOpen ? "[ Collapse Terminal ]" : "[ Open Terminal ]"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
