"use client";
import React, { useEffect, useState, useCallback } from "react";
import { NewsItem } from "./sectionNews.types";
import { toastMessage } from "@src/utils/toastMessage";

const RSS_FEEDS = ["https://g1.globo.com/rss/g1/politica/"];
const MAX_ITEMS = 5;
const REFRESH_INTERVAL = 15 * 60 * 1000;

const SectionNews: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNews = useCallback(async () => {
    try {
      const allNews: NewsItem[] = [];

      for (const feed of RSS_FEEDS) {
        const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(feed)}`;
        const res = await fetch(proxyUrl);
        const text = await res.text();

        const parser = new DOMParser();
        const xml = parser.parseFromString(text, "text/xml");
        const items = xml.querySelectorAll("item");

        items.forEach((item) => {
          const title = item.querySelector("title")?.textContent || "";
          const link = item.querySelector("link")?.textContent || "";
          const pubDate = item.querySelector("pubDate")?.textContent || "";
          const description =
            item.querySelector("description")?.textContent || "";
          const match = description.match(/<img.*?src="(.*?)"/);
          const imageUrl = match ? match[1] : "";

          if (imageUrl) {
            allNews.push({ title, link, imageUrl, pubDate });
          }
        });
      }

      const sorted = allNews.sort(
        (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
      );

      setNews(sorted.slice(0, MAX_ITEMS));
    } catch (err) {
      toastMessage("Erro ao buscar notícias", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchNews]);

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="animate-pulse bg-gray-200 h-40 rounded-xl" />
        <div className="animate-pulse bg-gray-200 h-40 rounded-xl" />
        <div className="animate-pulse bg-gray-200 h-40 rounded-xl" />
      </div>
    );
  }

  return (
    <section className="bg-transparent rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Notícias</h2>

      <div className="flex flex-col gap-6">
        {news.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all"
          >
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="relative w-full aspect-video bg-gray-100 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </a>

            <div className="p-4">
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-900 font-medium text-base hover:text-blue-600 transition-colors"
              >
                {item.title}
              </a>
              <span className="text-xs text-gray-500 mt-1 block">
                {new Date(item.pubDate).toLocaleString("pt-BR", {
                  day: "2-digit",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionNews;
