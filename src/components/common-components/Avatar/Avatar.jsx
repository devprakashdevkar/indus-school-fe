import React, { useEffect, useState } from "react";

const colours = [
  "#1abc9c",
  "#2ecc71",
  "#3498db",
  "#9b59b6",
  "#34495e",
  "#16a085",
  "#27ae60",
  "#2980b9",
  "#8e44ad",
  "#2c3e50",
  "#f1c40f",
  "#e67e22",
  "#e74c3c",
  "#95a5a6",
  "#f39c12",
  "#d35400",
  "#c0392b",
  "#bdc3c7",
  "#7f8c8d",
];

const Avatar = ({
  url,
  name,
  customClass,
  width = 32,
  height = 32,
  fontSize = 1,
  textCenter = "",
  id,
}) => {
  const [imgSrc, setImgSrc] = useState("");

  useEffect(() => {
    if (url) {
      setImgSrc(url);
    }
  }, [url]);

  const handleImageError = () => {
    if (!name) return;

    const nameArr = name?.trim().split(" ").filter(Boolean) || [];

    let initialsText = "";
    if (nameArr.length === 1) {
      initialsText = nameArr[0].charAt(0).toUpperCase();
    } else if (nameArr.length > 1) {
      initialsText =
        nameArr[0].charAt(0).toUpperCase() + nameArr[1].charAt(0).toUpperCase();
    }

    if (!initialsText) return;

    const charIndex = initialsText.charCodeAt(0) - 65;
    const colourIndex = charIndex % colours.length;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");

    context.beginPath();
    context.arc(
      canvas.width / 2,
      canvas.height / 2,
      canvas.width / 2,
      0,
      Math.PI * 2
    );
    context.clip();

    context.fillStyle = colours[colourIndex];
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.font = `bold ${height * 0.45}px 'Roboto'`;
    context.textAlign = "center";
    context.textBaseline = textCenter || "middle";
    context.fillStyle = "white";

    const x = canvas.width / 2;
    const y = canvas.height / 2;
    context.fillText(initialsText, x, y);
    const dataUrl = canvas.toDataURL();

    setImgSrc(dataUrl);
  };

  useEffect(() => {
    if (url) {
      const img = new Image();
      img.onload = () => setImgSrc(url);
      img.onerror = handleImageError;
      img.src = url;
    } else {
      handleImageError();
    }
  }, [url, name, width, height]);

  return (
    <div id={id} style={{ width, height }}>
      <img
        width={width}
        height={height}
        className={`${customClass} object-cover`}
        src={imgSrc !== "" ? imgSrc : undefined}
        alt="avatar"
        onError={handleImageError}
        key={imgSrc}
        style={imgSrc === "" ? { fontSize: height * 0.45, fontWeight: "bold" } : {}}
      />
    </div>
  );
};

export default Avatar;

