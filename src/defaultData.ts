import { Data } from "@measured/puck";
import { UserProps, RootProps } from "./puck.config";

export const defaultData: Data<UserProps, RootProps> = {
  content: [
    {
      type: "Hero",
      props: {
        id: "Hero-default",
        title: "Build stunning landing pages visually",
        description: "The interactive visual editor that fits directly into your React application. Drag, drop, customize, and publish beautiful responsive components instantly.",
        buttonText: "Start Designing",
        buttonLink: "#builder",
        align: "center",
      },
    },
    {
      type: "FeaturesGrid",
      props: {
        id: "FeaturesGrid-default",
        items: [
          {
            title: "Extremely Fast",
            description: "Built on modern frameworks ensuring maximum loading performance and SEO optimization.",
            icon: "zap",
          },
          {
            title: "Highly Secure",
            description: "Enterprise-grade data encryption to store and load your layout files.",
            icon: "shield",
          },
          {
            title: "Tailwind Styled",
            description: "Every component is styled beautifully using utility classes, matching your design system.",
            icon: "sparkles",
          },
        ],
      },
    },
    {
      type: "TextBlock",
      props: {
        id: "TextBlock-default",
        content: "Our landing page builder is designed to empower anyone to build a high-converting web page in minutes.\n\nYou do not need to write a single line of code to modify headers, rearrange feature grids, or change button destination links. Puck handles the serialization seamlessly and stores your progress instantly in the browser.",
      },
    },
    {
      type: "CTA",
      props: {
        id: "CTA-default",
        heading: "Ready to take your project to the next level?",
        buttonText: "Join Now",
        backgroundColor: "blue",
      },
    },
  ],
  root: {
    title: "My Visual Landing Page",
  },
};
