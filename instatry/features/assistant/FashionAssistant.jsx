"use client";

import React, { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import AppShell from "@/components/layout/AppShell";
import AssistantSidebar from "./AssistantSidebar";
import AssistantHero from "./AssistantHero";
import AssistantComposer from "./AssistantComposer";
import AssistantChatArea from "./AssistantChatArea";

export default function FashionAssistant() {
  const [selectedMode, setSelectedMode] = useState("chat");
  const [prompt, setPrompt] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const chatScrollRef = useRef(null);

  // Live Convex Subscriptions
  const conversation = useQuery(api.assistant.getMyConversation);
  const rawMessages = useQuery(api.assistant.getMyMessages);
  const messages = rawMessages || [];

  // Live Convex Action & Mutation
  const sendMessageAction = useAction(api.assistantActions.sendMessage);
  const analyzeOutfitForAssistantAction = useAction(
    api.analyzerActions.analyzeOutfitForAssistant
  );
  const recommendOutfitForAssistantAction = useAction(
    api.recommendationActions.recommendOutfitForAssistant
  );
  const generateUploadUrl = useMutation(api.assistant.generateUploadUrl);

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  const handleSelectImage = (file) => {
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setSelectedImage({ file, previewUrl });
    setErrorMessage(null);
  };

  const handleRemoveImage = () => {
    if (selectedImage?.previewUrl) {
      URL.revokeObjectURL(selectedImage.previewUrl);
    }
    setSelectedImage(null);
  };

  useEffect(() => {
    return () => {
      if (selectedImage?.previewUrl) {
        URL.revokeObjectURL(selectedImage.previewUrl);
      }
    };
  }, [selectedImage]);

  // Lock viewport: disable body-level scrollbar while on the Assistant route
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Smooth auto-scroll solely within the fixed chat card container
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages.length, isSending]);

  const handleSubmit = async () => {
    if (isSending) return;
    const trimmedPrompt = prompt.trim();

    // 1. Strict Validation by Mode
    if (selectedMode === "analyze") {
      if (!selectedImage) {
        if (!trimmedPrompt) {
          // Case 1: No image + no text
          setErrorMessage("Please attach an image to analyze your outfit.");
        } else {
          // Case 2: No image + text prompt
          setErrorMessage(
            "Analyze mode requires an image. Please attach an outfit photo before sending."
          );
        }
        return;
      }
    } else if (selectedMode === "recommend") {
      if (!trimmedPrompt && !selectedImage) {
        // Case D: No image + no prompt
        setErrorMessage(
          "Please attach an image or tell me what you'd like outfit recommendations for."
        );
        return;
      }
    } else {
      // Chat mode validation: Requires text prompt or image
      if (!trimmedPrompt && !selectedImage) {
        return;
      }
    }

    setIsSending(true);
    setErrorMessage(null);

    const requestId = crypto.randomUUID();
    let storageId = undefined;

    try {
      // 2. Upload attached image to Convex Storage if selected
      if (selectedImage?.file) {
        const uploadUrl = await generateUploadUrl();
        const uploadResponse = await fetch(uploadUrl, {
          method: "POST",
          headers: {
            "Content-Type": selectedImage.file.type || "image/jpeg",
          },
          body: selectedImage.file,
        });

        if (!uploadResponse.ok) {
          throw new Error("Failed to upload image attachment to secure storage.");
        }

        const uploadData = await uploadResponse.json();
        storageId = uploadData.storageId;
      }

      // 3. Dispatch Action based on active mode
      let result;
      if (selectedMode === "analyze") {
        result = await analyzeOutfitForAssistantAction({
          storageId,
          userPrompt: trimmedPrompt || undefined,
          requestId,
        });
      } else if (selectedMode === "recommend") {
        result = await recommendOutfitForAssistantAction({
          storageId,
          userPrompt: trimmedPrompt || undefined,
          requestId,
        });
      } else {
        result = await sendMessageAction({
          content: trimmedPrompt,
          storageId,
          requestId,
        });
      }

      if (result && result.success) {
        // Clear input and attachment upon successful persistence
        setPrompt("");
        handleRemoveImage();
      } else if (result && result.error) {
        setErrorMessage(result.error);
      }
    } catch (err) {
      console.error("Assistant submission error:", err);
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to process request. Please try again.";
      setErrorMessage(msg);
    } finally {
      setIsSending(false);
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <AppShell showBottomNav={false} fullWidth={true}>
      <div className="flex flex-1 w-full h-full min-h-0 overflow-hidden relative">
        {/* 1. Left Navigation Sidebar: Fixed on the left, full height */}
        <AssistantSidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleSidebar}
        />

        {/* 2. Main Right Workspace: Fixed area between sidebar and viewport edges */}
        <div className="flex-1 h-full min-h-0 relative overflow-hidden min-w-0">
          {/* Error Banner */}
          {errorMessage && (
            <div className="absolute top-3 left-6 right-6 max-w-3xl mx-auto z-40">
              <div className="bg-red-950/90 border border-red-500/50 text-red-200 text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-lg flex items-center justify-between gap-3 animate-in fade-in duration-200 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-red-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{errorMessage}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setErrorMessage(null)}
                  className="text-red-300 hover:text-white text-xs font-semibold underline ml-2 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {/* 3. FIXED CHAT CARD (Matches Reference "4 Chat screen.png") - Exactly locked in space via absolute inset */}
          <div className="absolute inset-3 sm:inset-4 md:inset-5 rounded-3xl bg-[#180a11]/60 border border-[#ff2a4b]/20 shadow-[0_8px_32px_rgba(0,0,0,0.6),inset_0_0_24px_rgba(255,42,75,0.05)] backdrop-blur-xl overflow-hidden flex flex-col">
            
            {/* Scrollable Message Feed: strictly constrained to 100% of the fixed card */}
            <div
              ref={chatScrollRef}
              className="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-8 flex flex-col"
            >
              {hasMessages ? (
                <>
                  <AssistantChatArea
                    messages={messages}
                    isResponding={isSending}
                  />
                  {/* Invisible reserved bottom spacer equal to floating composer height + safety gap */}
                  <div
                    className="h-32 sm:h-36 w-full flex-shrink-0 pointer-events-none"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto w-full my-auto py-8 sm:py-12">
                  <AssistantHero />
                </div>
              )}
            </div>

            {/* Floating Chat Input Box: Pinned at bottom center of the fixed card */}
            <div className="absolute bottom-4 left-0 right-0 px-4 pointer-events-none z-30 flex justify-center">
              <div className="w-full max-w-4xl pointer-events-auto">
                <AssistantComposer
                  prompt={prompt}
                  onPromptChange={setPrompt}
                  selectedImage={selectedImage}
                  onSelectImage={handleSelectImage}
                  onRemoveImage={handleRemoveImage}
                  selectedMode={selectedMode}
                  onSelectMode={setSelectedMode}
                  onSubmit={handleSubmit}
                  isSending={isSending}
                  className="mt-0"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </AppShell>
  );
}
