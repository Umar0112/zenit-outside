import "tiptap-extension-resize-image";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    imageResize: {
      setImage: (options: { src: string; alt?: string; title?: string }) => ReturnType;
    };
  }
}
