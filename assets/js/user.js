$(document).ready(function () {

    function setLanguage(lang) {
        localStorage.setItem('language', lang);

        // Show the button for switching to the other language
        $('#btnBangla, #btnEnglish').removeClass('active-language');

        if (lang === 'bn') {
            $('#btnEnglish').addClass('active-language');
        } else {
            $('#btnBangla').addClass('active-language');
        }

        // Show content in the selected language
        $('.bn').not('#btnBangla').toggle(lang === 'bn');
        $('.en').not('#btnEnglish').toggle(lang === 'en');
    }

    $('#btnBangla').on('click', function (e) {
        e.preventDefault();
        setLanguage('bn');
    });

    $('#btnEnglish').on('click', function (e) {
        e.preventDefault();
        setLanguage('en');
    });

    setLanguage(localStorage.getItem('language') || 'en');

});

// Language Switcher 

$(document).ready(function () {

    function setLanguage(lang) {

        if (lang === 'bn') {
            $('.en').hide();
            $('.bn').show();

            $('#btnBangla').attr('aria-pressed', 'true');
            $('#btnEnglish').attr('aria-pressed', 'false');
        } else {
            $('.bn').hide();
            $('.en').show();

            $('#btnEnglish').attr('aria-pressed', 'true');
            $('#btnBangla').attr('aria-pressed', 'false');
        }

        $('html').attr('lang', lang);

        localStorage.setItem('language', lang);
    }

    $('#btnEnglish').click(function () {
        setLanguage('en');
    });

    $('#btnBangla').click(function () {
        setLanguage('bn');
    });

    // Load previously selected language
    setLanguage(localStorage.getItem('language') || 'en');

});

$(document).ready(function () {
    $('#currentYear').text(new Date().getFullYear());
});