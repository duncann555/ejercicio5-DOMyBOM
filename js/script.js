const tiempo = document.getElementById("tiempo");
    const iniciarBtn = document.getElementById("iniciarBtn");
    const pausarBtn = document.getElementById("pausarBtn");
    const resetBtn = document.getElementById("resetBtn");

    let horas = 0, minutos = 0, segundos = 0;
    let intervalo = null;
    let enMarcha = false;

    function actualizarCronometro() {
      segundos++;
      if (segundos === 60) { segundos = 0; minutos++; }
      if (minutos === 60) { minutos = 0; horas++; }

      const h = String(horas).padStart(2,'0');
      const m = String(minutos).padStart(2,'0');
      const s = String(segundos).padStart(2,'0');

      tiempo.textContent = `${h}:${m}:${s}`;
    }

    iniciarBtn.addEventListener("click", () => {
      if (!enMarcha) {
        intervalo = setInterval(actualizarCronometro, 1000);
        enMarcha = true;
      }
    });

    pausarBtn.addEventListener("click", () => {
      clearInterval(intervalo);
      enMarcha = false;
    });

    resetBtn.addEventListener("click", () => {
      clearInterval(intervalo);
      enMarcha = false;
      horas = minutos = segundos = 0;
      tiempo.textContent = "00:00:00";
    });