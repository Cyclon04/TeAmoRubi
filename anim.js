var audio = document.querySelector("audio");
    var lyrics = document.querySelector("#lyrics");

    var lyricsData = [
      { text: "You are what you are", time: 16 },
      { text: "I don't matter to anyone", time: 30 },
      { text: "But Hollywood legends will never grow old", time: 38 },
      { text: "And all of what's hidden", time: 47 },
      { text: "Well, it will never grow cold", time: 51 },
      { text: "But I lost myself when I lost you", time: 57 },
      { text: "But I still got jazz when I've got those blues", time: 68 },
      { text: "And I lost myself when I lost you", time: 78 },
      { text: "And I still get trashed, darling, when I hear your tunes", time: 89 },

      { text: "But you are who you are", time: 101 },
      { text: "I won't change you for anything", time: 114 },
      { text: "For when you are crazy", time: 124 },
      { text: "I'll let you be bad", time: 128 },
      { text: "I'll never dare change thee to what you are not", time: 133 },

      { text: "But I lost myself when I lost you", time: 141 },
      { text: "But I still got jazz when I've got those blues", time: 152 },
      { text: "I lost myself and I lost you too", time: 162 },
      { text: "And I still get trashed, baby, when I hear your tunes", time: 173 },

      { text: "I put the radio on, hold you tight in my mind", time: 185 },
      { text: "Isn't strange that you're not here with me", time: 190 },
      { text: "I'm putting all the lights on and the television", time: 195 },
      { text: "Trying to transmit, can you hear me?", time: 200 },

      { text: "Ground control to Major Tom", time: 205 },
      { text: "Can you hear me all night long?", time: 210 },
      { text: "Ground control to Major Tom", time: 214 },

      { text: "Well, I lost myself when I lost you", time: 222 },
      { text: "But I still got jazz when I've got the blues", time: 230 },
      { text: "I lost myself and I lost you too", time: 240 },
      { text: "And I still get trashed, honey, when I hear your tunes", time: 248 },

      { text: "Mmmm-mmm-mmm-mmm", time: 258 },
      { text: "Mmmm-mmm-mmm-mmm", time: 264 },
      { text: "Mmmm", time: 266 },
      { text: "Mmmm-mmm-mmm-mmm", time: 271 },
      { text: "Mmmm", time: 278 },
      { text: "Te amo Rubí", time: 279}
    ];

    function updateLyrics() {
      var currentTime = audio.currentTime;

      for (var i = 0; i < lyricsData.length; i++) {
        var currentLine = lyricsData[i];
        var nextLine = lyricsData[i + 1];
        var startTime = currentLine.time;
        var endTime = nextLine ? nextLine.time - 0.5 : startTime + 5;

        if (currentTime >= startTime && currentTime < endTime) {
          lyrics.innerHTML = currentLine.text;
          lyrics.style.opacity = 1;
          return;
        }
      }

      // No verso activo: ocultar letra
      lyrics.style.opacity = 0;
      lyrics.innerHTML = "";
    }

    setInterval(updateLyrics, 250); // chequeo más rápido para mayor precisión

    // Ocultar título después de 15 segundos
    function ocultarTitulo() {
      var titulo = document.querySelector(".titulo");
      titulo.style.animation = "fadeOut 3s ease-in-out forwards";
      setTimeout(function () {
        titulo.style.display = "none";
      }, 3000);
    }

    setTimeout(ocultarTitulo, 15000);