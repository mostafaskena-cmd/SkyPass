// TODO: write your JavaScript here (see TASK.md, Part 2).
// 1. Data (let / const)
// 2. Helper functions (they return a value)
// 3. Functions called from the buttons

function nameGuest(yourName) {
  return yourName.slice(0, yourName.indexOf(" "));
}
function firstAndLastLetter(yourName) {
  return (
    yourName.charAt(0).toUpperCase() +
    yourName.charAt(yourName.indexOf(" ") + 1).toUpperCase()
  );
}
function FullName(yourName) {
  return yourName;
}
function editName() {
  let yourName = prompt("Enter the passenger's full name (first and last):");

  if (
    yourName.indexOf(" ") == -1 ||
    yourName.slice(yourName.indexOf(" ") + 1) == "" ||
    yourName == null
  ) {
    alert("Please enter your first AND last name.");
  } else if (yourName.startsWith(" ") || yourName.endsWith(" ")) {
    alert(
      "Please do not include any spaces at the beginning or end of your full name",
    );
  } else {
    document.getElementById("Guest").innerHTML =
      "HI, " + nameGuest(yourName) + "!";
    document.getElementById("letters").innerHTML = firstAndLastLetter(yourName);
    document.getElementById("full").innerHTML = FullName(yourName);
  }
}

function fromPath(path) {
  return path.slice(0, path.indexOf("-")).toUpperCase();
}
function toPath(path) {
  return path.slice(path.indexOf("-") + 1).toUpperCase();
}
function editPath() {
  let path = prompt("Enter your route, like CAI-DXB:");

  //   if (
  //     path.slice(0, path.indexOf("-")).length != 3 ||
  //     path.indexOf("-") == -1 ||
  //     path.slice(path.indexOf("-") + 1).length != 3 ||
  //     /\d/.test(value)
  //   ) {
  //     alert("Use the format AAA-BBB, for example CAI-DXB.");
  //   }
  if (
   
    path.slice(0, path.indexOf("-")).length != 3 ||
    path.indexOf("-") == -1 ||
    path.slice(path.indexOf("-") + 1).length != 3
  )
   {
    alert("Use the format AAA-BBB, for example CAI-DXB.");
  }else if ( /\d/.test(path) ){
    alert('Please enter letters, not numbers.')
  }
  else {
    document.getElementById("startPath").innerHTML = fromPath(path);
    document.getElementById("endPath").innerHTML = toPath(path);
  }
}

function editSeat() {
  let seat = prompt(
    "Choose your seat, like 12A or 7A (letters A-F):",
  ).toLowerCase();
  let letter = "abcdef";
  if (
    seat.length < 2 ||
    seat.length > 3 ||
    seat == null ||
    !letter.includes(seat.slice(-1))
  ) {
    alert("A seat looks like 7C or 12A.");
  } else if (isNaN(seat.slice(0, seat.indexOf(1)))) {
    alert("first char must be number");
  } else {
    document.getElementById("numberSeat").innerHTML = seat.toUpperCase();
  }
}

let countPosts = 1;

function addNote() {
  let message = prompt("Add a note for your trip:");

  if (message == "" || message == null) {
    alert("Your note is empty!");
  } else if (message.length > 60) {
    alert("To long! " + message.length + "/ 60 characters.");
  } else {
    let posts = document.getElementById("posts");

    posts.innerHTML =
      posts.innerHTML +
      '<div class="flex gap-3 bg-mist items-center rounded-2xl my-5">' +
      '   <span class="text-sunrise text-md pl-3"' +
      '><i class="fa-solid fa-note-sticky"></i>' +
      "   </span>" +
      '<p class="py-3 pr-2 w-full text-md rounded-xl">' +
      message +
      "</p>" +
      "</div>";

    document.getElementById("countPosts").innerHTML = countPosts =
      countPosts + 1;
  }
}
