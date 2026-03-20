'use client'

import React, { useEffect, useState } from 'react';

const StarField = () => {
  const [stars, setStars] = useState<{ id: number, top: string, left: string, size: string, dur: string, delay: string }[]>([]);

  useEffect(() => {
    const starCount = 60;
    const newStars = Array.from({ length: starCount }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 2 + 1}px`,
      dur: `${Math.random() * 3 + 2}s`,
      delay: `${Math.random() * 5}s`,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="stars-bg">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            '--dur': star.dur,
            '--delay': star.delay,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default StarField;
