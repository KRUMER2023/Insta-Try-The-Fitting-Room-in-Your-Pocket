export const EDITORIAL_ASSETS = {
  heroVisual:
    "https://lh3.googleusercontent.com/aida/AEtjO1U7fvRkO2oofPtuXyUQuTUdPkjRS1WKntLkdaZU7IClvbAuVpiWPjE0syNW0_gPK9bA7K_NmxW0iAeglF765Kw3SsUcLDRdl9JqlEmUFh8aoGAoPog4BVPtYyetcIuLUTKpjtR744yXPKsMGeKXUJGKEUSqtRsBn1DYidrZ5oJFQHzB6N5-zF-dsFQFTOueIRHJhiQF5g-l4xggxniMt8lL3E28voMLEq5-vgPOpxDnq7R5pO3OURQs0nM",
  previewThumbnail:
    "https://lh3.googleusercontent.com/aida/AEtjO1U7fvRkO2oofPtuXyUQuTUdPkjRS1WKntLkdaZU7IClvbAuVpiWPjE0syNW0_gPK9bA7K_NmxW0iAeglF765Kw3SsUcLDRdl9JqlEmUFh8aoGAoPog4BVPtYyetcIuLUTKpjtR744yXPKsMGeKXUJGKEUSqtRsBn1DYidrZ5oJFQHzB6N5-zF-dsFQFTOueIRHJhiQF5g-l4xggxniMt8lL3E28voMLEq5-vgPOpxDnq7R5pO3OURQs0nM",
  exampleResultThumbnail:
    "https://lh3.googleusercontent.com/aida/AEtjO1U7fvRkO2oofPtuXyUQuTUdPkjRS1WKntLkdaZU7IClvbAuVpiWPjE0syNW0_gPK9bA7K_NmxW0iAeglF765Kw3SsUcLDRdl9JqlEmUFh8aoGAoPog4BVPtYyetcIuLUTKpjtR744yXPKsMGeKXUJGKEUSqtRsBn1DYidrZ5oJFQHzB6N5-zF-dsFQFTOueIRHJhiQF5g-l4xggxniMt8lL3E28voMLEq5-vgPOpxDnq7R5pO3OURQs0nM",
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Upload your outfit image",
    description: "Add a clear photo of your outfit.",
  },
  {
    step: 2,
    title: "Usage limit check",
    description: "We'll verify your available credits.",
  },
  {
    step: 3,
    title: "Gemini Vision analysis",
    description: "Our AI analyzes your outfit using advanced vision models.",
  },
  {
    step: 4,
    title: "Get structured results",
    description: "Receive detailed fashion insights in a clean, easy-to-read format.",
  },
  {
    step: 5,
    title: "Save & explore",
    description: "Save your analysis and view it in your history anytime.",
  },
];

export const ANALYZER_FEATURES = [
  {
    id: "feature-1",
    icon: "diamond",
    title: "Overall Score & Assessment",
    description: "Get your outfit score and quick verdict.",
  },
  {
    id: "feature-2",
    icon: "bag",
    title: "Clothing Items",
    description: "Detected items, types, footwear & accessories.",
  },
  {
    id: "feature-3",
    icon: "swatch",
    title: "Colors",
    description: "Dominant colors, combinations & coordination.",
  },
  {
    id: "feature-4",
    icon: "style",
    title: "Style",
    description: "Casual, formal, streetwear, minimal and more.",
  },
  {
    id: "feature-5",
    icon: "tag",
    title: "Strengths",
    description: "What works well in your outfit.",
  },
  {
    id: "feature-6",
    icon: "lightbulb",
    title: "Improvements",
    description: "What could be better, (e.g., fit, accessories, layering).",
  },
  {
    id: "feature-7",
    icon: "alert",
    title: "Suitable Occasions",
    description: "Where you can wear this outfit.",
  },
  {
    id: "feature-8",
    icon: "sparkle",
    title: "Styling Suggestions",
    description: "Actionable tips to level up your look.",
  },
];

export const EXAMPLE_ANALYSIS_DATA = {
  score: 82,
  maxScore: 100,
  scoreLabel: "OUTFIT SCORE",
  style: "Casual / Minimal",
  colors: [
    { name: "Black", dotClass: "bg-black border border-white/20" },
    { name: "White", dotClass: "bg-white" },
    { name: "Grey", dotClass: "bg-gray-500" },
  ],
  clothingItems: "Top, Jeans, Sneakers, Bag",
  whatWorks: [
    "Good color coordination",
    "Balanced silhouette",
    "Sneakers complement the outfit",
  ],
  improvements: [
    "Add a subtle accessory",
    "Consider a slightly different fit",
  ],
  suitableFor: [
    "College",
    "Casual outing",
    "Everyday wear",
  ],
  suggestions: [
    "Try a minimal watch",
    "Consider a lighter outer layer",
  ],
};
