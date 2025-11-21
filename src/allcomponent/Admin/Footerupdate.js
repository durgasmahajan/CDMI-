import React from "react";
import "./Homeupdate.css";

const Footerupdate = () => {
  return (
    <div className="Homeupdate">
      <h2>Update Slider</h2>

      <form>
        <input type="text" placeholder="Enter Address" className="inputField" />

        <div className="button-row">
          <button type="submit" className="HomeBtn updateBtn">
            Update
          </button>
          <button type="button" className="HomeBtn editBtn">
            Edit
          </button>
          <button type="button" className="HomeBtn deleteBtn">
            Delete
          </button>
        </div>
      </form>
    </div>
  );
};

export default Footerupdate;
