"use client";
import { useState, useRef } from "react";
import styles from "./ImagePicker.module.css";
import Image from "next/image";

export default function ImagePicker({ label, name }) {
  const imageinput = useRef();
  const [pickedImage, setPickedImage] = useState("");

  const handleImagePicker = () => {
    imageinput.current.click();
  };
  const handleInputChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      setPickedImage(null);
      return;
    }
    const fileReader = new FileReader();
    fileReader.onload = () => {
      setPickedImage(fileReader.result);
    };
    fileReader.readAsDataURL(file);
  };

  return (
    <div className={styles.picker}>
      <label htmlFor={name}>{label}</label>

      <div className={styles.controls}>
        <div className={styles.preview}>
          {!pickedImage && <p>No image picked so far </p>}
          {pickedImage && <Image src={pickedImage} alt="image selected" fill />}
        </div>
        <input
          ref={imageinput}
          className={styles.input}
          type="file"
          id={name}
          accept="image/png, image/jpeg"
          name={name}
          onChange={handleInputChange}
        />
        <button
          className={styles.button}
          type="button"
          onClick={handleImagePicker}
        >
          Pick an image
        </button>
      </div>
    </div>
  );
}
