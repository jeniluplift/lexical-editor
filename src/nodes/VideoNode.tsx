import type {NodeKey, EditorConfig, LexicalNode, SerializedLexicalNode, Spread} from 'lexical';
import {DecoratorNode} from 'lexical';
import * as React from 'react';

type VideoPayload = {
  src: string;
  width?: number;
  height?: number;
  controls?: boolean;
  key?: NodeKey;
};

type SerializedVideoNode = Spread<VideoPayload & { type: 'video' }, SerializedLexicalNode>;

export class VideoNode extends DecoratorNode<React.ReactNode> {
  __src: string;
  __width: number;
  __height: number;
  __controls: boolean;

  static getType(): string {
    return "video";
  }

  static clone(node: VideoNode): VideoNode {
    return new VideoNode(
      node.__src,
      node.__width,
      node.__height,
      node.__controls,
      node.__key
    );
  }

  constructor(
    src: string,
    width?: number,
    height?: number,
    controls?: boolean,
    key?: NodeKey
  ) {
    super(key);
    this.__src = src;
    this.__width = width || 320;
    this.__height = height || 180;
    this.__controls = controls !== false;
  }

  static importJSON(serializedNode: SerializedVideoNode): VideoNode {
    const { src, width, height, controls } = serializedNode;
    return $createVideoNode({
      src,
      width,
      height,
      controls,
    });
  }

  exportJSON(): SerializedVideoNode {
    return {
      src: this.__src,
      width: this.__width,
      height: this.__height,
      controls: this.__controls,
      type: "video" as const,
      version: 1,
    };
  }

  exportDOM(): { element: HTMLElement } {
    const element = document.createElement('video');
    element.setAttribute('src', this.__src);
    element.setAttribute('width', this.__width.toString());
    element.setAttribute('height', this.__height.toString());
    if (this.__controls) {
      element.setAttribute('controls', '');
    }
    return { element };
  }

  createDOM(config: EditorConfig): HTMLElement {
    const div = document.createElement("div");
    const className = config.theme.video || "";
    if (className) {
      div.className = className;
    }
    return div;
  }

  updateDOM(_prevNode: VideoNode, _dom: HTMLElement): boolean {
    // Always return true to force a re-render of the video element
    // when any of these properties change
    return true;
  }

  decorate(): React.ReactNode {
    return React.createElement(
      "div",
      {
        className: "video-container",
        style: {
          display: "inline-block",
          maxWidth: "100%",
          margin: "10px 0",
          lineHeight: 0, // Prevent extra space below the video
        },
      },
      React.createElement("video", {
        src: this.__src,
        width: this.__width,
        height: this.__height,
        controls: this.__controls,
        style: {
          maxWidth: "100%",
          borderRadius: "4px",
          display: "block", // Ensure no extra space
        },
      })
    );
  }
}

export function $createVideoNode({
  src,
  width = 320,
  height = 180,
  controls = true,
  key,
}: VideoPayload): VideoNode {
  return new VideoNode(src, width, height, controls, key);
}

export function $isVideoNode(
  node: LexicalNode | null | undefined,
): node is VideoNode {
  return node instanceof VideoNode;
}
