import React from 'react';
import './style.css';
import { useLocation, useNavigate } from 'react-router-dom';

function ListDetails() {
  const { state } = useLocation();   
  const navigate = useNavigate();

  const user = state?.user; 

  return (
    <div className="details-card">
     <ul>
        <li><strong>Name:</strong> {user.name}</li>
        <li><strong>Email:</strong> {user.email}</li>
        <li><strong>Phone:</strong> {user.number}</li>
        <li><strong>City:</strong> {user.location}</li>
      </ul>
      <button className="back-btn" onClick={() => navigate('/')}>Back</button>
    </div>
  );
}

export default ListDetails;
