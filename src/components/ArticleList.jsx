import React from "react";
import { isEmpty } from "lodash-es";
import { useArticlesQuery } from "../hooks";
import ArticlePreview from "./ArticlePreview";
import "../css/ArticleList.css";

function ArticleSkeleton() {
  return (
    <div className="article-skeleton card p-3">
      <div className="d-flex gap-3 align-items-center mb-3">
        <div className="skeleton-avatar skeleton-shimmer" />
        <div className="flex-grow-1">
          <div className="skeleton-line skeleton-shimmer w-25 mb-2" />
          <div className="skeleton-line skeleton-shimmer w-50" />
        </div>
      </div>

      <div className="skeleton-line skeleton-shimmer w-75 mb-3" />
      <div className="skeleton-line skeleton-shimmer w-100 mb-2" />
      <div className="skeleton-line skeleton-shimmer w-100 mb-2" />
      <div className="skeleton-line skeleton-shimmer w-50 mb-3" />

      <div className="d-flex justify-content-between align-items-center">
        <div className="skeleton-line skeleton-shimmer w-25" />
        <div className="skeleton-line skeleton-shimmer w-25" />
      </div>
    </div>
  );
}

function ArticleList({ filters }) {
  const { tag, feed } = filters;

  const { isArticlesLoading, articles, ArticlesError } = useArticlesQuery({
    tag,
    feed,
  });

  if (isArticlesLoading) {
    return (
      <div className="article-skeleton-list">
        {Array.from({ length: 3 }).map((_, index) => (
          <ArticleSkeleton key={index} />
        ))}
        <div className="article-loading-status">
          <span className="article-loading-spinner" />
          <span>Finding interesting stories for you</span>
          <span className="article-loading-dots">
            <span />
            <span />
            <span />
          </span>
        </div>
      </div>
    );
  }

  if (ArticlesError) {
    const status = ArticlesError?.response?.status;

    if (status === 401) {
      return (
        <div className="text-center py-4 text-muted">
          <p>Please login to access these articles.</p>
        </div>
      );
    }

    return (
      <div className="text-center py-4 text-muted">
        <p>
          {ArticlesError?.response
            ? "Unable to load articles. Please try again later."
            : "The server is waking up or temporarily unavailable. Please wait a moment."}
        </p>
      </div>
    );
  }

  if (isEmpty(articles)) {
    return (
      <div className="text-center py-4 text-muted">
        <p>No articles found.</p>
      </div>
    );
  }

  return (
    <div className="row gy-4">
      {articles.map((article) => (
        <div key={article.slug} className="col-12">
          <ArticlePreview article={article} />
        </div>
      ))}
    </div>
  );
}

export default ArticleList;
