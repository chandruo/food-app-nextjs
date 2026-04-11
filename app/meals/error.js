
"use client"
const error = ({error}) => {
    console.log(error,"error")
  return <h1>An error Occured ! {error.message}</h1>;
};

export default error;