import React from 'react';
import data from './data';
import './style.css'
import { useNavigate } from 'react-router-dom';

function List() {
  const navigate = useNavigate();

  const handleClick = (index) => {
    navigate(`/ListDetails/${index}`, {
      state: {
        user: data[index]   
      }
    });
  };

  return (
    <div className='list-container'>
      <h1 className='list-title'>User List</h1>
      {data.map((user, index) => (
        <h2 key={user.id} className="user-item" onClick={() => handleClick(index)}>
          {user.name}
        </h2>
      ))}
    </div>
  );
}

export default List;
