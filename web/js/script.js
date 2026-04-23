$(document).ready(function(){
    function get_window_innerHeight() {
        var vh = $(window).innerHeight();
        $(':root').css('--viewportHeight', vh+'px');
    }

    get_window_innerHeight();

	$('.megamenu').each(function(){
		$(this).closest('.nav-item').addClass('has-megamenu');
	});

    $('.navbar-toggler:not([data-toggle])').click(function(e){
        e.preventDefault();
        $('body').toggleClass('navbar-open');
    });

    $(window).on('resize orientationchange', function() {
        get_window_innerHeight();
    });

    $(document).on('click', '.btn-repeater', function(e){
        e.preventDefault();
        var row = $(this).closest('.order-form-repeatable').clone();
        row.find('.custom-select-product option:first-child').prop('selected', true);
        row.find('.custom-select-quantity option:first-child').prop('selected', true);

        var name = row.find('.custom-select-product').attr('name');
        name = name.match(/\[(.*?)\]/);
        name = Number(name[1]) + 1;
        row.find('.custom-select-product').attr('name', 'bestellung[' + name + '][0]');
        row.find('.custom-select-quantity').attr('name', 'bestellung[' + name + '][1]');
        row.find('.form-control-price').attr('name', 'bestellung[' + name + '][2]');

        $(row).insertAfter($(this).closest('.order-form-repeatable'));
        row.find('.custom-select-product').trigger('change');

        $(this).toggleClass('btn-repeater btn-remover');
    });

    $(document).on('change', '.custom-select-product, .custom-select-quantity', function(e) {
        var row = $(this).closest('.order-form-repeatable');
        var price = row.find('.custom-select-product option:selected').data('price');
        var quantity = row.find('.custom-select-quantity option:selected').val();

        var total = (price * quantity).toFixed(2);

        row.find('.form-control-price').val(total);
        row.find('.form-control-price-view').text(total);
    });

    $(document).on('click', '.btn-remover', function(e){
        e.preventDefault();
        var row = $(this).closest('.order-form-repeatable').remove();
    });

    $('.has-megamenu > a').click(function(e) {
        e.preventDefault();
        $('.megamenu-open').removeClass('megamenu-open');
        $(this).parent().toggleClass('megamenu-open');
    });

    $('.megamenu-submenu-toggler').click(function(e) {
        e.preventDefault();
        $('.megamenu-submenu-links-open').removeClass('megamenu-submenu-links-open');
        $(this).next('.megamenu-submenu-links').toggleClass('megamenu-submenu-links-open');
    });

    $(".btn-scrollup").click(function(e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, 500);
    });

    $('table:not(.table-downloads)').each(function() {
      if (!$(this).attr('class') || !$(this).attr('class').length) $(this).addClass('table')
    })

    function hash_to_scroll(hash = '') {
        if($(hash).length > 0) {
            var navbar_gap = 120;
            if ($(window).width() < 992) {
                navbar_gap = 110;
            }

            $('html, body').animate({
                scrollTop: ($(hash).offset().top - navbar_gap)
            }, 1000, 'swing');
        }
    }

    $('#navbar .navbar-nav a[href*=\\#], .smooth-scroll-to').click(function(e){
        if(this.pathname === window.location.pathname){
            e.preventDefault();
            var hash = $(this).attr('href');
            hash = hash.split("#").pop();
            hash = '#' + hash;
            hash_to_scroll(hash);
        }
    });

    var hash = window.location.hash;
    hash_to_scroll(hash);

    $(window).scroll(function() {
        clearTimeout($.data(this, 'scrollTimer'));
        $('body').addClass('window-scrolling');
        $.data(this, 'scrollTimer', setTimeout(function() {
            $('body').removeClass('window-scrolling');
        }, 250));
    });


    // Scroll hide
    // ----------------------------------------------------------------
    var $scrollbtn = $('.scroll-hide');

    $(document).on('ready scroll', function () {
        var docScrollTop = $(document).scrollTop(),
            docScrollBottom = $(window).scrollTop() + $(window).height() == $(document).height();

        if (docScrollTop >= 150) {
            $scrollbtn.addClass('d-none d-md-block');
        } else {
            $scrollbtn.removeClass('d-none d-md-block');
        }
    });

/*
    var mx = 0;
    var my = 0;
    var navisvisible = false;
    var navnegative = false;

    $( "li.nav-item" )
      .mouseout(function() {
        navisvisible = false;
      })
      .mouseover(function(event) {
        if(navnegative == true) {
            $('li.nav-item > .megamenu').css("top", "100%").css("display", "flex");
        }
        navisvisible = true;

        mx = event.pageX;
        my = event.pageY;
      });

    $(".navbar").mousemove(function(event) {
        mx = event.pageX;
        my = event.pageY;
    })


    window.onscroll = function() {

        var lastmx = mx;
        var lastmy = my;

        var isHovered = !!$('li.nav-item').
                    filter(function() { return $(this).is(":hover"); }).length;

        if(isHovered == true) {

            $('li.nav-item > .megamenu').css("display", "none").css("top", "-1000px");
            navnegative = true;

            if(mx != lastmx || my != lastmy) {
                $('li.nav-item > .megamenu').css("top", "100%").css("display", "flex");

            }

        }
    }
*/

});