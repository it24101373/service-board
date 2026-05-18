
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewJob() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    contactName: "",
    contactEmail: "",
  });

  const categories = [
    "Plumbing",
    "Electrical",
    "Painting",
    "Information Technology",
    "Video Editing",
    "Accounting",
    "Finance",
    "Graphic Design",
    "Marketing",
    "Cleaning",
  ];

  const submitForm = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/jobs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    router.push("/");
  };

  return (
    <div className="container">
      <h1>Create Job</h1>

      <form onSubmit={submitForm} className="card">
        <input
          placeholder="Title"
          required
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Description"
          required
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <select
          required
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>

          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <input
          placeholder="Location"
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />

        <input
          placeholder="Contact Name"
          onChange={(e) => setForm({ ...form, contactName: e.target.value })}
        />

        <input
          placeholder="Contact Email"
          type="email"
          onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
