import React from "react";
import { useNewsSectionController } from "./newsSection.controller";
import { NewsSectionView } from "./newsSection.view";

export const NewsSection = () => {
   const controller = useNewsSectionController();
   return <NewsSectionView {...controller} />;
};
