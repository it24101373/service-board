
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [category, setCategory] = useState("");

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

  const fetchJobs = async () => {
    const res = await fetch(
      `http://localhost:5000/api/jobs${category ? `?category=${category}` : ""}`
    );
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => {
    fetchJobs();
  }, [category]);

  return (
    <div className="container">
      <h1>Service Request Board</h1>

      <Link href="/new">
        <button>Create Job</button>
      </Link>

      <br /><br />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>

        {categories.map((cat) => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      {jobs.map((job) => (
        <div key={job._id} className="card">
          <h2>{job.title}</h2>
          <p>{job.description}</p>
          <p><b>Category:</b> {job.category}</p>
          <p><b>Status:</b> {job.status}</p>

          <Link href={`/job/${job._id}`}>
            <button>View Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
