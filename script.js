

// ---------- Menu page: order calculator ----------
function calculateTotal() {
  // Read the quantities typed by the user and convert them to numbers
  let soupQty = Number(document.getElementById("soupQty").value);
  let pastaQty = Number(document.getElementById("pastaQty").value);
  let cakeQty = Number(document.getElementById("cakeQty").value);

  // Prices (const because they never change)
  const soupPrice = 8;
  const pastaPrice = 16;
  const cakePrice = 9;

  // Arithmetic
  let total = soupQty * soupPrice + pastaQty * pastaPrice + cakeQty * cakePrice;

  let message = "Your total is $" + total;

  // Control flow: if / else if / else
  if (total == 0) {
    message = "Please enter at least one item.";
    document.getElementById("orderResult").style.color = "red";
  } else if (total >= 100) {
    let discount = total * 0.1;
    let finalTotal = total - discount;
    message = "Total: $" + total + "<br>" +
              "10% discount: -$" + discount + "<br>" +
              "You pay: $" + finalTotal;
    document.getElementById("orderResult").style.color = "green";
  } else {
    message = message + ". Spend $100 or more to get 10% off!";
    document.getElementById("orderResult").style.color = "blue";
  }

  document.getElementById("orderResult").innerHTML = message;
}

// ---------- Reservation page: party size check ----------
function checkPartySize() {
  let name = document.getElementById("username").value;
  let guests = Number(document.getElementById("guests").value);
  let message = "";

  if (guests <= 0) {
    message = "Please enter a valid number of guests.";
    document.getElementById("partyResult").style.color = "red";
  } else if (guests <= 4) {
    message = "Thank you " + name + "! A table for " + guests + " is available.";
    document.getElementById("partyResult").style.color = "green";
  } else if (guests <= 10) {
    message = "Thank you " + name + "! For " + guests + " guests we will join tables together.";
    document.getElementById("partyResult").style.color = "blue";
  } else {
    message = "For more than 10 guests, please call us to arrange a private event.";
    document.getElementById("partyResult").style.color = "red";
  }

  document.getElementById("partyResult").innerHTML = message;
}
