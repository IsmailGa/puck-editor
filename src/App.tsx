import { useState, useEffect } from "react";
import { Puck, Render, Data } from "@measured/puck";
import { config, UserProps, RootProps } from "./puck.config";
import { defaultData } from "./defaultData";
import { 
  Sparkles, 
  Eye, 
  Edit3, 
  FileCode, 
  Save, 
  RotateCcw, 
  Copy, 
  Check, 
  Upload, 
  Globe, 
  Info,
  ExternalLink
} from "lucide-react";
import "@measured/puck/dist/index.css";

type TabMode = "editor" | "preview" | "json";

export default function App() {
  const [data, setData] = useState<Data<UserProps, RootProps>>(() => {
    const saved = localStorage.getItem("puck-landing-page-data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved puck data", e);
      }
    }
    return defaultData;
  });

  const [activeTab, setActiveTab] = useState<TabMode>("editor");
  const [jsonText, setJsonText] = useState(JSON.stringify(data, null, 2));
  const [copied, setCopied] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  // Sync state with JSON text area when data updates
  useEffect(() => {
    setJsonText(JSON.stringify(data, null, 2));
  }, [data]);

  // Clear notification after 4 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handlePublish = (publishedData: Data<UserProps, RootProps>) => {
    localStorage.setItem("puck-landing-page-data", JSON.stringify(publishedData));
    setData(publishedData);
    
    // Log payload to developer console as requested
    console.group("🚀 Puck Visual Builder - Payload Published");
    console.log("Timestamp:", new Date().toISOString());
    console.log("JSON Payload:", publishedData);
    console.groupEnd();

    showNotification("Landing page published successfully! Changes saved to LocalStorage and logged to console.", "success");
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset the landing page? This will replace your current design with the starter template.")) {
      setData(defaultData);
      localStorage.setItem("puck-landing-page-data", JSON.stringify(defaultData));
      showNotification("Reset to the default starter template.", "info");
    }
  };

  const handleLoadCustomJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      if (!parsed.content || !Array.isArray(parsed.content)) {
        throw new Error("Invalid payload: Missing content array.");
      }
      setData(parsed);
      localStorage.setItem("puck-landing-page-data", JSON.stringify(parsed));
      showNotification("Successfully loaded custom JSON config!", "success");
      setActiveTab("editor");
    } catch (e: any) {
      showNotification(`Failed to load JSON: ${e.message || "Invalid syntax"}`, "error");
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showNotification("JSON payload copied to clipboard!", "success");
  };

  const showNotification = (message: string, type: "success" | "error" | "info" = "info") => {
    setNotification({ message, type });
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f3f4f6] font-sans text-slate-800 selection:bg-blue-100">
      {/* Visual Header matching Bento top-bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-6 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-blue-600 rounded-md shadow-sm flex items-center justify-center text-white">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block leading-none">Visual Editor</span>
            <h1 className="text-base font-extrabold text-slate-900 leading-tight">Puck Builder</h1>
          </div>
        </div>

        {/* View Switcher with clean geometric design */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveTab("editor")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === "editor"
                ? "bg-white text-slate-900 shadow-sm border border-slate-200/50"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Editor Mode
          </button>
          <button
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === "preview"
                ? "bg-white text-slate-900 shadow-sm border border-slate-200/50"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Clean Preview
          </button>
          <button
            onClick={() => setActiveTab("json")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === "json"
                ? "bg-white text-slate-900 shadow-sm border border-slate-200/50"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            JSON Config
          </button>
        </div>

        {/* Global Controls with clean Bento button layout */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            title="Reset canvas to default template"
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-rose-600 bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 transition-colors rounded-xl cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            onClick={() => handlePublish(data)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] shadow-sm transition-all rounded-xl cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Publish Layout
          </button>
        </div>
      </header>

      {/* Slide-in Notifications with beautiful bento color theme */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 max-w-md bg-white border border-slate-200 rounded-2xl shadow-xl p-4 animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-xl flex-shrink-0 ${
              notification.type === "success" 
                ? "bg-emerald-50 text-emerald-600" 
                : notification.type === "error"
                ? "bg-rose-50 text-rose-600"
                : "bg-blue-50 text-blue-600"
            }`}>
              {notification.type === "success" ? <Check className="w-4 h-4" /> : <Info className="w-4 h-4" />}
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-slate-900">System Notification</p>
              <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notification.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Workspace Area */}
      <main className="flex-1 flex flex-col min-h-0">
        {activeTab === "editor" && (
          <div className="flex-1 flex flex-col bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm m-4 lg:m-6 min-h-[500px]">
            {/* Editor Hint Banner */}
            <div className="bg-slate-900 text-white px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs border-b border-slate-800">
              <div className="flex items-center gap-2 font-medium">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-slate-300">Welcome to the Live Visual Editor Canvas! Drag components and double click items to modify fields.</span>
              </div>
              <div className="flex items-center gap-1.5 opacity-90">
                <span className="text-slate-400">Auto-persisting to browser state</span>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
              </div>
            </div>

            {/* Puck Editor Container */}
            <div className="flex-1 min-h-0 puck-workspace-wrapper">
              <Puck
                config={config}
                data={data}
                onPublish={handlePublish}
                onChange={(newData) => {
                  setData(newData);
                }}
              />
            </div>
          </div>
        )}

        {activeTab === "preview" && (
          <div className="flex-1 bg-[#f3f4f6] overflow-y-auto px-4 py-8">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden min-h-[600px]">
              {/* Preview Banner */}
              <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Live Read-Only Preview</span>
                </div>
                <button 
                  onClick={() => setActiveTab("editor")}
                  className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 transition-colors"
                >
                  Return to Edit Canvas <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              {/* Render Component */}
              <div className="p-2 sm:p-6 md:p-8 bg-[#f3f4f6]">
                {data.content.length === 0 ? (
                  <div className="py-20 text-center text-slate-400 bg-white rounded-2xl border border-slate-200 m-4">
                    <p className="text-base font-semibold">The canvas is completely empty!</p>
                    <p className="text-xs mt-1">Return to Editor Mode to add content blocks.</p>
                  </div>
                ) : (
                  <Render config={config} data={data} />
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "json" && (
          <div className="flex-1 p-4 lg:p-6 max-w-4xl mx-auto w-full flex flex-col gap-6">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
                <div>
                  <h3 className="text-base font-bold text-slate-900">JSON Blueprint Configuration</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Inspect, copy, or update the raw JSON code representing your layout design.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyJson}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied" : "Copy Payload"}
                  </button>
                </div>
              </div>

              <div className="relative">
                <textarea
                  value={jsonText}
                  onChange={(e) => setJsonText(e.target.value)}
                  rows={20}
                  className="w-full font-mono text-xs bg-slate-950 text-indigo-300 p-5 rounded-2xl border border-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-y leading-relaxed shadow-inner"
                  placeholder="Paste Puck JSON config here..."
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>You can edit the JSON schema directly and load it back into the visual designer.</span>
                </div>
                <button
                  onClick={handleLoadCustomJson}
                  className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Load Custom JSON Config
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
