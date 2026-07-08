import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

import {
  FaClipboardList,
  FaEdit,
  FaTrash,
  FaPlusCircle,
} from "react-icons/fa";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("Pending");

  const [complaints, setComplaints] = useState([]);

  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // ================= GET =================

  const getComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:5000/complaints");
      setComplaints(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getComplaints();
  }, []);

  // ================= CLEAR =================

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setDepartment("");
    setStatus("Pending");
    setEditId(null);
    setIsEditing(false);
  };

  // ================= ADD =================

  const addComplaint = async () => {
    try {
      await axios.post("http://localhost:5000/complaints", {
        title,
        description,
        department,
        status,
      });

      alert("Complaint Added Successfully");

      clearForm();
      getComplaints();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= DELETE =================

  const deleteComplaint = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/complaints/${id}`);

      alert("Complaint Deleted Successfully");

      getComplaints();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= EDIT =================

  const editComplaint = (complaint) => {
    setTitle(complaint.title);
    setDescription(complaint.description);
    setDepartment(complaint.department);
    setStatus(complaint.status);

    setEditId(complaint._id);
    setIsEditing(true);
  };

  // ================= UPDATE =================

  const updateComplaint = async () => {
    try {
      await axios.put(`http://localhost:5000/complaints/${editId}`, {
        title,
        description,
        department,
        status,
      });

      alert("Complaint Updated Successfully");

      clearForm();
      getComplaints();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= STATUS =================

  const changeStatus = async (id, value) => {
    try {
      await axios.put(
        `http://localhost:5000/complaints/status/${id}`,
        {
          status: value,
        }
      );

      getComplaints();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="container">
      <h1 className="title">
        <FaClipboardList /> Complaint Management System
      </h1>

      <div className="wrapper">
        {/* FORM */}

        <div className="form-card">
          <h2>
            <FaPlusCircle />{" "}
            {isEditing ? "Update Complaint" : "Add Complaint"}
          </h2>

          <input
            type="text"
            placeholder="Complaint Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Complaint Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

          {isEditing ? (
            <>
              <button
                className="submit-btn"
                onClick={updateComplaint}
              >
                Update Complaint
              </button>

              <button
                className="delete-btn"
                style={{ width: "100%", marginTop: "10px" }}
                onClick={clearForm}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              className="submit-btn"
              onClick={addComplaint}
            >
              Submit Complaint
            </button>
          )}
        </div>

        {/* TABLE */}

        <div className="table-card">
          <h2>All Complaints</h2>

          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Department</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {complaints.map((complaint) => (
                <tr key={complaint._id}>
                  <td>{complaint.title}</td>

                  <td>{complaint.description}</td>

                  <td>{complaint.department}</td>

                  <td>
                    <select
                      className="status-select"
                      value={complaint.status}
                      onChange={(e) =>
                        changeStatus(
                          complaint._id,
                          e.target.value
                        )
                      }
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editComplaint(complaint)}
                    >
                      <FaEdit /> Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteComplaint(complaint._id)
                      }
                    >
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;