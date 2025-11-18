import { $createVideoNode } from "@/src/nodes/VideoNode";
import { $insertNodes, LexicalEditor } from "lexical";

export function VideoPlugin() {
  // No need to register nodes here as they should be registered during editor configuration
  return null;
}

// Export the video node and related functions

export const INSERT_VIDEO_COMMAND = "insert-video";

// This function can be used to insert a video programmatically
export function insertVideo(
  editor: LexicalEditor,
  payload: {
    src: string;
    width?: number;
    height?: number;
    controls?: boolean;
  }
) {
  editor.update(() => {
    const videoNode = $createVideoNode(payload);
    $insertNodes([videoNode]);
  });
}
