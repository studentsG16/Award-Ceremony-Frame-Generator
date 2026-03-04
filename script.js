document.addEventListener("DOMContentLoaded", function(){

const form = document.getElementById("form");
const modal = document.getElementById("cropModal");
const imageInput = document.getElementById("imageInput");
const cropImage = document.getElementById("cropImage");
const cropDone = document.getElementById("cropDone");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const downloadBtn = document.getElementById("downloadBtn");
const shareBtn = document.getElementById("shareBtn");
const whatsappBtn = document.getElementById("whatsappBtn");
const actionButtons = document.querySelector(".action-buttons");

let cropper;
let croppedImageData;

/* ================= FORM SUBMIT ================= */

form.addEventListener("submit", function(e){
  e.preventDefault();
  modal.style.display = "flex";
});

/* ================= IMAGE UPLOAD ================= */

imageInput.addEventListener("change", function(e){

  const file = e.target.files[0];
  if(!file) return;

  const reader = new FileReader();

  reader.onload = function(){
    cropImage.src = reader.result;

    if(cropper){
      cropper.destroy();
    }

    cropper = new Cropper(cropImage, {
      aspectRatio: 1,
      viewMode: 1,
      autoCropArea: 1,
      responsive: true,
      background: false
    });
  };

  reader.readAsDataURL(file);
});

/* ================= CROP DONE ================= */

cropDone.addEventListener("click", function(){

  if(!cropper) return;

  const croppedCanvas = cropper.getCroppedCanvas({
    width: 1000,
    height: 1000
  });

  croppedImageData = croppedCanvas.toDataURL("image/png");

  cropper.destroy();
  modal.style.display = "none";

  generateFinalImage();
});

/* ================= GENERATE FINAL IMAGE ================= */

function generateFinalImage(){

  const name = document.getElementById("name").value;
  const standard = document.getElementById("standard").value;
  const desc = document.getElementById("desc").value;

  const frame = new Image();
  frame.src = "frame.png";

  frame.onload = function(){

    const userImg = new Image();
    userImg.src = croppedImageData;   // ✅ use stored cropped image

    userImg.onload = function(){

      ctx.clearRect(0,0,canvas.width,canvas.height);

      // 1️⃣ Full photo first
      ctx.drawImage(userImg, 0, 0, 1080, 1350);

      // 2️⃣ Frame overlay on top
      ctx.drawImage(frame, 0, 0, 1080, 1350);

      // 3️⃣ Text Styling
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFD700";

      // Name
      ctx.font = "bold 60px serif";
      ctx.fillText(name, 540, 1120);

      // Standard
      ctx.font = "40px serif";
      ctx.fillText(standard, 540, 1180);

      // Optional description
      if(desc.trim() !== ""){
        ctx.font = "28px serif";
        ctx.fillText(desc, 540, 1230);
      }

      canvas.style.display = "block";
      actionButtons.style.display = "flex";
    };
  };
}

/* ================= DOWNLOAD ================= */

downloadBtn.addEventListener("click", function(){

  const link = document.createElement("a");
  link.download = "StudentsKiAwaaz_Frame.png";
  link.href = canvas.toDataURL();
  link.click();
});

/* ================= SHARE ================= */

/*shareBtn.addEventListener("click", async function(){

  if(!navigator.share){
    alert("Sharing not supported on this device");
    return;
  }

  const blob = await (await fetch(canvas.toDataURL())).blob();
  const file = new File([blob], "StudentsKiAwaaz_Frame.png", {type: blob.type});

  navigator.share({
    files: [file],
    title: "Students Ki Awaaz Ceremony"
  });
});*/

/* ================= WHATSAPP ================= */

whatsappBtn.addEventListener("click", function(){
  const message = encodeURIComponent("Here is my Award Ceremony Frame!");
  whatsappBtn.href = `https://wa.me/919727701949?text=${message}`;
});

});