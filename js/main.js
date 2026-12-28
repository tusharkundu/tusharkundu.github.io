---
layout: null
sitemap:
  exclude: 'yes'
---

$(document).ready(function () {
  $('a.blog-button:not([target="_blank"])').click(function () {
    if ($('.panel-cover').hasClass('panel-cover--collapsed')) return
    var currentWidth = $('.panel-cover').width()
    if (currentWidth < 960) {
      $('.panel-cover').addClass('panel-cover--collapsed')
      $('.content-wrapper').addClass('animated slideInRight')
    } else {
      $('.panel-cover').css('max-width', currentWidth)
      $('.panel-cover').animate({'max-width': '530px', 'width': '40%'}, 400, 'swing')
    }
  })

  if (window.location.hash && window.location.hash == '#blog') {
    $('.panel-cover').addClass('panel-cover--collapsed')
  }

  if (window.location.pathname !== '{{ site.baseurl }}/' && window.location.pathname !== '{{ site.baseurl }}/index.html') {
    $('.panel-cover').addClass('panel-cover--collapsed')
  }

  var menuButton = $('.btn-mobile-menu')
  var navigation = $('#site-navigation')

  function setMenuOpen (open) {
    navigation.toggleClass('visible animated bounceInDown', open)
    menuButton.attr('aria-expanded', String(open))
    menuButton.find('.btn-mobile-menu__icon')
      .toggleClass('icon-list', !open)
      .toggleClass('icon-x-circle', open)
  }

  menuButton.click(function () {
    setMenuOpen(menuButton.attr('aria-expanded') !== 'true')
  })

  navigation.find('.blog-button').click(function () {
    setMenuOpen(false)
  })

  menuButton.add(navigation).on('keydown', function (event) {
    if (event.key === 'Escape' && menuButton.attr('aria-expanded') === 'true') {
      setMenuOpen(false)
      menuButton.focus()
    }
  })

})
