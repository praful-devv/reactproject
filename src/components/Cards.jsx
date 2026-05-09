import React from 'react'
import { Bookmark } from "lucide-react";

const Cards = (obj) => {
  return (
    <div className="card">
      <div className="top">
        <img
          src=
          {obj.Details.profile}
          alt=""
        />
        <button>
          <Bookmark size={20} />
        </button>
      </div>
      <div className="center">
        <h3>Amazon</h3>
        <h2>Senior UI/UX Designer</h2>
        <div className="para">
          <p>Part-Time</p>
          <p>Senior Level</p>
        </div>
      </div>
      <hr />
      <div className="bottom">
        <h2>{obj.Details.role}</h2>
        <button>apply</button>
      </div>
    </div>
  );
}

export default Cards