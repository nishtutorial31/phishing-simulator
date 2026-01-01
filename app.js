let clicked = localStorage.getItem("clicked") || 0;
let reported = localStorage.getItem("reported") || 0;
let ignored = localStorage.getItem("ignored") || 0;

function clickLink(){
    clicked++;
    localStorage.setItem("clicked", clicked);
    document.getElementById("result").innerHTML="⚠ You clicked the phishing link!";
}

function reportPhish(){
    reported++;
    localStorage.setItem("reported", reported);
    document.getElementById("result").innerHTML="✔ Great! You identified the phishing attempt.";
}

function ignoreMail(){
    ignored++;
    localStorage.setItem("ignored", ignored);
    document.getElementById("result").innerHTML="ℹ You ignored the email. Better to report if suspicious.";
}

window.onload = () => {
  if(document.getElementById("clickCount")){
    document.getElementById("clickCount").innerText = clicked;
    document.getElementById("reportCount").innerText = reported;
    document.getElementById("ignoreCount").innerText = ignored;
  }
}

function resetData(){
  localStorage.clear();
  location.reload();
}
