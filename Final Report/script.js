$(document).ready(function () {
  $("#changeModeButton").click(function () {
    $("body").toggleClass("dark-mode");
    const mode = $("body").hasClass("dark-mode") ? "Dark Mode" : "Light Mode";
    $("#modeTitle").text(mode);
  });
});

