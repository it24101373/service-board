
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function JobDetail() {
  const params = useParams();
  const router = useRouter();

  const [job, setJob] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/jobs/${params.id}`)
      .then((res) => res.json())
      .then((data) => setJob(data));
  }, []);

  const updateStatus = async (status) => {
    await fetch(`http://localhost:5000/api/jobs/${params.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    location.reload();
  };

  const deleteJob = async () => {
    await fetch(`http://localhost:5000/api/jobs/${params.id}`, {
      method: "DELETE",
    });

    router.push("/");
  };

  if (!job) return <p>Loading...</p>;

  return (
    <div className="container">
      <div className="card">
        <h1>{job.title}</h1>
        <p>{job.description}</p>
        <p><b>Category:</b> {job.category}</p>
        <p><b>Status:</b> {job.status}</p>

        <select onChange={(e) => updateStatus(e.target.value)}>
          <option>Select Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Closed</option>
        </select>

        <button onClick={deleteJob}>Delete Job</button>
      </div>
    </div>
  );
}
