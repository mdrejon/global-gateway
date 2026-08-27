/**
 * spa.js — Global Gateway Single Page Application
 * Fixed: Hero slider init (no conflict with main.js),
 *        Scroll spy, Smooth scroll, Destination filter, Gallery lightbox.
 */

(function ($) {
  'use strict';

  /* ══════════════════════════════════════════════════
     UNIVERSITY DATA
  ══════════════════════════════════════════════════ */
  var universityData = {
    australia: {
      label: 'Australia',
      universities: [
        { name: 'Australian National University',  city: 'Canberra',         programs: '200+ Programs', rank: 'QS Top 30'  },
        { name: 'University of Melbourne',         city: 'Melbourne',        programs: '400+ Programs', rank: 'QS Top 35'  },
        { name: 'University of Sydney',            city: 'Sydney',           programs: '350+ Programs', rank: 'QS Top 40'  },
        { name: 'University of Queensland',        city: 'Brisbane',         programs: '300+ Programs', rank: 'QS Top 50'  },
        { name: 'Monash University',               city: 'Melbourne',        programs: '250+ Programs', rank: 'QS Top 60'  }
      ]
    },
    canada: {
      label: 'Canada',
      universities: [
        { name: 'University of Toronto',           city: 'Toronto, ON',      programs: '700+ Programs', rank: 'QS Top 25'  },
        { name: 'McGill University',               city: 'Montreal, QC',     programs: '300+ Programs', rank: 'QS Top 30'  },
        { name: 'University of British Columbia',  city: 'Vancouver, BC',    programs: '400+ Programs', rank: 'QS Top 50'  },
        { name: 'University of Alberta',           city: 'Edmonton, AB',     programs: '200+ Programs', rank: 'QS Top 110' },
        { name: 'University of Waterloo',          city: 'Waterloo, ON',     programs: '250+ Programs', rank: 'QS Top 150' },
        { name: 'McMaster University',             city: 'Hamilton, ON',     programs: '150+ Programs', rank: 'QS Top 200' }
      ]
    },
    uk: {
      label: 'United Kingdom',
      universities: [
        { name: 'University of Oxford',            city: 'Oxford',           programs: '350+ Programs', rank: 'QS #3'      },
        { name: 'University of Cambridge',         city: 'Cambridge',        programs: '300+ Programs', rank: 'QS #2'      },
        { name: 'Imperial College London',         city: 'London',           programs: '150+ Programs', rank: 'QS Top 10'  },
        { name: 'University College London',       city: 'London',           programs: '400+ Programs', rank: 'QS Top 10'  },
        { name: 'University of Manchester',        city: 'Manchester',       programs: '250+ Programs', rank: 'QS Top 35'  }
      ]
    },
    newzealand: {
      label: 'New Zealand',
      universities: [
        { name: 'University of Auckland',          city: 'Auckland',         programs: '150+ Programs', rank: 'QS Top 70'  },
        { name: 'University of Otago',             city: 'Dunedin',          programs: '120+ Programs', rank: 'QS Top 200' },
        { name: 'Victoria University',             city: 'Wellington',       programs: '100+ Programs', rank: 'QS Top 250' },
        { name: 'University of Canterbury',        city: 'Christchurch',     programs: '130+ Programs', rank: 'QS Top 260' }
      ]
    },
    malaysia: {
      label: 'Malaysia',
      universities: [
        { name: 'Universiti Malaya (UM)',          city: 'Kuala Lumpur',     programs: '180+ Programs', rank: 'QS Top 60'  },
        { name: 'Universiti Putra Malaysia',       city: 'Serdang',          programs: '150+ Programs', rank: 'QS Top 150' },
        { name: 'Taylor\'s University',            city: 'Subang Jaya',      programs: '120+ Programs', rank: 'QS Top 250' }
      ]
    },
    southkorea: {
      label: 'South Korea',
      universities: [
        { name: 'Seoul National University',       city: 'Seoul',            programs: '250+ Programs', rank: 'QS Top 40'  },
        { name: 'KAIST',                           city: 'Daejeon',          programs: '100+ Programs', rank: 'QS Top 50'  },
        { name: 'Yonsei University',               city: 'Seoul',            programs: '200+ Programs', rank: 'QS Top 70'  }
      ]
    },
    europe: {
      label: 'Europe',
      universities: [
        { name: 'TU Munich',                       city: 'Munich, DE',       programs: '180+ Programs', rank: 'QS Top 30'  },
        { name: 'KTH Royal Institute',             city: 'Stockholm, SE',    programs: '100+ Programs', rank: 'QS Top 100' },
        { name: 'University of Bologna',           city: 'Bologna, IT',      programs: '200+ Programs', rank: 'QS Top 180' },
        { name: 'University of Helsinki',          city: 'Helsinki, FI',     programs: '150+ Programs', rank: 'QS Top 110' },
        { name: 'University of Copenhagen',        city: 'Copenhagen, DK',   programs: '160+ Programs', rank: 'QS Top 110' }
      ]
    }
  };

  /* ══════════════════════════════════════════════════
     HERO SLIDER INIT
     — Directly initializes #spa-hero-slider with slick
     — Does NOT use global-slick-init class (no conflict with main.js)
  ══════════════════════════════════════════════════ */
  function initHeroSlider() {
    var $slider = $('#spa-hero-slider');
    if (!$slider.length) return;
    if ($slider.hasClass('slick-initialized')) return;

    if (typeof $.fn.slick !== 'function') return;

    // Custom arrow HTML — no "Previous"/"Next" text ever shown
    var prevArrow = '<button type="button" class="slick-prev" aria-label="Previous slide">' +
                   '<svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                   '<path d="M9 1L1 9L9 17" stroke="#764AF1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
                   '</svg></button>';
    var nextArrow = '<button type="button" class="slick-next" aria-label="Next slide">' +
                   '<svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">' +
                   '<path d="M1 1L9 9L1 17" stroke="#764AF1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
                   '</svg></button>';

    $slider.slick({
      infinite:       true,
      arrows:         true,
      prevArrow:      prevArrow,
      nextArrow:      nextArrow,
      fade:           true,
      cssEase:        'ease-in-out',
      speed:          700,
      slidesToShow:   1,
      slidesToScroll: 1,
      autoplay:       true,
      autoplaySpeed:  5000,
      dots:           true,
      pauseOnHover:   true,
      adaptiveHeight: false
    });
  }


  /* ══════════════════════════════════════════════════
     RENDER UNIVERSITY GRID
  ══════════════════════════════════════════════════ */
  function renderUniversities(countryKey) {
    var data = universityData[countryKey];
    if (!data) return;

    var $grid  = $('#university-grid');
    var $title = $('#grid-country-title');
    var $badge = $('#grid-count-badge');

    $title.text('Universities in ' + data.label);
    $badge.text(data.universities.length + ' Universities');

    // Animate out
    $grid.stop(true).animate({ opacity: 0 }, 200, function () {
      var html = '';
      $.each(data.universities, function (i, uni) {
        var delay = (i * 55) + 'ms';
        html += '<div class="uni-card" style="animation-delay:' + delay + '">';
        html +=   '<span class="uni-badge">' + uni.rank + '</span>';
        html +=   '<p class="uni-name">' + uni.name + '</p>';
        html +=   '<p class="uni-location"><i class="fa-solid fa-location-dot"></i>' + uni.city + '</p>';
        html +=   '<span class="uni-programs">' + uni.programs + '</span><br/>';
        html +=   '<a href="#contact" class="uni-link spa-scroll">Apply Now <i class="fa-solid fa-arrow-right"></i></a>';
        html += '</div>';
      });
      $grid.html(html).animate({ opacity: 1 }, 300);
      bindSmoothScroll(); // re-bind on new links
    });
  }

  /* ══════════════════════════════════════════════════
     DESTINATION — Country Sidebar Click
  ══════════════════════════════════════════════════ */
  function initDestination() {
    renderUniversities('canada'); // default

    $(document).on('click', '.country-item', function () {
      $('.country-item').removeClass('active');
      $(this).addClass('active');
      renderUniversities($(this).data('country'));
    });
  }

  /* ══════════════════════════════════════════════════
     SMOOTH SCROLL
  ══════════════════════════════════════════════════ */
  function bindSmoothScroll() {
    $(document).off('click.spa', 'a.spa-scroll').on('click.spa', 'a.spa-scroll', function (e) {
      var href = $(this).attr('href');
      if (!href || href.charAt(0) !== '#') return;
      var $target = $(href);
      if (!$target.length) return;
      e.preventDefault();

      var navH = $('#spa-navbar').outerHeight() || 78;
      var top  = $target.offset().top - navH;
      $('html, body').animate({ scrollTop: top }, 650, 'swing');

      // Close mobile nav
      var $nav = $('#themeim_main_menu');
      if ($nav.hasClass('show')) { $nav.collapse('hide'); }
    });
  }

  /* ══════════════════════════════════════════════════
     SCROLL SPY
  ══════════════════════════════════════════════════ */
  function initScrollSpy() {
    var sections = [];
    var navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 78;

    $('#spa-nav-list li[data-section]').each(function () {
      var id  = $(this).data('section');
      var $el = $('#' + id);
      if ($el.length) {
        sections.push({ id: id, $el: $el, $li: $(this) });
      }
    });

    $(window).on('scroll.spa', function () {
      var scrollTop = $(window).scrollTop() + navH + 60;

      // Navbar shadow
      if ($(window).scrollTop() > 20) {
        $('#spa-navbar').addClass('scrolled');
      } else {
        $('#spa-navbar').removeClass('scrolled');
      }

      // Active section
      var current = '';
      for (var i = sections.length - 1; i >= 0; i--) {
        if (sections[i].$el.offset().top <= scrollTop) {
          current = sections[i].id;
          break;
        }
      }
      if (current) {
        $('#spa-nav-list li').removeClass('current-menu-item');
        $('#spa-nav-list li[data-section="' + current + '"]').addClass('current-menu-item');
      }
    });
  }

  /* ══════════════════════════════════════════════════
     GALLERY — Magnific Popup Lightbox
  ══════════════════════════════════════════════════ */
  function initGallery() {
    if (typeof $.fn.magnificPopup !== 'function') return;
    $('#gallery-grid').magnificPopup({
      delegate: '.gallery-link.mfp-image',
      type: 'image',
      gallery: { enabled: true, navigateByImgClick: true },
      image: {
        titleSrc: function (item) { return item.el.attr('title') || ''; }
      },
      removalDelay: 300,
      mainClass: 'mfp-fade'
    });
  }

  /* ══════════════════════════════════════════════════
     CONTACT FORM — Feedback animation
  ══════════════════════════════════════════════════ */
  function initContactForm() {
    $('#contact-form').on('submit', function (e) {
      e.preventDefault();
      var $btn = $('#contact-submit-btn');
      $btn.text('Sending...').prop('disabled', true);
      setTimeout(function () {
        $btn.text('✓ Message Sent!').css({ background: '#28a745', borderColor: '#28a745' });
        setTimeout(function () {
          $btn.text('Submit Message').prop('disabled', false).css({ background: '', borderColor: '' });
          $('#contact-form')[0].reset();
        }, 3000);
      }, 1200);
    });
  }

  /* ══════════════════════════════════════════════════
     INIT ALL
  ══════════════════════════════════════════════════ */
  $(document).ready(function () {
    initDestination();
    bindSmoothScroll();
    initScrollSpy();
    initGallery();
    initContactForm();
  });

  // Hero slider after window load (ensures slick.js is fully ready)
  $(window).on('load', function () {
    initHeroSlider();
  });

})(jQuery);
