document.addEventListener('DOMContentLoaded', () => {
    // === 1. Animación Ripple en Cualquier Clic ===
    document.addEventListener('click', function(e) {
        // Obtenemos el elemento sobre el que se hace clic
        // Si no queremos ripple en enlaces o botones podríamos filtrar aquí,
        // pero funciona genial como un efecto global.
        
        const ripple = document.createElement('div');
        ripple.classList.add('ripple');
        
        // Ajustamos la posición para centrarla en el cursor
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        
        // Asignamos un tamaño aleatorio generoso
        const size = Math.random() * 80 + 40; // entre 40 y 120
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        
        document.body.appendChild(ripple);
        
        // Removemos el div del DOM cuando termina la animación CSS
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });

    // === 2. Efecto 3D intertextual (Parallax Glass) ===
    const container = document.querySelector('.container');
    const mainTitleElement = document.querySelector('h1');
    const subtitleElement = document.querySelector('.subtitle');
    const blobs = document.querySelectorAll('.blob');
    
    document.addEventListener('mousemove', (e) => {
        // Cálculo del centro de la pantalla
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

        // Comprobar si el usuario tiene el ratón en la tarjeta o cerca
        const rect = container.getBoundingClientRect();
        const isHovering = (
            e.clientX >= rect.left && e.clientX <= rect.right &&
            e.clientY >= rect.top && e.clientY <= rect.bottom
        );

        if (isHovering) {
            // Aplicar clase para desactivar la animación flotante por defecto
            container.classList.add('interactive');
            
            // Calculamos cuánto se inclina basado en la ubicación del cursor dentro de la caja
            const containerX = (rect.width / 2 - (e.clientX - rect.left)) / 15;
            const containerY = (rect.height / 2 - (e.clientY - rect.top)) / 15;
            
            // Transformamos el contanedor
            container.style.transform = `rotateY(${containerX}deg) rotateX(${-containerY}deg) scale(1.05)`;
            container.style.boxShadow = `${-containerX * 2}px ${containerY * 2}px 50px rgba(0, 240, 255, 0.4)`;
            
            // Un poco de parallax inverso y "pop" hacia adelante para los textos al hacer hover
            mainTitleElement.style.transform = "translateZ(50px)";
            subtitleElement.style.transform = "translateZ(30px)";
            container.style.transformStyle = "preserve-3d"; 
        } else {
            // Recuperar el estado original cuando el ratón sale
            container.classList.remove('interactive');
            container.style.transform = ``;
            container.style.boxShadow = ``;
            mainTitleElement.style.transform = "translateZ(0)";
            subtitleElement.style.transform = "translateZ(0)";
        }

        // Aplicamos el efecto Parallax suave a todos los destellos del fondo (blobs)
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.5;
            const x = (window.innerWidth - e.pageX * speed) / 100;
            const y = (window.innerHeight - e.pageY * speed) / 100;
            blob.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    container.addEventListener('mouseleave', () => {
        container.classList.remove('interactive');
        container.style.transform = `rotateY(0deg) rotateX(0deg)`;
        mainTitleElement.style.transform = "translateZ(0)";
        subtitleElement.style.transform = "translateZ(0)";
    });

    // === 3. Efecto "Hacker Text Scramble" al pasar el cursor sobre el título ===
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
    let interval = null;

    mainTitleElement.addEventListener('mouseover', event => {
        let iteration = 0;
        const targetText = "Hola Mundo";
        
        clearInterval(interval);
        
        interval = setInterval(() => {
            // Reemplazamos las letras temporales y vamos descubriendo la palabra original
            event.target.innerText = targetText.split("")
                .map((letter, index) => {
                    if(index < iteration) {
                        return targetText[index];
                    }
                    if (letter === " ") return " ";
                    return letters[Math.floor(Math.random() * letters.length)];
                })
                .join("");
            
            if(iteration >= targetText.length){ 
                clearInterval(interval);
            }
            
            // Ritmo de descifrado
            iteration += 1 / 3;
        }, 40);
    });
});
