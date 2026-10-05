"use client";

import React, { useState, useEffect, useRef } from "react";
import AnalyzerResult from "@/features/analyzer/AnalyzerResult";
import RecommendationResult from "./RecommendationResult";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied to clipboard" : "Copy message"}
      title={copied ? "Copied" : "Copy"}
      className="inline-flex items-center justify-center p-1 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer rounded-lg hover:bg-white/10"
    >
      {copied ? (
        <svg
          className="w-3.5 h-3.5 text-emerald-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            d="M5 13l4 4L19 7"
          />
        </svg>
      ) : (
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      )}
    </button>
  );
}

/**
 * Parses inline markdown: **bold**, *italic*, `code`
 */
function parseInlineMarkdown(text) {
  if (!text) return "";

  const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
  const segments = text.split(regex);

  return segments.map((segment, i) => {
    if (
      segment.startsWith("**") &&
      segment.endsWith("**") &&
      segment.length >= 4
    ) {
      return (
        <strong key={i} className="font-semibold text-white">
          {segment.slice(2, -2)}
        </strong>
      );
    }
    if (
      segment.startsWith("*") &&
      segment.endsWith("*") &&
      segment.length >= 2
    ) {
      return (
        <em key={i} className="italic text-slate-200">
          {segment.slice(1, -1)}
        </em>
      );
    }
    if (
      segment.startsWith("`") &&
      segment.endsWith("`") &&
      segment.length >= 2
    ) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-white/10 text-[#ff5379] font-mono text-xs"
        >
          {segment.slice(1, -1)}
        </code>
      );
    }
    return segment;
  });
}

/**
 * Structured Markdown Parser for AI Responses.
 * Properly renders headings, lists, blockquotes, code blocks, and paragraphs.
 */
function MarkdownRenderer({ content }) {
  if (!content) return null;

  const lines = content.split("\n");
  const elements = [];
  let currentList = null;
  let inCodeBlock = false;
  let codeBlockLines = [];

  const flushList = () => {
    if (currentList) {
      if (currentList.type === "ul") {
        elements.push(
          <ul key={`ul-${elements.length}`} className="my-2 space-y-1.5 pl-1">
            {currentList.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a4b] mt-2 flex-shrink-0" />
                <span className="flex-1 leading-relaxed">
                  {parseInlineMarkdown(item)}
                </span>
              </li>
            ))}
          </ul>
        );
      } else if (currentList.type === "ol") {
        elements.push(
          <ol key={`ol-${elements.length}`} className="my-2 space-y-1.5 pl-1">
            {currentList.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-slate-200">
                <span className="text-[#ff2a4b] font-semibold text-xs mt-0.5 flex-shrink-0 font-mono">
                  {idx + 1}.
                </span>
                <span className="flex-1 leading-relaxed">
                  {parseInlineMarkdown(item)}
                </span>
              </li>
            ))}
          </ol>
        );
      }
      currentList = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Code block detection
    if (trimmed.startsWith("```")) {
      if (inCodeBlock) {
        elements.push(
          <pre
            key={`code-${elements.length}`}
            className="my-3 p-3.5 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-slate-200 overflow-x-auto"
          >
            <code>{codeBlockLines.join("\n")}</code>
          </pre>
        );
        codeBlockLines = [];
        inCodeBlock = false;
      } else {
        flushList();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockLines.push(line);
      continue;
    }

    // Empty line
    if (!trimmed) {
      flushList();
      continue;
    }

    // Headings
    if (trimmed.startsWith("### ")) {
      flushList();
      elements.push(
        <h4
          key={`h3-${elements.length}`}
          className="text-[15.5px] font-bold text-white mt-3.5 mb-1.5 tracking-tight"
        >
          {parseInlineMarkdown(trimmed.slice(4))}
        </h4>
      );
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushList();
      elements.push(
        <h3
          key={`h2-${elements.length}`}
          className="text-base font-bold text-white mt-4 mb-2 tracking-tight flex items-center gap-2"
        >
          <span className="w-1 h-4 rounded-full bg-[#ff2a4b]" />
          {parseInlineMarkdown(trimmed.slice(3))}
        </h3>
      );
      continue;
    }
    if (trimmed.startsWith("# ")) {
      flushList();
      elements.push(
        <h2
          key={`h1-${elements.length}`}
          className="text-[17px] font-extrabold text-white mt-4 mb-2 tracking-tight"
        >
          {parseInlineMarkdown(trimmed.slice(2))}
        </h2>
      );
      continue;
    }

    // Unordered list item (- or * or •)
    const ulMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (ulMatch) {
      if (!currentList || currentList.type !== "ul") {
        flushList();
        currentList = { type: "ul", items: [] };
      }
      currentList.items.push(ulMatch[1]);
      continue;
    }

    // Ordered list item (1. or 2.)
    const olMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (olMatch) {
      if (!currentList || currentList.type !== "ol") {
        flushList();
        currentList = { type: "ol", items: [] };
      }
      currentList.items.push(olMatch[1]);
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      flushList();
      elements.push(
        <blockquote
          key={`quote-${elements.length}`}
          className="border-l-2 border-[#ff2a4b] pl-3 py-1 my-2 text-slate-300 italic text-[13.5px]"
        >
          {parseInlineMarkdown(trimmed.slice(2))}
        </blockquote>
      );
      continue;
    }

    // Normal Paragraph
    flushList();
    elements.push(
      <p
        key={`p-${elements.length}`}
        className="my-1.5 leading-relaxed text-[14.5px] sm:text-[15px] text-slate-200"
      >
        {parseInlineMarkdown(trimmed)}
      </p>
    );
  }

  flushList();

  return <div className="space-y-1">{elements}</div>;
}

