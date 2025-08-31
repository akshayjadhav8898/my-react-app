import React, { useContext } from "react";
import Modal from "../Modal/Modal";
import { useState } from "react";
import { IoClose } from "react-icons/io5";
import Image from "next/image";
import { Context } from "@/store/store";
import { hasAccess } from "@/util";

const ImageContainer = ({ image, handleDeleteImage }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const { user, permissonArr } = useContext(Context);
  function handleClick(ind) {
    setShowModal(true);
    setSelectedImage(ind);
  }

  const url = "http://localhost:3035/files/";

  return (
    <div>
      {
        <Modal title="Photo" visible={showModal} maxWidth="95%" minHeight={"58%"} onClose={() => setShowModal(false)}>
          <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", overflow: "hidden", alignItems: "center" }}>
            <Image src={url + image[selectedImage]} layout="fill" objectFit="contain" alt="Image" style={{ objectFit: "contain" }} />
          </div>
        </Modal>
      }
      <div style={{ display: "flex", position: "relative", maxWidth: "100%", minHeight: "100%" }}>
        {image.map((img, ind) => (
          <div style={{ position: "relative", margin: "5px" }} key={ind}>
            <Image
              onClick={() => handleClick(ind)}
              src={`${url + img}`}
              height={100}
              width={100}
              alt="Image"
              style={{
                maxWidth: "200px",
                maxHeight: "200px",
                width: "auto",
                height: "auto",
                paddingRight: "5px",
                objectFit: "cover",
                marginBottom: "12px",
                cursor: "pointer",
              }}
            />
            {hasAccess(3, permissonArr) && (
              <IoClose
                size={20}
                style={{
                  fontSize: "1rem",

                  color: "red",
                  cursor: "pointer",
                  position: "absolute",
                  top: "-10",
                  right: "-12",
                }}
                onClick={() => handleDeleteImage(ind)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageContainer;
