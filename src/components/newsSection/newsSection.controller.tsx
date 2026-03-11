import { useEffect, useState } from "react";
// @ts-ignore
import Parser from "rss-parser/dist/rss-parser.min.js";
import { INewsItem } from "./newsSection.types";
import { toastMessage } from "@src/utils/toastMessage";

export const useNewsSectionController = () => {
   const parser = new Parser();
   const [news, setNews] = useState<INewsItem[]>([]);
   const [loading, setLoading] = useState(true);

   const CORS_PROXY = "https://api.allorigins.win/raw?url=";
   const FEED_URL = "https://g1.globo.com/rss/g1/politica/";

   const fetchNews = async () => {
      try {
         setLoading(true);
         const feed = await parser.parseURL(`${FEED_URL}`);
         const items: INewsItem[] = feed.items.slice(0, 5).map((item: any) => {
            const description = item.content || "";
            const imageUrlMatch = description.match(/<img src="([^"]+)"/);
            return {
               title: item.title ?? "",
               link: item.link ?? "",
               pubDate: item.pubDate ?? "",
               imageUrl: imageUrlMatch ? imageUrlMatch[1] : undefined,
            };
         });
         setNews(items);
      } catch (error) {
         toastMessage("Erro ao buscar notícias", "error");
      } finally {
         setLoading(false);
      }
   };

   useEffect(() => {
      return () => {
         fetchNews();
      };
   }, []);

   return { news, loading };
};
