import { Form, Formik, Field } from "formik";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { FormErrors, TagsInput } from "../components";
import useCreateArticle from "../hooks/useCreateArticle";
import "../css/Editor.css";
import { useState } from "react";
import ToastMessage from "../components/ToastMessage";

function Editor() {
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const handleAction = () => {
    setToast({
      show: true,
      message: "Article saved successfully!",
      type: "success",
    });
  };

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { isCreating, createArticle } = useCreateArticle();

  async function onSubmit(values, { setErrors }) {
    try {
      createArticle({ values });
      handleAction();
      queryClient.invalidateQueries(["/articles"]);

      setTimeout(() => {
        setToast({
          show: false,
          message: "",
          type: "success",
        });
        navigate("/blogs");
      }, 3000);
    } catch (error) {
      console.log("Error in Editor.jsx", error);

      setToast({
        show: true,
        message: "Failed to publish article.",
        type: "danger",
      });
    }
  }

  return (
    <>
      <div className="editor-page py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8">
              <div className="card shadow-sm p-4">
                <h2 className="mb-4 text-center">Write a New Article</h2>

                <Formik
                  onSubmit={onSubmit}
                  initialValues={{
                    title: "",
                    description: "",
                    body: "",
                    tagList: [],
                  }}
                  enableReinitialize
                >
                  {({ isSubmitting }) => (
                    <>
                      <FormErrors />

                      <Form>
                        <fieldset disabled={isSubmitting || isCreating}>
                          <div className="mb-3">
                            <Field
                              name="title"
                              type="text"
                              className="form-control form-control-lg"
                              placeholder="Article Title"
                            />
                          </div>

                          {/* Article Description */}
                          <div className="mb-3">
                            <Field
                              name="description"
                              as="textarea"
                              className="form-control w-100"
                              rows={4}
                              placeholder="Write your article description (Markdown supported)"
                            />
                          </div>

                          {/* Article Body */}
                          <div className="mb-3">
                            <Field
                              name="body"
                              as="textarea"
                              className="form-control w-100"
                              rows={12}
                              placeholder="Write your article body (Markdown supported)"
                              style={{
                                resize: "vertical",
                                width: "100%",
                                boxSizing: "border-box",
                              }}
                            />
                          </div>

                          <div className="mb-4">
                            <Field name="tagList" component={TagsInput} />
                          </div>

                          <div className="d-grid">
                            <button
                              className="btn btn-primary btn-lg"
                              type="submit"
                              disabled={isCreating || isSubmitting}
                            >
                              Publish Article
                            </button>
                          </div>
                        </fieldset>
                      </Form>
                    </>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastMessage
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </>
  );
}

export default Editor;