export default function AssistantChatArea({
  messages = [],
  isResponding = false,
}) {
  const formatTimestamp = (createdAt) => {
    if (!createdAt) return "";
    return new Date(createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {messages.map((message) => {
        const isUser = message.role === "user";

        // If this assistant message contains a structured outfit analysis, embed AnalyzerResult
        if (message.analysis) {
          return (
            <div
              key={message.id || message._id}
              className="flex w-full justify-start animate-in fade-in slide-in-from-bottom-2 duration-200"
            >
              <div className="w-full">
                <AnalyzerResult
                  result={message.analysis.result}
                  imageUrl={message.analysis.imageUrl}
                  className="mt-0 mb-2"
                />
              </div>
            </div>
          );
        }

        // If this assistant message contains a structured outfit recommendation, embed RecommendationResult
        if (message.recommendation) {
          return (
            <div
              key={message.id || message._id}
              className="flex w-full justify-start animate-in fade-in slide-in-from-bottom-2 duration-200"
            >
              <div className="w-full">
                <RecommendationResult
                  result={message.recommendation.result}
                  imageUrl={message.recommendation.imageUrl}
                  className="mt-0 mb-2"
                />
              </div>
            </div>
          );
        }

        return (
          <div
            key={message.id || message._id}
            className={`flex w-full ${isUser ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-200`}
          >
            {/* Message Card */}
            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 shadow-lg backdrop-blur-md transition-all ${
                isUser
                  ? "bg-[#1f1218]/90 border border-[#ff2a4b]/40 text-slate-100 rounded-tr-sm shadow-[0_4px_24px_rgba(0,0,0,0.5),0_0_12px_rgba(255,42,75,0.15)]"
                  : "bg-[#11131c]/90 border border-white/10 text-slate-200 rounded-tl-sm shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
              }`}
            >
              {/* Attached Image (if present) */}
              {message.imageUrl && (
                <div className="mb-3 overflow-hidden rounded-xl border border-white/10 max-w-sm bg-black/40">
                  <img
                    src={message.imageUrl}
                    alt="Attached outfit"
                    className="w-full max-h-72 object-contain bg-black/20"
                  />
                </div>
              )}

              {/* Message Content: Renders Markdown cleanly for assistant, text for user */}
              <div className="text-[14.5px] sm:text-[15px] leading-relaxed break-words">
                {isUser ? (
                  <div className="whitespace-pre-wrap">{message.content}</div>
                ) : (
                  <MarkdownRenderer content={message.content} />
                )}
              </div>

              {/* Message Footer: Timestamp & Copy button */}
              <div className="mt-3 pt-2 border-t border-white/[0.06] flex items-center justify-between gap-4">
                <span className="text-[11px] text-slate-400 font-mono tracking-wider">
                  {formatTimestamp(message.createdAt)}
                </span>
                <CopyButton text={message.content} />
              </div>
            </div>
          </div>
        );
      })}

      {/* Typing / Responding Indicator */}
      {isResponding && (
        <div className="flex items-center justify-start animate-in fade-in duration-200">
          <div className="bg-[#11131c]/90 border border-white/10 rounded-2xl rounded-tl-sm px-4 py-3 shadow-lg flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff2a4b] animate-bounce [animation-delay:-0.3s]" />
            <span className="w-2 h-2 rounded-full bg-[#ff2a4b] animate-bounce [animation-delay:-0.15s]" />
            <span className="w-2 h-2 rounded-full bg-[#ff2a4b] animate-bounce" />
          </div>
        </div>
      )}
    </div>
  );
}
