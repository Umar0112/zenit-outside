import { useState } from "react";
import { Eye, Code, Copy, Check, Download } from "lucide-react";

interface HtmlPreviewProps {
  html: string;
}

const HtmlPreview = ({ html }: HtmlPreviewProps) => {
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");
  const [copied, setCopied] = useState(false);

  const fullHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 20px; color: #333; line-height: 1.6; }
    img { max-width: 100%; }
    a { color: #e88a3a; }
  </style>
</head>
<body>
${html}
</body>
</html>`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([fullHtml], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "email-template.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-2 md:p-3 border-b border-border bg-card gap-2">
        <div className="flex items-center gap-1 bg-secondary rounded-lg p-0.5">
          <button
            onClick={() => setViewMode("preview")}
            className={`flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === "preview"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Eye size={14} />
            <span className="hidden sm:inline">Preview</span>
          </button>
          <button
            onClick={() => setViewMode("code")}
            className={`flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              viewMode === "code"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Code size={14} />
            <span className="hidden sm:inline">HTML</span>
          </button>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
            <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {viewMode === "preview" ? (
          <div className="p-3 md:p-4">
            <div
              className="bg-white rounded-lg p-4 md:p-6 mx-auto max-w-[600px] shadow-lg"
              style={{ color: "#333" }}
            >
              <div dangerouslySetInnerHTML={{ __html: html }} />
            </div>
          </div>
        ) : (
          <pre className="p-3 md:p-4 text-xs md:text-sm text-secondary-foreground font-mono whitespace-pre-wrap break-all">
            {fullHtml}
          </pre>
        )}
      </div>
    </div>
  );
};

export default HtmlPreview;
