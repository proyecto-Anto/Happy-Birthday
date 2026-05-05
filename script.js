// --- CONFIGURACIÓN DEL MENSAJE ---
const mensajeTexto = "En este día tan especial, quiero recordarte lo increíble que eres. Que la vida te regale tanta felicidad como la que tú contagias a los demás. ¡Disfruta tu día!";

// --- FUNCIÓN PARA ABRIR LA SORPRESA ---
document.getElementById('btnAbrir').addEventListener('click', function() {
    // Escondemos el regalo y la firma de Anthony
    document.getElementById('regalo-container').style.display = 'none';
    
    // Mostramos la tarjeta
    const tarjeta = document.getElementById('tarjeta-cumple');
    tarjeta.classList.remove('hidden');
    
    // Iniciamos la lluvia de confeti y corazones
    lanzarConfetiInicial();
    setInterval(crearCorazon, 500); 
    
    // Iniciamos el efecto de escritura del mensaje
    iniciarEscritura();
});

// --- EFECTO DE ESCRITURA ---
function iniciarEscritura() {
    let i = 0;
    const target = document.getElementById("typewriter");
    target.innerHTML = ""; // Limpiamos por si acaso
    
    function escribir() {
        if (i < mensajeTexto.length) {
            target.innerHTML += mensajeTexto.charAt(i);
            i++;
            setTimeout(escribir, 50); // Velocidad: 50ms por letra
        }
    }
    escribir();
}

// --- EFECTOS VISUALES (CONFETI Y CORAZONES) ---
function lanzarConfetiInicial() {
    const duracion = 3 * 1000;
    const final = Date.now() + duracion;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff4d6d', '#ffffff', '#ffccd5']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff4d6d', '#ffffff', '#ffccd5']
        });

        if (Date.now() < final) {
            requestAnimationFrame(frame);
        }
    }());
}

function lanzarMasConfeti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}

function crearCorazon() {
    const corazon = document.createElement('div');
    corazon.classList.add('corazon');
    corazon.innerHTML = '❤️';
    corazon.style.left = Math.random() * 100 + 'vw';
    corazon.style.fontSize = (Math.random() * 15 + 10) + 'px';
    corazon.style.animationDuration = (Math.random() * 3 + 3) + 's';
    document.getElementById('corazones').appendChild(corazon);
    
    // Eliminar el corazón después de que caiga para no lentear la web
    setTimeout(() => {
        corazon.remove();
    }, 6000);
}