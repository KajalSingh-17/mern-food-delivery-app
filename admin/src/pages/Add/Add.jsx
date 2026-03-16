import React, { useEffect, useState } from "react";
import "./Add.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { assets } from "../../assets/assets";
import axios from "axios";
const Add = ({url}) => {
  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    name: "",
    desc: "",
    price: "",
    category: "salad",
  });



  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!image || !form.name || !form.desc || !form.price || !form.category) {
      toast.error("Please fill all details!", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.desc);
      formData.append("category", form.category);
      formData.append("price", form.price);
      formData.append("image", image);

      const response = await axios.post(`${url}/api/food/add`, formData);

      if (response.data.success) {
        setForm({
          name: "",
          desc: "",
          price: "",
          category: "Salad",
        });
        setImage(null);
        toast.success("Food Added!", {
          position: "top-right",
          autoClose: 3000,
          theme: "dark",
        });
      } else {
        toast.error(response.data.message || "Something went wrong!", {
          position: "top-right",
          autoClose: 5000,
          theme: "dark",
        });
        console.log(`${response.data.message}backend issue`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Server or network error!", {
        position: "top-right",
        autoClose: 5000,
        theme: "dark",
      });
      console.log(`${err.response.data.message}axios failed`);
    }
  };

  return (
    <div className="add">
      <ToastContainer />
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex-col"
      >
        {/* upload */}
       <div className="add-img-upload">
  <p>Upload Image</p>

  <div className="image-preview">
    <label htmlFor="image">
      <img
        src={image ? URL.createObjectURL(image) : assets.upload_area}
        alt="preview"
        className="preview-img"
      />
    </label>

    <input
      type="file"
      id="image"
      hidden
      onChange={(e) => setImage(e.target.files[0])}
    />

   
  </div>
</div>

        {/* product name */}
        <div className="add-product-name flex-col">
          <p>Product name</p>
          <input
            type="text"
            name="name"
            placeholder="Type here"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        {/* desc */}
        <div className="add-product-description">
          <p>Product Description</p>
          <textarea
            name="desc"
            rows="6"
            placeholder="Write Content Here"
            value={form.desc}
            onChange={handleChange}
          >
            {" "}
          </textarea>
        </div>

        {/* category */}
        <div className="add-category-price flex">
          <div className="add-category flex-col">
            <p>Product Category</p>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Sandwich">Sandwich</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>

          <div className="add-price flex-col">
            <p>Product price</p>
            <input
              type="Number"
              name="price"
              placeholder="$20"
              value={form.price}
              onChange={handleChange}
            />
          </div>
        </div>
        <button type="Submit" className="add-btn">
          ADD
        </button>
      </form>
    </div>
  );
};

export default Add;
