  //variables
    const icyBtn = document.getElementById("btn-icy");
    const quakeBtn = document.getElementById("btn-quake");
    const rosemaryBtn = document.getElementById("btn-rosemary");
    const toxicBtn = document.getElementById("btn-toxic");
    const halloweenBtn = document.getElementById("btn-halloween");
    const root = document.documentElement;
    const text = document.getElementById("text");

    //Save to LocalStorage
    let savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      root.classList.add(savedTheme);
    }
    let savedText = localStorage.getItem("text");
    if (savedText) {
      text.textContent = savedText;
    }

    //Removing all themes
    function clearThemes() {
      root.classList.remove(
        "icy-theme",
        "quake-theme",
        "toxic-theme",
        "rosemary-theme",
        "halloween-theme"
      );
    }

    //Theme activating buttons
    icyBtn.addEventListener("click", () => {
      clearThemes();
      root.classList.add("icy-theme");
      text.textContent =
        "This is for the ordinary theme. Nothing above or below average. Something that is mundane and inoffensive.";
      localStorage.setItem("theme", "icy-theme");
      localStorage.setItem("text", text.textContent);
    });
    quakeBtn.addEventListener("click", () => {
      clearThemes();
      root.classList.add("quake-theme");
      text.textContent =
        "Across the boundaries of another universe and into an unforiving dimension. You enter the warzone that is fused with metal, circuts, and flesh.";
      localStorage.setItem("theme", "quake-theme");
      localStorage.setItem("text", text.textContent);
    });
    toxicBtn.addEventListener("click", () => {
      clearThemes();
      root.classList.add("toxic-theme");
      text.textContent =
        "The pain was unyielding, to have traveled so far and have gotten so close of your destiny. Yet cruelty had other plans for you and your glorious fate was denied.";
      localStorage.setItem("theme", "toxic-theme");
      localStorage.setItem("text", text.textContent);
    });
    rosemaryBtn.addEventListener("click", () => {
      clearThemes();
      root.classList.add("rosemary-theme");
      text.textContent =
        "The never ending fields of fresh flowers filled your nostrils. There are no sharpe edges here. The world gives wat to your path. You are safe.";
      localStorage.setItem("theme", "rosemary-theme");
      localStorage.setItem("text", textContent);
    });
    halloweenBtn.addEventListener("click", () => {
      clearThemes();
      root.classList.add("halloween-theme");
      text.textContent =
        "The ethereal made home here. The super natural was always happenstance and sudden but not here. Dark, mysterious energies reside here. ";
      localStorage.setItem("theme", "halloween-theme");
      localStorage.setItem("text", text.textContent);
    });

    //Button time out