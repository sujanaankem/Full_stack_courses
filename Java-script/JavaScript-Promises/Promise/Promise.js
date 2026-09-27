document.getElementById("checkBtn").addEventListener("click", () => {
  const num = document.getElementById("numberInput").value;
  const output = document.getElementById("output");

  let checkEvenOdd = new Promise((resolve, reject) => {
    if(num.trim() ===""){
      reject("enter a value");
    }
    
    else if (num % 2 === 0) {
      resolve("✅ True: The number is EVEN.");
    } else {
      reject("❌ False: The number is ODD.");
    }
  });

  checkEvenOdd
    .then(result => {
      output.textContent = result;
      output.style.color = "green";
    })
    .catch(error => {
      output.textContent = error;
      output.style.color = "red";
    })
    .finally(() => {
      console.log("✔️ Promise completed (then/catch finished).");
      alert("Check completed!");
    });
});
