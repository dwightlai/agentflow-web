import type { TFunction } from "i18next";

export type Capability = {
  slug: string;
  name: string;
  summary: string;
  proof: string;
  image: string;
  index: string;
};

export type Solution = {
  name: string;
  audience: string;
  summary: string;
  outcome: string;
  secondary?: boolean;
};

export type TechnologyGroup = {
  label: string;
  items: string[];
};

export function getCapabilities(t: TFunction<"marketing">): Capability[] {
  return t("content.capabilities", { returnObjects: true }) as Capability[];
}

export function getSolutions(t: TFunction<"marketing">): Solution[] {
  return t("content.solutions", { returnObjects: true }) as Solution[];
}

export function getTechnologyGroups(t: TFunction<"marketing">): TechnologyGroup[] {
  return t("content.technologyGroups", { returnObjects: true }) as TechnologyGroup[];
}
