---
layout: null
sitemap:
  exclude: 'yes'
---

$(document).ready(function () {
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
