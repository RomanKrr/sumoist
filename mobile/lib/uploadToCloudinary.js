export const uploadToCloudinary = async (imageUri) => {
  const data = new FormData();

  data.append("file", {
    uri: imageUri,
    type: "image/jpeg",
    name: "photo.jpg",
  });

  data.append("upload_preset", "sensei_upload"); // 👈 перевір назву

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dsl4dbb9b/image/upload",
    {
      method: "POST",
      body: data,
    }
  );

  const json = await res.json();

  console.log("🔥 CLOUDINARY FULL RESPONSE:", json); // 👈 ДОДАЙ ЦЕ

  return json.secure_url;
};