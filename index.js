const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
  const container = document.querySelector(".buttons");
  const maxX = container.offsetWidth - noBtn.offsetWidth;
  const maxY = container.offsetHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});

function yesClicked() {
  document.body.innerHTML = `
        <div class="yesBtnReply">
          <h1>YAYYY!!! 💕🥰</h1>
          <h2>You just made me the happiest person 💖</h2>
          <div style="font-size:50px;">🧸🧸🧸</div>
        </div>
      `;
}
