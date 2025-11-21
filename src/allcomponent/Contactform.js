import React from "react";
import { Formik } from "formik";
import "./allcss/Contactform.css";

const ContactForm = () => (
  <div className="form-container">
    <h2>Contact Us</h2>

    <Formik
      initialValues={{
        name: "",
        contact: "",
        branch: "",
        course: "",
        email: "",
        message: "",
      }}
      validate={(values) => {
        const errors = {};

        if (!values.name.trim()) {
          errors.name = "Name is required";
        }

        if (!values.contact) {
          errors.contact = "Contact number is required";
        } else if (!/^\d{10}$/.test(values.contact)) {
          errors.contact = "Enter a valid 10-digit number";
        }

        if (!values.branch) {
          errors.branch = "Please select a branch";
        }

        if (!values.course.trim()) {
          errors.course = "Course name is required";
        }

        if (!values.email) {
          errors.email = "Email is required";
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
        ) {
          errors.email = "Invalid email address";
        }

        return errors;
      }}
      onSubmit={(values, { setSubmitting, resetForm }) => {
        try {
          const existing =
            JSON.parse(localStorage.getItem("contactSubmissions")) || [];
          const updated = [...existing, values];
          localStorage.setItem("contactSubmissions", JSON.stringify(updated));
          alert("Form submitted successfully!");
          resetForm();
        } catch (error) {
          console.error("Error saving to localStorage:", error);
          alert("Failed to save form. Try again.");
        }
        setSubmitting(false);
      }}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
      }) => (
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group-row">
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Enter your  name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.name}
              />
              {errors.name && touched.name && (
                <div className="error">{errors.name}</div>
              )}
            </div>

            <div className="form-group">
              <input
                type="text"
                name="contact"
                placeholder="Enter Contact No."
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.contact}
              />
              {errors.contact && touched.contact && (
                <div className="error">{errors.contact}</div>
              )}
            </div>
          </div>

          <div className="form-group-row">
            <div className="form-group">
              <select
                name="branch"
                placeholder="Select Brance"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.branch}
              >
                <option value="">Select a Branch</option>
                <option value="Navsari">Navsari</option>
                <option value="Surat">Surat</option>
                <option value="Valsad">Valsad</option>
                <option value="Ahmedabad">Ahmedabad</option>
              </select>
              {errors.branch && touched.branch && (
                <div className="error">{errors.branch}</div>
              )}
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
              />
              {errors.email && touched.email && (
                <div className="error">{errors.email}</div>
              )}
            </div>
          </div>

          <div className="form-group">
            <input
              type="text"
              name="course"
              placeholder="Enter Course Name"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.course}
            />
            {errors.course && touched.course && (
              <div className="error">{errors.course}</div>
            )}
          </div>

          <div className="form-group">
            <textarea
              type="text"
              name="message"
              placeholder="Enter Message"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.message}
            />
            {errors.message && touched.message && (
              <div className="error">{errors.message}</div>
            )}
          </div>

          <button className="formbtn" type="submit" disabled={isSubmitting}>
            Submit
          </button>
        </form>
      )}
    </Formik>
  </div>
);

export default ContactForm;
