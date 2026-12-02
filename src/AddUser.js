import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { object, string } from "yup";

const userValidationSchema = object({
  name: string().required(),
  pic: string().url().required(),
  bio: string().min(10).required(),
});

export function AddUser() {
  const [name, setName] = useState("");
  const [pic, setPic] = useState("");
  const [bio, setBio] = useState("");
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      name: "",
      pic: "",
      bio: "",
    },
    onSubmit: (values) => {
      console.log(values);
      fetch(`https://68365c23664e72d28e408c5d.mockapi.io/users`, {
      method: "POST",
      body: JSON.stringify(values),
      headers: {
        "Content-Type": "application/json",
      },
    }).then(() => navigate("/users"));
    },
    validationSchema: userValidationSchema,
  });
  //const addUser = () => {};

  // const addUser = () => {
  //   const newUser = {name, pic, bio };
  //   console.log("New User: "+ newUser);
  //   fetch(`https://68365c23664e72d28e408c5d.mockapi.io/users`, {
  //     method: "POST",
  //     body: JSON.stringify(newUser),
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   }).then(() => navigate("/users"));
  // };
  return (
    <div className="add-user-form">
      <form onSubmit={formik.handleSubmit} className="add-user-form">
        <input
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          name="name"
          type="text"
          placeholder="Name"         
        />
        {formik.touched.name && formik.errors.name ? (
          <p>{formik.errors.name}</p>          
        ) : null}        
        <input
          onChange={formik.handleChange}
          name="pic"
          type="text"
          placeholder="Profile Pic Url"          
        />
        {formik.touched.pic && formik.errors.pic ? (
          <p>{formik.errors.pic}</p>
        ) : null}
        <input
          onChange={formik.handleChange}
          name="bio"
          type="text"
          placeholder="Bio"         
        />
        {formik.touched.bio && formik.errors.bio ? (
          <p>{formik.errors.bio}</p>
        ) : null}
        <input type="submit" value={"Submit"} />
        <p>Errors</p>
        <pre>{JSON.stringify(formik.errors)}</pre>
      </form>
    </div>
  );
}
