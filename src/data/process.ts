import { ClipboardList, Network, Blocks, Rocket } from "lucide-react";
import type { ProcessStep } from "@/types";

/**
 * How a project runs end to end. Aimed at freelance enquiries — it answers
 * "what is it like to work with you?" before anyone has to ask.
 */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover & Scope",
    description:
      "We agree on what the product must do, who it is for and what success looks like — then I turn that into a scoped, estimated plan before a line of code is written.",
    icon: ClipboardList,
    accent: "accent",
  },
  {
    step: "02",
    title: "Architect the Data",
    description:
      "Schemas, API contracts and access rules come first. Getting the data model right early is what keeps features cheap to add six months later.",
    icon: Network,
    accent: "secondary",
  },
  {
    step: "03",
    title: "Build in Slices",
    description:
      "Working, reviewable slices instead of a big-bang reveal — UI and API shipped together, so you can click through real progress every week.",
    icon: Blocks,
    accent: "accent",
  },
  {
    step: "04",
    title: "Ship & Iterate",
    description:
      "Deploy, watch real usage, fix what the data says is wrong. Clean handover with documentation so the codebase outlives the engagement.",
    icon: Rocket,
    accent: "secondary",
  },
];
