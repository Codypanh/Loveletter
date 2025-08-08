const text = "Gửi tặng em một lời yêu từ tận đáy lòng anh 💌";
const typingEl = document.getElementById("typing-text");
let idx = 0;

function typingEffect() {
  if(idx <= text.length) {
    typingEl.innerText = text.slice(0, idx);
    idx++;
    setTimeout(typingEffect, 70);
  }
}
typingEffect();
