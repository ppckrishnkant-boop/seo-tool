function checkSEO() {
  let keyword = document.getElementById("keyword").value;

  if (keyword === "") {
    document.getElementById("result").innerText = "Please enter keyword ⚠️";
  }
  else if (keyword.length < 3) {
    document.getElementById("result").innerText = "Keyword too short ❌";
  }
  else {
    document.getElementById("result").innerText = "Good keyword ✅";
  }
}
