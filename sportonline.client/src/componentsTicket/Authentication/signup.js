import React from "react";
import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string().required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

const SignUp = () => {
  const handleSubmit = (values) => {
  };

  const initialValues = { email: "", password: "", confirmPassword: "" };

  return (
    <>
      <div className="pattern">
        <span className="red"></span>
        <span className="indigo"></span>
        <span className="blue"></span>
        <span className="green"></span>
        <span className="orange"></span>
      </div>
      <div className="auth-main particles_js">
        <div className="auth_div vivify popIn">
          <div className="auth_brand">
            <Link className="navbar-brand" to="/">
              <img
                src="../assets/images/icon.svg"
                width="30"
                height="30"
                className="d-inline-block align-top mr-2"
                alt="Logo"
              />
              Oculux
            </Link>
          </div>
          <div className="card">
            <div className="body">
              <p className="lead">Create an account</p>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                <Form className="form-auth-small m-t-20">
                  <div className="form-group">
                    <Field
                      type="email"
                      name="email"
                      className="form-control round"
                      placeholder="Your email"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="error"
                    />
                  </div>
                  <div className="form-group">
                    <Field
                      type="password"
                      name="password"
                      className="form-control round"
                      placeholder="Password"
                    />
                    <ErrorMessage
                      name="password"
                      component="div"
                      className="error"
                    />
                  </div>
                  <div className="form-group">
                    <Field
                      type="password"
                      name="confirmPassword"
                      className="form-control round"
                      placeholder="Confirm Password"
                    />
                    <ErrorMessage
                      name="confirmPassword"
                      component="div"
                      className="error"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-round btn-block"
                  >
                    Register
                  </button>
                </Form>
              </Formik>
              <div className="separator-linethrough">
                <span>OR</span>
              </div>
              <button className="btn btn-round btn-signin-social">
                <i className="fa fa-facebook-official facebook-color"></i> Sign
                in with Facebook
              </button>
              <button className="btn btn-round btn-signin-social">
                <i className="fa fa-twitter twitter-color"></i> Sign in with
                Twitter
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
