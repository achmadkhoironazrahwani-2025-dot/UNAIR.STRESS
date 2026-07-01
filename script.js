// ===============================
// StressSense AI
// Version 1.0
// ===============================

const video = document.getElementById("video");

const faceStatus = document.getElementById("faceStatus");
const emotion = document.getElementById("emotion");
const stress = document.getElementById("stress");
const confidence = document.getElementById("confidence");
const progressBar = document.getElementById("progressBar");
const tips = document.getElementById("tips");

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const captureBtn = document.getElementById("captureBtn");

let stream = null;

// ===============================
// Start Camera
// ===============================

async function startCamera() {

    try {

        stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        video.srcObject = stream;

        faceStatus.innerHTML = "🟢 Camera Active";

        emotion.innerHTML = "-";
        stress.innerHTML = "-";
        confidence.innerHTML = "-";

        progressBar.style.width = "0%";

        tips.innerHTML =
        `
        <li>Camera berhasil dinyalakan.</li>
        <li>Menunggu proses AI...</li>
        `;

    }

    catch(err){

        alert("Camera tidak dapat diakses.");

        console.log(err);

    }

}

// ===============================
// Stop Camera
// ===============================

function stopCamera(){

    if(stream){

        stream.getTracks().forEach(track=>track.stop());

        video.srcObject = null;

        faceStatus.innerHTML="🔴 Camera Off";

        emotion.innerHTML="-";
        stress.innerHTML="-";
        confidence.innerHTML="-";

        progressBar.style.width="0%";

        tips.innerHTML=
        `
        <li>Camera dimatikan.</li>
        `;

    }

}

// ===============================
// Capture
// ===============================

captureBtn.addEventListener("click",()=>{

    if(!stream){

        alert("Nyalakan kamera terlebih dahulu.");

        return;

    }

    analyzeFrame();

});

// ===============================
// Fake Loading
// (Nanti diganti AI)
// ===============================

function analyzeFrame(){

    faceStatus.innerHTML="🟡 Analyzing...";

    emotion.innerHTML="Analyzing...";

    stress.innerHTML="...";

    confidence.innerHTML="...";

    progressBar.style.width="10%";

    setTimeout(()=>{

        progressBar.style.width="35%";

    },500);

    setTimeout(()=>{

        progressBar.style.width="60%";

    },900);

    setTimeout(()=>{

        progressBar.style.width="90%";

    },1400);

    setTimeout(()=>{

        progressBar.style.width="100%";

        showResult();

    },2000);

}

// ===============================
// Contoh Result
// (Nanti diganti AI)
// ===============================

function showResult(){

    faceStatus.innerHTML="🟢 Face Detected";

    emotion.innerHTML="😊 Happy";

    confidence.innerHTML="96%";

    stress.innerHTML="24%";

    progressBar.style.width="24%";

    tips.innerHTML=`
        <li>✅ Keep smiling.</li>
        <li>💧 Drink enough water.</li>
        <li>🚶 Take a short walk.</li>
    `;

}

// ===============================
// Button Event
// ===============================

startBtn.addEventListener("click",startCamera);

stopBtn.addEventListener("click",stopCamera);