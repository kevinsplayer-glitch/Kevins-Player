const audio = document.getElementById("audio");
const boton = document.querySelector("button");

function playPause(){
    if(audio.paused){
        audio.play();
        boton.textContent = "⏸️";
    }else{
        audio.pause();
        boton.textContent = "▶️";
    }
}
const selector = document.getElementById("selector");

selector.addEventListener("change", function(){
    const document.getElementById("nombre").textContent = archivo.name; = this.files[0];

    if(archivo){
        audio.src = URL.createObjectURL(archivo);
    }
});
const progreso = document.getElementById("progreso");

audio.addEventListener("timeupdate", () => {
    progreso.value = (audio.currentTime / audio.duration) * 100 || 0;
});

progreso.addEventListener("input", () => {
    audio.currentTime = (progreso.value / 100) * audio.duration;
});