
const _mad24znz2 = [
  {
    name: 'ريـًـم الغـلا',
    icon: 'https://i.postimg.cc/52TJ1M7b/175995364289421.gif'
  },
  {
    name: 'َQlop | شَراره',
    icon: 'https://i.postimg.cc/Twm21p8y/image.gif'
   }
];

setPower();

function setPower() {
  const E = $(users).find('.uzr.uid' + myid);

  if (!E || !E.length) {
    window.mypower = 0;
    return;
  }

  const x = parseInt(E.attr('v'));

  if (isNaN(x)) {
    window.mypower = 0;
    return;
  }

  window.mypower = x;
}

_mad24znz2.forEach(E => {
  E.ignoreWhenFirstLogin = true;
});

function displayRoaylLogin(E, x) {
  if (x.toggled) return;

  x.toggled = true;

  const g = E.find('.u-pic')
    .css('background-image')
    .replace('url("', '')
    .replace('")', '');

  const K = $(body).append(
    '<div>' +
      '<img class="ro_te3b_img" style="position: absolute; top: 3rem; left: -300px; border-radius: 50%" width="78" height="78" src="' + g + '" />' +
      '<img class="ro_te3b_img" style="position: absolute; top: 1rem; left: -300px; border-radius: 0%" width="329" height="173" src="' + x.icon + '" />' +
    '</div>'
  );

  K.find('img:nth-child(1)').animate(
    { left: '40px' },
    400,
    function () {
      const G = $(this);

      setTimeout(function () {
        if (G.hasClass('ro_te3b_img')) {
          G.animate(
            { left: '-100px' },
            400,
            function () {
              G.remove();
            }
          );
        }
      }, 3000);
    }
  );

  K.find('img:nth-child(2)').animate(
    { left: '0px' },
    400,
    function () {
      const G = $(this);

      setTimeout(function () {
        if (G.hasClass('ro_te3b_img')) {
          G.animate(
            { left: '-150px' },
            400,
            function () {
              G.remove();
            }
          );
        }
      }, 3000);
    }
  );
}

setInterval(() => {
  if (!$(users).find('.uzr.uhtml').length) return;

  _mad24znz2.forEach(E => {
    const x = $(users).find(
      ".uzr:contains('" + E.name + "')"
    );

    if (
      x.css('display') == 'none' &&
      window.mypower < parseInt(x.attr('v'))
    ) return;

    const g = x && x.length && x.hasClass('uid' + myid);
    const K = !!x.length;

    if (E.room) {
      if (!K && !g) return E.toggled = false;

      if (E.room == myroom) {
        return displayRoaylLogin(x, E);
      }

      return E.toggled = false;
    }

    if (g) return displayRoaylLogin(x, E);

    if (!K) {
      if (E.toggled != undefined) {
        E.ignoreWhenFirstLogin = false;
      }

      return E.toggled = false;
    }

    if (E.ignoreWhenFirstLogin) return;

    displayRoaylLogin(x, E);
  });

}, 3000);
