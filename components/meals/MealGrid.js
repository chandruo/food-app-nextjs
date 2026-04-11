import React from "react";
import MealItem from "./MealItem";
import classes from "./MealItem.module.css";

const MealGrid = ({ meals }) => {
  return (
    <ul className={classes.meals}>
      {meals.map((meal, index) => (
        <li key={meal.id}>
          <MealItem {...meal} />
        </li>
      ))}
    </ul>
  );
};

export default MealGrid;
