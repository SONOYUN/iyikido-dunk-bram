$(document).ready(function(){
    $("#open").click(function(){
        $("#envelope").removeClass("close").addClass("open");
    });
    $("#close").click(function(){
        $("#envelope").removeClass("open").addClass("close");
    });
});

