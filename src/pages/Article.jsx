import React, { useEffect, useState } from "react";
import { ArticleComments, ArticleMeta } from "../components";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../css/Article.css";
import ReactMarkdown from "react-markdown";

function Article() {
  const [article, setArticle] = useState({});
  const { slug } = useParams();
  const token = localStorage.getItem("jwtToken");

  const getArticleBySlug = async (slug) => {
    try {
      const { data } = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/articles/${slug}`,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        },
      );

      setArticle(data.article);
    } catch (error) {
      console.error("Error fetching article:", error);
    }
  };

  useEffect(() => {
    if (!slug) return;
    getArticleBySlug(slug);
  }, [slug]);

  return (
    <div className="article-page">
      <div className="banner bg-dark text-white text-center py-5 hero-section">
        <div className="container px-3 px-sm-4">
          <h1 className="display-4 logo-font mb-3">{article?.title}</h1>

          <ArticleMeta
            author={article?.author}
            createdAt={article?.createdAt}
          />
        </div>
      </div>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-11 col-lg-9">
            <article className="article-content mb-5">
              <div className="article-description">
                <ReactMarkdown>{article.description || ""}</ReactMarkdown>
              </div>

              <div className="article-body">
                <ReactMarkdown>{article.body || ""}</ReactMarkdown>
              </div>
            </article>

            <div className="mb-5">
              <ArticleMeta
                author={article?.author}
                createdAt={article?.createdAt}
              />
            </div>

            <div className="row justify-content-center">
              <div className="col-12 col-md-11 col-lg-10">
                <div className="card shadow-sm border-0 p-3">
                  <ArticleComments slug={slug} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Article;
