// import React from 'react'

<<<<<<< HEAD
const Badge = ({ level }) => {
  return <span className={`badge ${level}`}>{level}</span>;
=======
const Badge = (props) => {
  console.log(props.level);
  return <span className={`badge ${props.level}`}>{props.tags}</span>;
>>>>>>> f5e63c96e43ed36805d32d2b7e58ff4b6db2c602
};

export default Badge;
