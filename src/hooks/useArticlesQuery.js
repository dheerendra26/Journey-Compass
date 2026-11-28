import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { warmUpBackend } from "../utils/coldStarts";

const getAllArticles = async ({ tag = [], feed = false }) => {
  await warmUpBackend();

  const token = localStorage.getItem("jwtToken");
  const params = {};

  if (tag.length > 0) {
    params.tags = tag;
  }

  if (feed) {
    params.feed = true;
  }

  const { data } = await axios.get(
    `${import.meta.env.VITE_BACKEND_URL}/api/articles/feed`,
    {
      params,
      headers: {
        Authorization: `Token ${token}`,
      },
    },
  );

  return data;
};

function useArticlesQuery(filters) {
  const {
    isLoading: isArticlesLoading,
    data: articles,
    error: ArticlesError,
    refetch,
  } = useQuery({
    queryKey: ["articles", filters],
    queryFn: () => getAllArticles(filters),
    refetchOnWindowFocus: true,
    staleTime: 0,
    gcTime: 0,
    retry: (failureCount, error) => {
      const status = error?.response?.status;

      if (status && status < 500) {
        return false;
      }

      return failureCount < 3;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 8000),
  });

  return {
    isArticlesLoading,
    articles,
    ArticlesError,
    refetch,
  };
}

export default useArticlesQuery;
