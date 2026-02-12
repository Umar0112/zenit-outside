import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import ImageResize from "tiptap-extension-resize-image";
import Link from "@tiptap/extension-link";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import EditorToolbar from "./EditorToolbar";
import HtmlPreview from "./HtmlPreview";
import { useState, useCallback } from "react";
import { PanelLeftClose, PanelLeftOpen, Pencil, Eye } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const defaultContent = `
<h1>Welcome to Our Newsletter</h1>
<p>Hi there! 👋</p>
<p>Thank you for subscribing to our newsletter. We're excited to have you on board.</p>
<h2>What's New</h2>
<p>Here are some highlights from this month:</p>
<ul>
  <li>New product launch coming soon</li>
  <li>Exclusive subscriber discounts</li>
  <li>Community events and updates</li>
</ul>
<blockquote>
  "The best way to predict the future is to create it." — Peter Drucker
</blockquote>
<p>Stay tuned for more updates!</p>
<p>Best regards,<br>The Team</p>
`;

const EmailTemplateEditor = () => {
  const isMobile = useIsMobile();
  const [showPreview, setShowPreview] = useState(true);
  const [mobileTab, setMobileTab] = useState<"editor" | "preview">("editor");
  const [html, setHtml] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      ImageResize.configure({ inline: false }),
      Link.configure({ openOnClick: false }),
    ],
    content: defaultContent,
    // onUpdate: ({ editor }) => {
    //   setHtml(editor.getHTML());
    // },
    onCreate: ({ editor }) => {
      setHtml(editor.getHTML());
    },
  });

  const handleImageUpload = useCallback((file: File) => {
    if (!editor) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      editor.chain().focus().setImage({ src: base64 }).run();
    };
    reader.readAsDataURL(file);
  }, [editor]);
const saveEmailTemplate = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const body = {
      name: "html test",
     html: editor.getHTML(),
    };

    const res = await fetch("https://zenit.sixlogs.io/api/mailchimp/templates", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // token added here
    },
    body: JSON.stringify(body),
  });

    const data = await res.json();

    console.log("Template saved:", data);
   setHtml(editor.getHTML());

    // ✅ Show preview panel
    setShowPreview(true);
    // toast({
    //   title: "Success",
    //   description: "Email template saved successfully!",
    // });

  } catch (error) {
    console.error("Failed to create template:", error);

    // toast({
    //   title: "Error",
    //   description: "Something went wrong!",
    // });
  }
};

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" className="text-primary shrink-0">
            <path d="M14 2L16.5 9.5L24 7L19 14L24 21L16.5 18.5L14 26L11.5 18.5L4 21L9 14L4 7L11.5 9.5L14 2Z" fill="currentColor" opacity="0.9"/>
            <path d="M14 6L15.5 11L20 9.5L17 14L20 18.5L15.5 17L14 22L12.5 17L8 18.5L11 14L8 9.5L12.5 11L14 6Z" fill="currentColor"/>
          </svg>
          <h1 className="text-base md:text-lg font-semibold text-foreground truncate">Email Template Editor</h1>
        </div>

        {/* Desktop: toggle preview panel */}
        {!isMobile && (
          <button
            onClick={() => setShowPreview(!showPreview)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            {showPreview ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
            {showPreview ? "Hide Preview" : "Show Preview"}
          </button>
        )}

        {/* Mobile: tab switcher */}
        {isMobile && (
          <div className="flex items-center gap-1 bg-secondary rounded-lg p-0.5">
            <button
              onClick={() => setMobileTab("editor")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                mobileTab === "editor"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <Pencil size={14} />
              Edit
            </button>
            <button
              onClick={() => setMobileTab("preview")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                mobileTab === "preview"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <Eye size={14} />
              Preview
            </button>
          </div>
        )}
      </header>

      {/* Editor + Preview */}
      <div className="flex flex-1 overflow-hidden">
        {/* Editor Panel */}
        {(!isMobile || mobileTab === "editor") && (
          <div className={`flex flex-col ${isMobile ? "w-full" : showPreview ? "w-1/2 border-r border-border" : "w-full"} transition-all`}>
            <EditorToolbar editor={editor} onImageUpload={handleImageUpload} />
            <div className="flex-1 overflow-auto bg-muted/30">
              <EditorContent editor={editor} />
                <button className="bg-primary text-primary-foreground rounded-md px-3 py-2 mx-5" onClick={saveEmailTemplate}>Save Template</button>
            </div>
          </div>
        )}

        {/* Preview Panel */}
        {(!isMobile ? showPreview : mobileTab === "preview") && (
          <div className={`${isMobile ? "w-full" : "w-1/2"} flex flex-col bg-background`}>
            <HtmlPreview html={html} />
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailTemplateEditor;
