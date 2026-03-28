import React from 'react'
import classes from "./page.module.css"
import Link from 'next/link'

const Meals = () => {
  return (
    <>
    <header className={classes.header}>
        <h1>
            Delicious meal created <span className={classes.highlight}>by you</span>
        </h1>
        <p>details about meals</p>
        <p className={classes.cta}>
            <Link href="/meals/share">share</Link>
        </p>
    </header>
    <main className={classes.main}></main>
    </>
  )
}

export default Meals