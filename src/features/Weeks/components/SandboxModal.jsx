import React, {
  useState,
  useEffect,
  useReducer,
  useRef,
  useMemo,
  useCallback,
  useContext,
  useId,
  useTransition,
  useDeferredValue,
  useLayoutEffect,
  useInsertionEffect,
  useSyncExternalStore,
  useDebugValue,
  createContext,
  forwardRef,
  memo,
} from "react";
import * as Babel from "@babel/standalone";

const SandboxModal = ({ activePopupData, onClose, onCopy, copySuccess }) => {
  const [editableCode, setEditableCode] = useState(activePopupData.content || "");
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [LiveComponent, setLiveComponent] = useState(null);
  const [renderError, setRenderError] = useState("");

  const isJsxFile = activePopupData.title?.endsWith(".jsx");

  useEffect(() => {
    setEditableCode(activePopupData.content || "");
    setConsoleLogs([]);
    setLiveComponent(null);
    setRenderError("");
  }, [activePopupData]);

  const formatArgs = (args) =>
    args.map((arg) => (typeof arg === "object" ? JSON.stringify(arg) : String(arg))).join(" ");

  const stripModuleSyntax = (code) =>
    code
      .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, "")
      .replace(/^\s*import\s+['"][^'"]+['"];?\s*$/gm, "");

  const runJsSandbox = () => {
    setConsoleLogs([]);
    setRenderError("");

    const sandboxConsole = {
      log: (...args) => setConsoleLogs((prev) => [...prev, formatArgs(args)]),
      info: (...args) => setConsoleLogs((prev) => [...prev, formatArgs(args)]),
      warn: (...args) => setConsoleLogs((prev) => [...prev, `⚠️ ${formatArgs(args)}`]),
      error: (...args) => setConsoleLogs((prev) => [...prev, `❌ Error: ${formatArgs(args)}`]),
    };

    try {
      const strippedCode = stripModuleSyntax(editableCode)
        .replace(/export\s+default\s+/g, "")
        .replace(/export\s+/g, "");

      new Function("console", strippedCode)(sandboxConsole);
    } catch (err) {
      sandboxConsole.error(`Runtime Exception: ${err.message}`);
    }
  };

  const runJsxPreview = () => {
    setConsoleLogs([]);
    setRenderError("");

    const sandboxConsole = {
      log: (...args) => setConsoleLogs((prev) => [...prev, formatArgs(args)]),
      info: (...args) => setConsoleLogs((prev) => [...prev, formatArgs(args)]),
      warn: (...args) => setConsoleLogs((prev) => [...prev, `⚠️ ${formatArgs(args)}`]),
      error: (...args) => setConsoleLogs((prev) => [...prev, `❌ Error: ${formatArgs(args)}`]),
    };

    try {
      let prepared = stripModuleSyntax(editableCode);
      prepared = prepared.replace(/export\s+default\s+function\s+([A-Za-z0-9_]+)/, "function $1");
      prepared = prepared.replace(/export\s+default\s+/, "const __ExportedComponent__ = ");
      prepared = prepared.replace(/export\s+(const|let|var|function)\s+/g, "$1 ");

      if (!prepared.includes("__ExportedComponent__")) {
        const funcMatch = prepared.match(/function\s+([A-Z][A-Za-z0-9_]*)/);
        if (funcMatch) {
          prepared += `\nconst __ExportedComponent__ = ${funcMatch[1]};`;
        }
      }

      const compiled = Babel.transform(prepared, {
        presets: [["react", { runtime: "classic" }]],
      }).code;

      const reactScope = {
        React,
        useState,
        useEffect,
        useReducer,
        useRef,
        useMemo,
        useCallback,
        useContext,
        useId,
        useTransition,
        useDeferredValue,
        useLayoutEffect,
        useInsertionEffect,
        useSyncExternalStore,
        useDebugValue,
        createContext,
        forwardRef,
        memo,
        styles: new Proxy({}, { get: (_, prop) => String(prop) }),
      };

      const factory = new Function(
        ...Object.keys(reactScope),
        "console",
        `${compiled}\nreturn typeof __ExportedComponent__ !== "undefined" ? __ExportedComponent__ : null;`
      );

      const EvaluatedComp = factory(...Object.values(reactScope), sandboxConsole);
      if (!EvaluatedComp) {
        throw new Error("Could not find a default-exported React component to render.");
      }

      setLiveComponent(() => EvaluatedComp);
    } catch (err) {
      setLiveComponent(null);
      setRenderError(err.message);
    }
  };

  const handleRun = () => {
    if (isJsxFile) {
      runJsxPreview();
    } else {
      runJsSandbox();
    }
  };

  const handleResetCode = () => {
    setEditableCode(activePopupData.content || "");
    setConsoleLogs([]);
    setLiveComponent(null);
    setRenderError("");
  };

  return (
    <div className="modal-center-overlay" onClick={onClose}>
      <div className="modal-center-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-center-header">
          <div className="modal-title-left-group">
            <h2>{activePopupData.title}</h2>
            {activePopupData.isCode && (
              <span className="modal-lang-badge">{isJsxFile ? "JSX" : "JS"}</span>
            )}
          </div>
          <div className="modal-action-right-group">
            {activePopupData.isCode && (
              <>
                <button type="button" className="modal-run-code-btn" onClick={handleRun}>
                  {isJsxFile ? "▶ Run Live UI" : "▶ Run Code"}
                </button>
                <button type="button" className="modal-copy-header-btn" onClick={handleResetCode}>
                  Reset
                </button>
                <button
                  type="button"
                  className="modal-copy-header-btn"
                  onClick={() => onCopy(editableCode)}
                >
                  {copySuccess ? "Copied!" : "Copy Code"}
                </button>
              </>
            )}
            <button type="button" className="modal-center-close-x" onClick={onClose}>
              ×
            </button>
          </div>
        </div>

        <div className="modal-center-body">
          {activePopupData.isCode ? (
            <div className="sandbox-panel-split-layout">
              <textarea
                className="modal-code-block"
                value={editableCode}
                onChange={(e) => setEditableCode(e.target.value)}
                spellCheck={false}
                style={{
                  width: "100%",
                  minHeight: "320px",
                  fontFamily: "monospace",
                  resize: "vertical",
                  border: "none",
                  outline: "none",
                }}
              />

              <div className="sandbox-terminal-output-container">
                <div className="terminal-bar-header">
                  <span>{isJsxFile ? "Live Component Preview & Console" : "Console Output Terminal"}</span>
                  {(consoleLogs.length > 0 || LiveComponent || renderError) && (
                    <button
                      type="button"
                      className="terminal-clear-btn"
                      onClick={() => {
                        setConsoleLogs([]);
                        setLiveComponent(null);
                        setRenderError("");
                      }}
                    >
                      Clear
                    </button>
                  )}
                </div>

                {isJsxFile && (
                  <div
                    className="live-jsx-preview-box"
                    style={{
                      padding: "16px",
                      background: "#ffffff",
                      color: "#111827",
                      borderBottom: "1px solid #374151",
                      minHeight: "120px",
                    }}
                  >
                    {renderError ? (
                      <div style={{ color: "#dc2626", fontFamily: "monospace" }}>
                        ❌ JSX Error: {renderError}
                      </div>
                    ) : LiveComponent ? (
                      <LiveComponent />
                    ) : (
                      <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>
                        Edit the JSX and click "▶ Run Live UI" to interact with it...
                      </span>
                    )}
                  </div>
                )}

                <div className="terminal-logs-screen">
                  {consoleLogs.length === 0 && !isJsxFile ? (
                    <span className="terminal-placeholder">
                      Edit code and click "▶ Run Code" to see live output...
                    </span>
                  ) : (
                    consoleLogs.map((log, idx) => {
                      const isError = log.startsWith("❌") || log.startsWith("⚠️");
                      return (
                        <div key={idx} className={`terminal-log-row ${isError ? "error-log" : ""}`}>
                          <span className="terminal-timestamp">
                            [
                            {new Date().toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                            })}
                            ]
                          </span>
                          <span className="terminal-log-text">{log}</span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div
              className="modal-primary-text"
              dangerouslySetInnerHTML={{ __html: activePopupData.content }}
            />
          )}
        </div>

        <div className="modal-center-footer">
          <button type="button" className="modal-close-action-btn" onClick={onClose}>
            Close & Mark Complete
          </button>
        </div>
      </div>
    </div>
  );
};

export default SandboxModal;
