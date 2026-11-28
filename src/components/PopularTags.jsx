import React from "react";
import { useTagsQuery } from "../hooks";
import "../css/PopularTags.css";

function PopularTagsSkeleton() {
  return (
    <div className="popular-tags-skeleton">
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className="popular-tag-skeleton-pill"
          style={{ width: `${55 + (index % 4) * 15}px` }}
        />
      ))}
    </div>
  );
}

function PopularTags({ selectedTags, setSelectedTags }) {
  const { isTagsLoading, tags } = useTagsQuery();

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const clearFilters = () => {
    setSelectedTags([]);
  };

  return (
    <div className="popular-tags-container p-4 rounded-4 shadow-sm">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h5 className="fw-bold mb-0 text-gradient">🔥 Popular Tags</h5>

        {selectedTags.length > 0 && (
          <button
            className="btn btn-sm btn-outline-danger popular-tags-clear"
            onClick={clearFilters}
          >
            Clear filters
          </button>
        )}
      </div>

      {isTagsLoading ? (
        <PopularTagsSkeleton />
      ) : tags?.tags?.length > 0 ? (
        <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-md-start">
          {tags.tags.map((tag) => {
            const isSelected = selectedTags.includes(tag);

            return (
              <button
                key={tag}
                type="button"
                className={`popular-tag-pill ${isSelected ? "selected" : ""}`}
                aria-pressed={isSelected}
                onClick={() => toggleTag(tag)}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-muted text-center mb-0">
          No popular tags available.
        </p>
      )}
    </div>
  );
}

export default PopularTags;
