const song = document.getElementById("song");

const lyrics = [
"Jo roothe bhi toh na jaana kahin",
"Main tera tha kal, main tera abhi",
"",
"Jo main raat hoon toh tu khwab hai",
"Jo main khaali panna, tu alfaaz hai",
"",
"Main khoya musafir toh tu chhanv hai",
"Yeh pehli mohabbat ka ehsaas hai"
];

function start() {
  document.querySelector("button").style.display = "none";

  song.play(); // 🎶 song start

  let i = 0;

  function showLine() {
    if (i < lyrics.length) {
      document.getElementById("lyrics").innerHTML += lyrics[i] + "<br>";
      i++;
      setTimeout(showLine, 2000); // ⏱ 2 sec gap
    }
  }

  showLine();
}