function withdraw() {
  var amountInput = document.getElementById("amount");
  var amount = +amountInput.value;
  var result = document.getElementById("result");
  result.innerHTML = "";

  var denominations = [5000, 1000, 500, 100, 50, 20, 10];
  var notes = {};
  var totalNotes = 0;

   if (isNaN(amount) || amount <= 0) {
     result.innerHTML = "Please enter a valid amount.";
     return;
   }

  if (amount % 10 !== 0) {
    result.innerHTML = "Cannot dispense the exact amount with available denominations.";
    return;
  }

  var reserve = 680; 
  var reserved = 0;
  if (amount >= reserve) {
    reserved = reserve;
  }

  var remaining = amount - reserved;

    for (var i = 0; i < denominations.length; i++) {
    notes[denominations[i]] = 0;
  }

  for (var i = 0; i < denominations.length; i++) {
    var d = denominations[i];
    if (d <= 500) break;
    if (remaining >= d) {
      notes[d] = Math.floor(remaining / d);
      remaining = remaining % d;
    }
  }

  remaining += reserved;

  var smalls = [500, 100, 50, 20, 10];
  for (var i = 0; i < smalls.length; i++) {
    var s = smalls[i];
    if (remaining >= s) {
      notes[s]++;
      remaining -= s;
    }
  }

  for (var i = 0; i < denominations.length; i++) {
    var d = denominations[i];
    while (remaining >= d) {
      notes[d]++;
      remaining -= d;
    }
  }

  if (remaining !== 0) {
    resultDiv.innerHTML = "Cannot dispense the exact amount with available denominations.";
    return;
  }

  for (var i = 0; i < denominations.length; i++) {
    var d = denominations[i];
    resultDiv.innerHTML += d + ": " + notes[d] + "<br>";
    totalNotes += notes[d];
  }

  resultDiv.innerHTML += "<strong>Total notes: " + totalNotes + "</strong>";
}
