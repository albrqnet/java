const royalLoginUsers = [
    {
        name: 'ريـــم الــغــلا',
        icon: 'https://i.postimg.cc/qBs1wQDp/175002423946781.gif'
    },
    {
        name: 'الأميِّرة',
        icon: 'https://i.postimg.cc/59LjJ9K2/dkhwl-mlky-alamyrh-wrdy-mʿ-bnyby.gif'
    },
    {
        name: 'َHamad',
        icon: 'https://i.postimg.cc/GmS2DLZs/dkhwl-mlky-hmdʾ.gif'
    }
];

setPower();

function setPower() {
    const user = $(users).find('.uzr.uid' + myid);

    if (!user || !user.length) {
        window.mypower = 0;
        return;
    }

    const power = parseInt(user.attr('v'));

    if (isNaN(power)) {
        window.mypower = 0;
        return;
    }

    window.mypower = power;
}

royalLoginUsers.forEach(user => {
    user.ignoreWhenFirstLogin = true;
});

function displayRoyalLogin(userElement, userData) {
    if (userData.toggled) return;

    userData.toggled = true;

    const userImage = userElement
        .find('.u-pic')
        .css('background-image')
        .replace('url("', '')
        .replace('")', '');

    const container = $(body).append(
        '<div>' +
        '<img class="ro_te3b_img" style="position:absolute;top:3rem;left:-300px;border-radius:50%;width:78px;height:78px;" src="' + userImage + '" />' +
        '<img class="ro_te3b_img" style="position:absolute;top:1rem;left:-300px;border-radius:0;width:329px;height:173px;" src="' + userData.icon + '" />' +
        '</div>'
    );

    container.find('img:nth-child(1)').animate(
        { left: '40px' },
        400,
        function () {
            const image = $(this);

            setTimeout(function () {
                if (image.hasClass('ro_te3b_img')) {
                    image.animate({ left: '-100px' }, 400, function () {
                        image.remove();
                    });
                }
            }, 3000);
        }
    );

    container.find('img:nth-child(2)').animate(
        { left: '0px' },
        400,
        function () {
            const image = $(this);

            setTimeout(function () {
                if (image.hasClass('ro_te3b_img')) {
                    image.animate({ left: '-150px' }, 400, function () {
                        image.remove();
                    });
                }
            }, 3000);
        }
    );
}

setInterval(() => {
    if (!$(users).find('.uzr.uhtml').length) return;

    royalLoginUsers.forEach(userData => {

        const user = $(users).find(
            '.uzr:contains(\'' + userData.name + '\')'
        );

        if (
            user.css('display') == 'none' &&
            window.mypower < parseInt(user.attr('v'))
        ) return;

        const isMe = user && user.length &&
            user.hasClass('uid' + myid);

        const exists = !!user.length;

        if (userData.room) {

            if (!exists && !isMe) {
                userData.toggled = false;
                return;
            }

            if (userData.room == myroom) {
                return displayRoyalLogin(user, userData);
            }

            userData.toggled = false;
            return;
        }

        if (isMe) {
            return displayRoyalLogin(user, userData);
        }

        if (!exists) {
            if (userData.toggled !== undefined) {
                userData.ignoreWhenFirstLogin = false;
            }

            userData.toggled = false;
            return;
        }

        if (userData.ignoreWhenFirstLogin) return;

        displayRoyalLogin(user, userData);
    });

}, 3000);
