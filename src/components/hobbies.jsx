import React, { Component } from 'react';

class Hobbies extends Component {
  render() {
    const hobbies = [
      'Gaming',
      'Playing football',
      'Hunting',
      'Hiking',
      'Biking',
      'Cycling',
      'Traveling',
      'Cooking',
      'Golfing',
      'Shooting range',
      'fishing',
    ];

    return (
      <div>
        <h2>My Hobbies</h2>
        <ul>
          {hobbies.map((hobby, index) => (
            <li key={index}>
              {hobby}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Hobbies;