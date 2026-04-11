import React from "react";
import classes from "./page.module.css";
import Link from "next/link";
import { getMeals } from "@/lib/meal";
import MealGrid from "@/components/meals/MealGrid";
import { Suspense } from "react";
const MealsSection = async () => {
  const meals = await getMeals();
  return <MealGrid meals={meals} />;
};

const Meals = () => {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Delicious meal created{" "}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>details about meals</p>
        <p className={classes.cta}>
          <Link href="/meals/share">share</Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense
          fallback={<div className={classes.loading}>Wait bro..... Your Meals are Loading.....</div>}
        >
          <MealsSection />
        </Suspense>
      </main>
    </>
  );
};

export default Meals;
