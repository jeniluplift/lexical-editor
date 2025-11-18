"use client";

import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $insertNodes } from "lexical";
import { $createVideoNode } from "../../nodes/VideoNode";
import { useRef } from "react";
import { Video } from "lucide-react";

export default function VideoUploadButton() {
  const [editor] = useLexicalComposerContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    if (file) {
      const url = URL.createObjectURL(file);
      editor.update(() => {
        $insertNodes([
          $createVideoNode({
            src: url,
            width: 600,
            height: 340,
            controls: true,
          }),
        ]);
      });
    }
    // Reset the input value to allow selecting the same file again
    if (e.target) {
      e.target.value = "";
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={handleButtonClick}
        className="toolbar-item spaced w-full text-[#777]"
        aria-label="Insert video"
        title="Insert video"
        type="button"
      >
        <Video className="w-6" />&nbsp; Video Upload
      </button>
      <input
        type="file"
        ref={fileInputRef}
        accept="video/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
    </div>
  );
}