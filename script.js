$(document).ready(function () {
  $("#evaluate").click(function () {
    let amount = parseFloat($("#amount").val()) || 0;
    let rent = parseFloat($("#rent").val()) || 0;
    let accessories = parseFloat($("#accessories").val()) || 0;
    let emergency = parseFloat($("#emergency").val()) || 0;
    let saving = parseFloat($("#saving").val()) || 0;

    let totalPercent = rent + accessories + emergency + saving;

    if (totalPercent !== 100) {
      alert("The total percentage must equal 100%");
      return;
    }

    let rentValue = (amount * rent) / 100;
    let accessoriesValue = (amount * accessories) / 100;
    let emergencyValue = (amount * emergency) / 100;
    let savingValue = (amount * saving) / 100;

    $("#rentResult").text("Rs." + rentValue.toFixed(2));
    $("#accessoriesResult").text("Rs." + accessoriesValue.toFixed(2));
    $("#emergencyResult").text("Rs." + emergencyValue.toFixed(2));
    $("#savingResult").text("Rs." + savingValue.toFixed(2));
  });
});
