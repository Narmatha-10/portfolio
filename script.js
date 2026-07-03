function openCert(imageSrc){
    const modal = document.getElementById("certModal");
    const certImage = document.getElementById("certImage");

    certImage.src = imageSrc;
    modal.style.display = "flex";
}

function closeCert(){
    document.getElementById("certModal").style.display = "none";
}

function showCertificate(imagePath){

    document.getElementById("certificateViewer").style.display="block";

    document.getElementById("certificateImage").src=imagePath;

    document.getElementById("certificateViewer").scrollIntoView({
        behavior:"smooth"
    });

}

function showCertificate(imagePath){

    const viewer = document.getElementById("certificateViewer");
    const image = document.getElementById("certificateImage");

    image.src = imagePath;

    viewer.style.display = "block";

    viewer.scrollIntoView({
        behavior:"smooth"
    });

}

const modal = document.getElementById("certModal");
const image = document.getElementById("certImage");
const closeBtn = document.querySelector(".close");

function openCertificate(img){

    modal.style.display="flex";

    image.src=img;

}

// Close using X

closeBtn.onclick=function(){

    modal.style.display="none";

}

// Close when clicking outside image

window.onclick=function(e){

    if(e.target==modal){

        modal.style.display="none";

    }

}

// Close using ESC key

document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        modal.style.display="none";

    }

});