$(document).ready(function() {

    $(".toggle-btn").click(function() {
        // İlgili içerik divini seç ve slideToggle ile animasyon yap
        $(this).next(".content").slideToggle(600);
    });

});
