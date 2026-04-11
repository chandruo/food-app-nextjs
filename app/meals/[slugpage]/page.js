import React from "react";
import classes from "./page.module.css";
import { getMeal } from "@/lib/meal";
import Image from "next/image";
import { notFound } from "next/navigation";


const MealsDetails = ({ params }) => {
  const meal = getMeal(params.slugpage);
  if(!meal){
    notFound()
  }
  return (
    <>
      <header className={classes.header}>
        <div className={classes.image}>
          <Image src={meal.image} fill></Image>
        </div>
        <div className={classes.headerText}>
          <h1>{meal.title}</h1>
          <p className={classes.creator}>
            created by
            <a href={`mailto:${"EMAIL"}`}> {meal.creator}</a>
          </p>
          <p className={classes.summary}>{meal.summary}</p>
        </div>
      </header>
      <main className={classes.main}>
        <p
          className={classes.instructions}
          dangerouslySetInnerHTML={{ __html: meal.instructions }}
        ></p>
      </main>
    </>
  );
};

export default MealsDetails;
