import classNames from "classnames";
import React from "react";
import { ArticleList, PopularTags } from "../components";
import { useAuth } from "../hooks";
import "../css/Home.css";

const initialFilters = { tag: "", offset: null, feed: false };

function Home() {
  const { isAuth } = useAuth();
  const [filters, setFilters] = React.useState({
    ...initialFilters,
    feed: isAuth,
  });
  const [selectedTags, setSelectedTags] = React.useState([]);
  const isFirstRender = React.useRef(true);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (selectedTags.length > 0) {
      setFilters({
        ...initialFilters,
        feed: false,
        tag: selectedTags,
      });
    } else {
      setFilters({
        ...initialFilters,
        feed: isAuth,
      });
    }
  }, [selectedTags, isAuth]);

  function onFeedClick() {
    setSelectedTags([]);
    setFilters({ ...initialFilters, feed: true });
  }

  function onGlobalFeedClick() {
    setSelectedTags([]);
    setFilters({ ...initialFilters, feed: false });
  }

  return (
    <div className="home-page">
      <section className="bg-dark hero-section text-white text-center py-5">
        <div className="container px-3 px-sm-4">
          <h1 className="display-4 display-md-2 logo-font mb-3 typing">
            Journey-Compass
          </h1>
          <p className="lead lead-responsive">A place to share your journey.</p>
        </div>
      </section>

      <section className="container-fluid py-5">
        <div className="container">
          <div className="row gx-5 gy-4">
            <div className="col-12 col-lg-4 order-1 order-lg-2">
              <div className="card p-3 shadow-sm border-0">
                <PopularTags
                  selectedTags={selectedTags}
                  setSelectedTags={setSelectedTags}
                />
              </div>
            </div>

            <div className="col-12 col-lg-8 order-2 order-lg-1">
              <div className="mb-3">
                <ul className="nav nav-pills feed-toggle gap-2">
                  {isAuth && (
                    <li className="nav-item">
                      <button
                        type="button"
                        onClick={onFeedClick}
                        className={classNames("nav-link", {
                          active: filters.feed && selectedTags.length === 0,
                        })}
                      >
                        Your Feed
                      </button>
                    </li>
                  )}
                  {selectedTags.length > 0 && (
                    <li className="nav-item">
                      <span className="nav-link active">
                        #{selectedTags.join(", #")}
                      </span>
                    </li>
                  )}
                </ul>
              </div>
              <div className="card p-3 shadow-sm border-0">
                <ArticleList filters={filters} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
